import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  createAdminBrand,
  createAdminCategory,
  createAdminProduct,
  deleteAdminBrand,
  deleteAdminCategory,
  deleteAdminProduct,
  getAdminBrands,
  getAdminCategories,
  getAdminDashboard,
  getAdminOrder,
  getAdminOrders,
  getAdminProducts,
  uploadAdminProductImages,
  updateAdminOrderStatus,
  updateAdminProduct,
} from "../../api/adminApi";
import { ApiError } from "../../api/client";
import SafeImage from "../../components/SafeImage";
import { PanelSkeleton, TableSkeleton } from "../../components/Skeletons";
import UiIcon from "../../components/UiIcon";
import { useAuth } from "../../context/AuthContext";
import { formatPKR } from "../../lib/format";

const DEFAULT_IMAGE = "/images/04.jpeg";
const MAX_UPLOAD_FILES = 8;
const ALLOWED_UPLOAD_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function createImageRow(overrides = {}) {
  return {
    image_url: "",
    is_primary: false,
    sort_order: 0,
    ...overrides,
  };
}

function formatFileSize(bytes = 0) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 KB";
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const EMPTY_PRODUCT = {
  id: null,
  name: "",
  sku: "",
  category_id: "",
  brand_id: "",
  price: "",
  discount_price: "",
  stock_quantity: "",
  description: "",
  is_active: true,
  images: [createImageRow({ image_url: DEFAULT_IMAGE, is_primary: true, sort_order: 0 })],
};

const ADMIN_TABS = ["overview", "products", "orders", "settings"];
const PRODUCT_PANELS = ["catalog", "editor", "meta"];
const ADMIN_PRODUCT_PAGE_SIZE = 12;
const SETTINGS_STORAGE_KEY = "rang_admin_settings_v1";
const DEFAULT_ADMIN_SETTINGS = {
  default_order_status: "pending",
  auto_confirm_cod: false,
  low_stock_threshold: 5,
  notify_on_new_order: true,
  publish_out_of_stock: false,
  show_inventory_to_admins_only: true,
};

function getValidAdminTab(value) {
  return ADMIN_TABS.includes(value) ? value : "overview";
}

function getValidProductPanel(value) {
  return PRODUCT_PANELS.includes(value) ? value : "catalog";
}

function normalizeImages(images = []) {
  const mapped = (images || [])
    .map((image, index) => createImageRow({
      image_url: image?.image_url || "",
      is_primary: Boolean(image?.is_primary),
      sort_order: Number(image?.sort_order ?? index),
    }))
    .filter((image) => image.image_url.trim().length > 0);

  if (mapped.length === 0) {
    return [createImageRow({ image_url: DEFAULT_IMAGE, is_primary: true, sort_order: 0 })];
  }

  const hasPrimary = mapped.some((image) => image.is_primary);
  if (!hasPrimary) {
    mapped[0].is_primary = true;
  }

  return mapped.map((image, index) => ({ ...image, sort_order: index }));
}

function extractRealImages(images = []) {
  return (images || [])
    .map((image, index) => createImageRow({
      image_url: String(image?.image_url || "").trim(),
      is_primary: Boolean(image?.is_primary),
      sort_order: Number(image?.sort_order ?? index),
    }))
    .filter((image) => image.image_url.length > 0 && image.image_url !== DEFAULT_IMAGE);
}

function formatAdminLabel(value, fallback = "N/A") {
  const raw = String(value || "").trim();
  if (!raw) {
    return fallback;
  }

  return raw
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getProductStatusValue(product = {}) {
  if (product?.is_active === false) {
    return "inactive";
  }

  const stockValue = product?.stock_quantity;
  const hasStockValue = stockValue !== "" && stockValue !== null && stockValue !== undefined;
  if (hasStockValue && Number(stockValue || 0) <= 0) {
    return "sold_out";
  }

  return "active";
}

function getProductStatusMeta(product = {}) {
  const value = getProductStatusValue(product);
  if (value === "inactive") {
    return { value, label: "Inactive", className: "inactive" };
  }
  if (value === "sold_out") {
    return { value, label: "Sold Out", className: "sold-out" };
  }
  return { value, label: "Active", className: "active" };
}

function getOrderItems(order = {}) {
  return order?.items || order?.order_items || order?.line_items || [];
}

export default function AdminDashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { token } = useAuth();

  const [activeTab, setActiveTab] = useState(() => getValidAdminTab(searchParams.get("tab")));
  const [productPanelTab, setProductPanelTab] = useState(() => getValidProductPanel(searchParams.get("panel")));
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [productMeta, setProductMeta] = useState(null);
  const [productPage, setProductPage] = useState(1);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [productQuery, setProductQuery] = useState("");
  const [productStatusFilter, setProductStatusFilter] = useState("all");
  const [categoryName, setCategoryName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);
  const [savingMeta, setSavingMeta] = useState(false);
  const [orderDrafts, setOrderDrafts] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loadingOrderDetail, setLoadingOrderDetail] = useState(false);
  const [uploadQueue, setUploadQueue] = useState([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [isUploadDragOver, setIsUploadDragOver] = useState(false);
  const [replaceImagesOnUpload, setReplaceImagesOnUpload] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [settingsForm, setSettingsForm] = useState(DEFAULT_ADMIN_SETTINGS);
  const [savingSettings, setSavingSettings] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    action: "",
    ids: [],
    title: "",
    message: "",
  });
  const [confirmBusy, setConfirmBusy] = useState(false);
  const uploadInputRef = useRef(null);

  function syncAdminUrl(nextTab, nextPanel) {
    const tab = getValidAdminTab(nextTab);
    const params = new URLSearchParams(searchParams);
    params.set("tab", tab);

    if (tab === "products") {
      params.set("panel", getValidProductPanel(nextPanel || productPanelTab));
    } else {
      params.delete("panel");
    }

    setSearchParams(params, { replace: true });
  }

  function openTab(nextTab, nextPanel) {
    const tab = getValidAdminTab(nextTab);
    setActiveTab(tab);

    if (tab === "products") {
      const panel = getValidProductPanel(nextPanel || productPanelTab);
      setProductPanelTab(panel);
      syncAdminUrl(tab, panel);
      return;
    }

    syncAdminUrl(tab);
  }

  function openProductPanel(nextPanel) {
    const panel = getValidProductPanel(nextPanel);
    setActiveTab("products");
    setProductPanelTab(panel);
    syncAdminUrl("products", panel);
  }

  const loadProducts = useCallback(async (nextPage = 1) => {
    setLoadingProducts(true);
    setError("");

    try {
      const response = await getAdminProducts(token, {
        per_page: ADMIN_PRODUCT_PAGE_SIZE,
        page: nextPage,
        search: productQuery.trim() || undefined,
      });
      setProducts(response.items || []);
      setProductMeta(response.meta || null);
      setProductPage(Number(response.meta?.current_page || nextPage));
    } catch (err) {
      setError(err.message || "Unable to load products.");
    } finally {
      setLoadingProducts(false);
    }
  }, [productQuery, token]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [dashboardData, productData, orderData, categoryData, brandData] = await Promise.all([
        getAdminDashboard(token),
        getAdminProducts(token, {
          per_page: ADMIN_PRODUCT_PAGE_SIZE,
          page: productPage,
          search: productQuery.trim() || undefined,
        }),
        getAdminOrders(token, { per_page: 20 }),
        getAdminCategories(token),
        getAdminBrands(token),
      ]);

      setDashboard(dashboardData);
      setProducts(productData.items || []);
      setProductMeta(productData.meta || null);
      setProductPage(Number(productData.meta?.current_page || productPage));
      setOrders(orderData.items || []);
      setCategories(categoryData || []);
      setBrands(brandData || []);
    } catch (err) {
      setError(err.message || "Unable to load admin data.");
    } finally {
      setLoading(false);
    }
  }, [productPage, productQuery, token]);

  useEffect(() => {
    loadAll();
  }, [token]);

  useEffect(() => {
    const tabFromUrl = getValidAdminTab(searchParams.get("tab"));
    const panelFromUrl = getValidProductPanel(searchParams.get("panel"));
    setActiveTab(tabFromUrl);
    if (tabFromUrl === "products") {
      setProductPanelTab(panelFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (!saved) {
        return;
      }
      const parsed = JSON.parse(saved);
      setSettingsForm((prev) => ({ ...prev, ...parsed }));
    } catch {
      // ignore malformed local settings
    }
  }, []);

  useEffect(() => {
    if (!success) {
      return;
    }

    const timeout = setTimeout(() => setSuccess(""), 2400);
    return () => clearTimeout(timeout);
  }, [success]);

  useEffect(() => {
    const valid = new Set(products.map((product) => Number(product.id)));
    setSelectedProductIds((prev) => prev.filter((id) => valid.has(Number(id))));
  }, [products]);

  useEffect(() => {
    if (activeTab !== "products" || productPanelTab !== "catalog") {
      return;
    }

    loadProducts(productPage);
  }, [activeTab, productPanelTab]);

  useEffect(() => {
    if (activeTab !== "products" || productPanelTab !== "catalog") {
      return;
    }

    const timeout = setTimeout(() => {
      loadProducts(1);
    }, 260);

    return () => clearTimeout(timeout);
  }, [productQuery]);

  const totals = dashboard?.totals || { users: 0, jobs: 0, orders: 0, revenue: 0, pending_payment: 0 };
  const recentOrders = useMemo(() => dashboard?.recent_orders || [], [dashboard]);
  const lowStock = useMemo(() => dashboard?.low_stock_products || [], [dashboard]);
  const topSellingProducts = useMemo(() => dashboard?.top_selling_products || [], [dashboard]);
  const maxTopSellingQty = useMemo(() => {
    if (!topSellingProducts.length) {
      return 1;
    }
    return Math.max(1, ...topSellingProducts.map((item) => Number(item?.sold_qty || 0)));
  }, [topSellingProducts]);
  const maxLowStockQty = useMemo(() => {
    if (!lowStock.length) {
      return 1;
    }
    return Math.max(1, ...lowStock.map((item) => Number(item?.stock_quantity || 0)));
  }, [lowStock]);
  const statusChart = useMemo(() => {
    const statusMeta = [
      { key: "pending", label: "Pending", icon: "clock" },
      { key: "confirmed", label: "Confirmed", icon: "checkCircle" },
      { key: "shipped", label: "Shipped", icon: "truck" },
      { key: "delivered", label: "Delivered", icon: "package" },
      { key: "cancelled", label: "Cancelled", icon: "alertCircle" },
    ];
    const counts = statusMeta.reduce((acc, status) => {
      acc[status.key] = 0;
      return acc;
    }, {});

    orders.forEach((order) => {
      const key = String(order?.status || "").toLowerCase();
      if (typeof counts[key] === "number") {
        counts[key] += 1;
      }
    });

    return statusMeta.map((status) => ({
      ...status,
      count: counts[status.key] || 0,
    }));
  }, [orders]);
  const maxStatusCount = useMemo(() => {
    if (!statusChart.length) {
      return 1;
    }
    return Math.max(1, ...statusChart.map((status) => status.count));
  }, [statusChart]);
  const overviewKpis = useMemo(() => ([
    {
      key: "users",
      label: "Customers",
      value: Number(totals.users || 0).toLocaleString("en-PK"),
      icon: "user",
      hint: "Registered accounts",
    },
    {
      key: "jobs",
      label: "Active Jobs",
      value: Number(totals.jobs || 0).toLocaleString("en-PK"),
      icon: "clock",
      hint: "Pending, confirmed and shipped",
    },
    {
      key: "orders",
      label: "Total Orders",
      value: Number(totals.orders || 0).toLocaleString("en-PK"),
      icon: "receipt",
      hint: "All-time placed orders",
    },
    {
      key: "revenue",
      label: "Paid Revenue",
      value: formatPKR(totals.revenue || 0),
      icon: "wallet",
      hint: "Successful paid amount",
    },
    {
      key: "pending",
      label: "Pending Payment",
      value: formatPKR(totals.pending_payment || 0),
      icon: "alertCircle",
      hint: "Awaiting payment clearance",
    },
  ]), [totals]);
  const orderInsights = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter((order) => String(order?.status || "").toLowerCase() === "pending").length;
    const shipped = orders.filter((order) => String(order?.status || "").toLowerCase() === "shipped").length;
    const paid = orders.filter((order) => String(order?.payment_status || "").toLowerCase() === "paid").length;
    const cod = orders.filter((order) => String(order?.payment_method || "").toLowerCase() === "cod").length;

    return [
      { key: "total", label: "Total Orders", value: total, icon: "receipt", hint: "In current list" },
      { key: "pending", label: "Pending", value: pending, icon: "clock", hint: "Needs attention" },
      { key: "shipped", label: "Shipped", value: shipped, icon: "truck", hint: "In transit" },
      { key: "paid", label: "Paid", value: paid, icon: "checkCircle", hint: "Payment completed" },
      { key: "cod", label: "COD Orders", value: cod, icon: "wallet", hint: "Cash on delivery" },
    ];
  }, [orders]);

  const previewImage = useMemo(() => {
    const primary = productForm.images.find((image) => image.is_primary);
    return primary?.image_url || productForm.images[0]?.image_url || DEFAULT_IMAGE;
  }, [productForm.images]);
  const uploadedImageRows = useMemo(
    () => productForm.images.filter((image) => {
      const url = String(image?.image_url || "").trim();
      return url.length > 0 && url !== DEFAULT_IMAGE;
    }),
    [productForm.images]
  );

  const previewPrice = useMemo(() => {
    const discount = Number(productForm.discount_price || 0);
    const base = Number(productForm.price || 0);
    if (discount > 0 && discount < base) {
      return discount;
    }
    return base;
  }, [productForm.discount_price, productForm.price]);

  const productStats = useMemo(() => {
    const total = Number(productMeta?.total || products.length);
    const active = products.filter((product) => product.is_active).length;
    const lowStockCount = products.filter((product) => Number(product.stock_quantity || 0) > 0 && Number(product.stock_quantity || 0) <= 5).length;
    const inventoryValue = products.reduce((sum, product) => {
      const price = Number(product.final_price || product.price || 0);
      const stock = Number(product.stock_quantity || 0);
      return sum + (price * stock);
    }, 0);

    return {
      total,
      active,
      lowStockCount,
      inventoryValue,
    };
  }, [productMeta, products]);

  const filteredProducts = useMemo(() => {
    const query = productQuery.trim().toLowerCase();

    return products.filter((product) => {
      const statusMatch = productStatusFilter === "all"
        ? true
        : getProductStatusValue(product) === productStatusFilter;

      if (!statusMatch) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchable = [
        product.name,
        product.sku,
        product?.category?.name,
        product?.brand?.name,
      ].filter(Boolean).join(" ").toLowerCase();

      return searchable.includes(query);
    });
  }, [products, productQuery, productStatusFilter]);
  const selectedProductSet = useMemo(
    () => new Set(selectedProductIds.map((id) => Number(id))),
    [selectedProductIds]
  );
  const visibleProductIds = useMemo(
    () => filteredProducts.map((product) => Number(product.id)),
    [filteredProducts]
  );
  const selectedVisibleCount = useMemo(
    () => visibleProductIds.filter((id) => selectedProductSet.has(id)).length,
    [visibleProductIds, selectedProductSet]
  );
  const allVisibleSelected = visibleProductIds.length > 0 && selectedVisibleCount === visibleProductIds.length;
  const categoryUsage = useMemo(() => products.reduce((acc, product) => {
    const categoryId = Number(product?.category?.id ?? product?.category_id ?? 0);
    if (categoryId > 0) {
      acc[categoryId] = (acc[categoryId] || 0) + 1;
    }
    return acc;
  }, {}), [products]);
  const brandUsage = useMemo(() => products.reduce((acc, product) => {
    const brandId = Number(product?.brand?.id ?? product?.brand_id ?? 0);
    if (brandId > 0) {
      acc[brandId] = (acc[brandId] || 0) + 1;
    }
    return acc;
  }, {}), [products]);

  function toggleProductSelection(productId) {
    const id = Number(productId);
    setSelectedProductIds((prev) => (
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    ));
  }

  function toggleSelectAllVisibleProducts() {
    setSelectedProductIds((prev) => {
      const current = new Set(prev.map((id) => Number(id)));
      const allSelected = visibleProductIds.length > 0 && visibleProductIds.every((id) => current.has(id));

      if (allSelected) {
        visibleProductIds.forEach((id) => current.delete(id));
      } else {
        visibleProductIds.forEach((id) => current.add(id));
      }

      return Array.from(current);
    });
  }

  function openConfirmDialog(payload) {
    setConfirmDialog({
      open: true,
      action: payload.action || "",
      ids: payload.ids || [],
      title: payload.title || "Confirm action",
      message: payload.message || "Are you sure you want to continue?",
    });
  }

  function closeConfirmDialog() {
    if (confirmBusy) {
      return;
    }
    setConfirmDialog({
      open: false,
      action: "",
      ids: [],
      title: "",
      message: "",
    });
  }

  function goToProductPage(nextPage) {
    const lastPage = Number(productMeta?.last_page || 1);
    const target = Math.min(Math.max(1, Number(nextPage || 1)), Math.max(1, lastPage));
    if (target === Number(productPage || 1)) {
      return;
    }
    loadProducts(target);
  }

  function handleProductInput(name, value) {
    setProductForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleProductStatusChange(value) {
    setProductForm((prev) => {
      if (value === "sold_out") {
        return { ...prev, is_active: true, stock_quantity: "0" };
      }
      if (value === "inactive") {
        return { ...prev, is_active: false };
      }

      return {
        ...prev,
        is_active: true,
        stock_quantity: Number(prev.stock_quantity || 0) <= 0 ? "" : prev.stock_quantity,
      };
    });
  }

  function updateAttachedImages(mutator) {
    setProductForm((prev) => {
      const current = extractRealImages(prev.images);
      const next = mutator(current);
      return {
        ...prev,
        images: normalizeImages(next),
      };
    });
  }

  function markImageAsPrimary(index) {
    updateAttachedImages((images) => images.map((image, idx) => ({
      ...image,
      is_primary: idx === index,
    })));
  }

  function removeAttachedImage(index) {
    updateAttachedImages((images) => images.filter((_, idx) => idx !== index));
  }

  function clearAttachedImages() {
    updateAttachedImages(() => []);
  }

  function isAllowedUploadFile(file) {
    const mimeType = String(file?.type || "").toLowerCase();
    const fileName = String(file?.name || "");
    return ALLOWED_UPLOAD_MIME_TYPES.has(mimeType) || /\.(jpe?g|png|webp)$/i.test(fileName);
  }

  function queueUploadFiles(fileList) {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) {
      return;
    }

    const validFiles = incoming.filter(isAllowedUploadFile);
    const invalidCount = incoming.length - validFiles.length;
    const existingFileKeys = new Set(
      uploadQueue.map((file) => `${file.name}-${file.size}-${file.lastModified}-${file.type}`)
    );
    const nextUniqueFiles = validFiles.filter((file) => {
      const key = `${file.name}-${file.size}-${file.lastModified}-${file.type}`;
      if (existingFileKeys.has(key)) {
        return false;
      }
      existingFileKeys.add(key);
      return true;
    });

    if (nextUniqueFiles.length > 0) {
      setUploadQueue((prev) => [...prev, ...nextUniqueFiles]);
    }

    if (invalidCount > 0) {
      setError(`${invalidCount} file(s) skipped. Only JPG, PNG, and WEBP are allowed.`);
    }
  }

  function handleFileSelect(event) {
    queueUploadFiles(event.target.files);
    if (uploadInputRef.current) {
      uploadInputRef.current.value = "";
    }
  }

  function handleUploadDragEnter(event) {
    event.preventDefault();
    event.stopPropagation();
    setIsUploadDragOver(true);
  }

  function handleUploadDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!isUploadDragOver) {
      setIsUploadDragOver(true);
    }
  }

  function handleUploadDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    const relatedTarget = event.relatedTarget;
    if (relatedTarget && event.currentTarget.contains(relatedTarget)) {
      return;
    }
    setIsUploadDragOver(false);
  }

  function handleUploadDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    setIsUploadDragOver(false);
    queueUploadFiles(event.dataTransfer?.files);
  }

  function triggerUploadPicker() {
    uploadInputRef.current?.click();
  }

  function clearUploadQueue() {
    setUploadQueue([]);
    if (uploadInputRef.current) {
      uploadInputRef.current.value = "";
    }
  }

  function removeQueuedFile(index) {
    setUploadQueue((prev) => prev.filter((_, idx) => idx !== index));
  }

  const uploadQueuedImages = useCallback(async () => {
    if (uploadQueue.length === 0 || uploadingImages) {
      return;
    }

    const batch = uploadQueue.slice(0, MAX_UPLOAD_FILES);
    setUploadingImages(true);
    setError("");

    try {
      const uploadedUrls = await uploadAdminProductImages(token, batch);
      const uploadedRows = uploadedUrls.map((url, index) => createImageRow({
        image_url: url,
        is_primary: false,
        sort_order: index,
      }));

      setProductForm((prev) => {
        const existingRealImages = extractRealImages(prev.images);
        let nextImages = replaceImagesOnUpload
          ? uploadedRows
          : [...existingRealImages, ...uploadedRows];

        if (nextImages.length === 0) {
          nextImages = [createImageRow({ image_url: DEFAULT_IMAGE, is_primary: true, sort_order: 0 })];
        } else if (!nextImages.some((image) => image.is_primary)) {
          nextImages[0].is_primary = true;
        }

        return {
          ...prev,
          images: nextImages.map((image, index) => ({
            ...image,
            sort_order: index,
          })),
        };
      });

      setUploadQueue((prev) => prev.slice(batch.length));
      setIsUploadDragOver(false);
      if (uploadInputRef.current) {
        uploadInputRef.current.value = "";
      }
      setReplaceImagesOnUpload(false);
      setSuccess(`${uploadedRows.length} image(s) uploaded successfully.`);
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        const firstKey = Object.keys(err.errors)[0];
        setError(err.errors[firstKey]?.[0] || err.message);
      } else {
        setError(err.message || "Image upload failed.");
      }
      setUploadQueue([]);
    } finally {
      setUploadingImages(false);
    }
  }, [token, uploadQueue, uploadingImages, replaceImagesOnUpload]);

  useEffect(() => {
    if (uploadQueue.length === 0 || uploadingImages) {
      return;
    }
    uploadQueuedImages();
  }, [uploadQueue, uploadingImages, uploadQueuedImages]);

  function startEditProduct(product) {
    openTab("products", "editor");
    setUploadQueue([]);
    setIsUploadDragOver(false);
    setReplaceImagesOnUpload(false);
    if (uploadInputRef.current) {
      uploadInputRef.current.value = "";
    }
    setProductForm({
      id: product.id,
      name: product.name || "",
      sku: product.sku || "",
      category_id: String(product?.category?.id || ""),
      brand_id: String(product?.brand?.id || ""),
      price: String(product.price ?? ""),
      discount_price: product.discount_price !== null ? String(product.discount_price) : "",
      stock_quantity: String(product.stock_quantity ?? ""),
      description: product.description || "",
      is_active: product.is_active !== false,
      images: normalizeImages(product?.images || []),
    });
  }

  function resetProductForm() {
    setUploadQueue([]);
    setIsUploadDragOver(false);
    setReplaceImagesOnUpload(false);
    if (uploadInputRef.current) {
      uploadInputRef.current.value = "";
    }
    setProductForm(EMPTY_PRODUCT);
  }

  function buildProductPayload() {
    const preparedImages = normalizeImages(productForm.images);

    return {
      category_id: Number(productForm.category_id),
      brand_id: Number(productForm.brand_id),
      name: productForm.name.trim(),
      sku: productForm.sku.trim(),
      description: productForm.description,
      price: Number(productForm.price),
      discount_price: productForm.discount_price ? Number(productForm.discount_price) : null,
      stock_quantity: Number(productForm.stock_quantity),
      is_active: Boolean(productForm.is_active),
      images: preparedImages,
    };
  }

  async function handleSaveProduct(event) {
    event.preventDefault();
    setSavingProduct(true);
    setError("");

    try {
      const payload = buildProductPayload();

      if (productForm.id) {
        await updateAdminProduct(token, productForm.id, payload);
        setSuccess("Product updated successfully.");
      } else {
        await createAdminProduct(token, payload);
        setSuccess("Product created successfully.");
      }

      resetProductForm();
      openProductPanel("catalog");
      await loadAll();
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        const firstKey = Object.keys(err.errors)[0];
        setError(err.errors[firstKey]?.[0] || err.message);
      } else {
        setError(err.message || "Product save failed.");
      }
    } finally {
      setSavingProduct(false);
    }
  }

  function requestDeleteProduct(productId) {
    openConfirmDialog({
      action: "delete_products",
      ids: [Number(productId)],
      title: "Delete product?",
      message: "This product will be removed permanently.",
    });
  }

  function requestDeleteSelectedProducts() {
    if (selectedProductIds.length === 0) {
      return;
    }
    openConfirmDialog({
      action: "delete_products",
      ids: selectedProductIds,
      title: "Delete selected products?",
      message: `${selectedProductIds.length} selected products will be removed permanently.`,
    });
  }

  function requestDeleteCategory(category) {
    const linked = Number(categoryUsage[Number(category.id)] || 0);
    if (linked > 0) {
      setError(`Cannot delete category "${category.name}". ${linked} products are linked to it.`);
      return;
    }
    openConfirmDialog({
      action: "delete_category",
      ids: [Number(category.id)],
      title: "Delete category?",
      message: `Category "${category.name}" will be deleted.`,
    });
  }

  function requestDeleteBrand(brand) {
    const linked = Number(brandUsage[Number(brand.id)] || 0);
    if (linked > 0) {
      setError(`Cannot delete brand "${brand.name}". ${linked} products are linked to it.`);
      return;
    }
    openConfirmDialog({
      action: "delete_brand",
      ids: [Number(brand.id)],
      title: "Delete brand?",
      message: `Brand "${brand.name}" will be deleted.`,
    });
  }

  async function handleConfirmAction() {
    if (!confirmDialog.open || !confirmDialog.action) {
      return;
    }

    setConfirmBusy(true);
    setError("");

    try {
      if (confirmDialog.action === "delete_products") {
        const ids = confirmDialog.ids.map((id) => Number(id)).filter((id) => Number.isFinite(id));
        const removed = [];
        let failed = 0;

        for (const id of ids) {
          try {
            await deleteAdminProduct(token, id);
            removed.push(id);
          } catch {
            failed += 1;
          }
        }

        if (removed.length > 0) {
          const removedSet = new Set(removed);
          setSelectedProductIds((prev) => prev.filter((id) => !removedSet.has(Number(id))));
          setSuccess(removed.length > 1 ? `${removed.length} products deleted.` : "Product deleted.");
        }

        if (failed > 0) {
          setError(`${failed} product(s) could not be deleted because they are linked with orders/cart records.`);
        }
      } else if (confirmDialog.action === "delete_category") {
        const categoryId = Number(confirmDialog.ids[0]);
        await deleteAdminCategory(token, categoryId);
        setSuccess("Category deleted.");
      } else if (confirmDialog.action === "delete_brand") {
        const brandId = Number(confirmDialog.ids[0]);
        await deleteAdminBrand(token, brandId);
        setSuccess("Brand deleted.");
      }

      await loadAll();
      setConfirmDialog({
        open: false,
        action: "",
        ids: [],
        title: "",
        message: "",
      });
    } catch (err) {
      if (err instanceof ApiError && (confirmDialog.action === "delete_category" || confirmDialog.action === "delete_brand")) {
        setError("Unable to delete this item. It may be linked with existing products.");
      } else {
        setError(err.message || "Unable to complete this action.");
      }
    } finally {
      setConfirmBusy(false);
    }
  }

  async function handleCreateCategory(event) {
    event.preventDefault();
    if (!categoryName.trim()) {
      return;
    }

    setSavingMeta(true);
    setError("");

    try {
      await createAdminCategory(token, {
        name: categoryName.trim(),
        is_active: true,
      });

      setCategoryName("");
      setSuccess("Category created.");
      await loadAll();
    } catch (err) {
      setError(err.message || "Category create failed.");
    } finally {
      setSavingMeta(false);
    }
  }

  async function handleCreateBrand(event) {
    event.preventDefault();
    if (!brandName.trim()) {
      return;
    }

    setSavingMeta(true);
    setError("");

    try {
      await createAdminBrand(token, {
        name: brandName.trim(),
        is_active: true,
      });

      setBrandName("");
      setSuccess("Brand created.");
      await loadAll();
    } catch (err) {
      setError(err.message || "Brand create failed.");
    } finally {
      setSavingMeta(false);
    }
  }

  function getOrderDraft(order) {
    return orderDrafts[order.id] || {
      status: order.status,
      payment_status: order.payment_status,
    };
  }

  function setOrderDraft(orderId, field, value) {
    setOrderDrafts((prev) => ({
      ...prev,
      [orderId]: {
        ...(prev[orderId] || {}),
        [field]: value,
      },
    }));
  }

  function handleSettingChange(name, value) {
    setSettingsForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSettingToggle(name, checked) {
    setSettingsForm((prev) => ({
      ...prev,
      [name]: Boolean(checked),
    }));
  }

  async function handleSaveSettings(event) {
    event.preventDefault();
    setSavingSettings(true);
    setError("");

    try {
      const payload = {
        ...settingsForm,
        low_stock_threshold: Math.max(0, Number(settingsForm.low_stock_threshold || 0)),
      };
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(payload));
      setSettingsForm(payload);
      setSuccess("Admin settings saved.");
    } catch {
      setError("Unable to save admin settings.");
    } finally {
      setSavingSettings(false);
    }
  }

  function handleResetSettings() {
    window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
    setSettingsForm({ ...DEFAULT_ADMIN_SETTINGS });
    setSuccess("Settings restored to defaults.");
  }

  async function handleOrderUpdate(order) {
    const draft = getOrderDraft(order);

    try {
      await updateAdminOrderStatus(token, order.id, {
        status: draft.status,
        payment_status: draft.payment_status,
      });

      setSuccess(`Order ${order.order_number} updated.`);
      await loadAll();
    } catch (err) {
      setError(err.message || "Order update failed.");
    }
  }

  async function openOrderDetails(order) {
    setSelectedOrder(order);
    setLoadingOrderDetail(true);
    setError("");

    try {
      const detail = await getAdminOrder(token, order.id);
      if (detail) {
        setSelectedOrder(detail);
      }
    } catch {
      setSelectedOrder(order);
    } finally {
      setLoadingOrderDetail(false);
    }
  }

  function closeOrderDetails() {
    if (loadingOrderDetail) {
      return;
    }
    setSelectedOrder(null);
  }

  function getStockTone(stock) {
    const parsed = Number(stock || 0);
    if (parsed <= 0) {
      return { label: "Out of stock", tone: "out" };
    }
    if (parsed <= 5) {
      return { label: `Low (${parsed})`, tone: "low" };
    }
    return { label: `${parsed} units`, tone: "healthy" };
  }

  const selectedOrderItems = getOrderItems(selectedOrder);
  const selectedOrderAddress = selectedOrder?.address || {};
  const selectedOrderCustomerName = selectedOrderAddress.full_name || selectedOrder?.user?.name || "-";
  const selectedOrderPhone = selectedOrderAddress.phone || selectedOrder?.user?.phone || "";

  if (loading) {
    return (
      <div className="admin-content">
        <PanelSkeleton blocks={2} />
        <div className="admin-panel-grid">
          <TableSkeleton rows={5} />
          <PanelSkeleton blocks={5} />
        </div>
      </div>
    );
  }

  return (
    <div className="admin-content">
      <header className="admin-header">
        <div className="admin-header-copy">
          <span className="pill">Production Admin</span>
          <h1>Store Management Dashboard</h1>
          <p>Track orders, revenue, inventory, and operations from one admin workspace.</p>
        </div>
        <button className="btn btn-soft" type="button" onClick={loadAll}>
          <UiIcon name="clock" />
          Refresh Data
        </button>
      </header>

      {error && <div className="admin-alert admin-alert-error">{error}</div>}
      {success && <div className="admin-alert admin-alert-success">{success}</div>}

      <div className="admin-tabs">
        <button type="button" className={activeTab === "overview" ? "active" : ""} onClick={() => openTab("overview")}>Overview</button>
        <button
          type="button"
          className={activeTab === "products" ? "active" : ""}
          onClick={() => openTab("products", "catalog")}
        >
          Products
        </button>
        <button type="button" className={activeTab === "orders" ? "active" : ""} onClick={() => openTab("orders")}>Orders</button>
        <button type="button" className={activeTab === "settings" ? "active" : ""} onClick={() => openTab("settings")}>Settings</button>
      </div>

      {activeTab === "overview" && (
        <section className="admin-section admin-overview-section">
          <div className="admin-overview-kpis">
            {overviewKpis.map((kpi) => (
              <article key={kpi.key} className="admin-overview-kpi">
                <div className="admin-overview-kpi-head">
                  <span className="admin-overview-kpi-icon">
                    <UiIcon name={kpi.icon} />
                  </span>
                  <p>{kpi.label}</p>
                </div>
                <strong>{kpi.value}</strong>
                <span>{kpi.hint}</span>
              </article>
            ))}
          </div>

          <div className="admin-overview-charts">
            <article className="card admin-chart-card">
              <div className="admin-chart-head">
                <h3><UiIcon name="list" />Order Status Mix</h3>
                <p>Based on latest loaded orders</p>
              </div>
              <div className="admin-chart-stack">
                {statusChart.map((status) => (
                  <div key={status.key} className={`admin-chart-row admin-chart-row-${status.key}`}>
                    <div className="admin-chart-label">
                      <UiIcon name={status.icon} />
                      <span>{status.label}</span>
                    </div>
                    <div className="admin-chart-track">
                      <span style={{ width: `${(status.count / maxStatusCount) * 100}%` }} />
                    </div>
                    <strong>{status.count}</strong>
                  </div>
                ))}
              </div>
            </article>

            <article className="card admin-chart-card">
              <div className="admin-chart-head">
                <h3><UiIcon name="package" />Top Selling Products</h3>
                <p>Backend sales quantity ranking</p>
              </div>
              <div className="admin-chart-stack">
                {topSellingProducts.slice(0, 6).map((item) => (
                  <div key={item.product_id} className="admin-chart-row admin-chart-row-top">
                    <div className="admin-chart-label">
                      <UiIcon name="checkCircle" />
                      <span>{item.name || `Product #${item.product_id}`}</span>
                    </div>
                    <div className="admin-chart-track">
                      <span style={{ width: `${(Number(item?.sold_qty || 0) / maxTopSellingQty) * 100}%` }} />
                    </div>
                    <strong>{Number(item?.sold_qty || 0)}</strong>
                  </div>
                ))}
                {topSellingProducts.length === 0 && (
                  <p className="small">No top-selling data available yet.</p>
                )}
              </div>
            </article>
          </div>

          <div className="admin-panel-grid">
            <article className="card">
              <h3><UiIcon name="receipt" />Recent Orders</h3>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>User</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.order_number}</td>
                        <td>{order?.user?.name || "-"}</td>
                        <td>
                          <span className={`admin-order-status-badge status-${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{formatPKR(order.total_amount || 0)}</td>
                      </tr>
                    ))}
                    {recentOrders.length === 0 && (
                      <tr>
                        <td colSpan={4}>No recent orders found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="card admin-low-stock-card">
              <h3><UiIcon name="alertCircle" />Low Stock Products</h3>
              <div className="admin-low-stock-list">
                {lowStock.map((item) => (
                  <article key={item.id} className="admin-low-stock-item">
                    <div className="admin-low-stock-copy">
                      <strong>{item.name}</strong>
                      <span>{item.sku || "No SKU"}</span>
                    </div>
                    <div className="admin-low-stock-meter">
                      <div className="admin-low-stock-track">
                        <span style={{ width: `${(Number(item.stock_quantity || 0) / maxLowStockQty) * 100}%` }} />
                      </div>
                      <em>{item.stock_quantity}</em>
                    </div>
                  </article>
                ))}
                {lowStock.length === 0 && (
                  <p className="small">All active products are well stocked.</p>
                )}
              </div>
            </article>
          </div>
        </section>
      )}

      {activeTab === "products" && (
        <section className="admin-section">
          <article className="card admin-products-intro">
            <div className="admin-products-intro-head">
              <div>
                <h3>Products Control Center</h3>
                <p>Manage catalog records, monitor inventory health, and quickly update storefront-ready data.</p>
              </div>
              <button
                className="btn btn-main"
                type="button"
                onClick={() => {
                  resetProductForm();
                  openProductPanel("editor");
                }}
              >
                New Product
              </button>
            </div>

            <div className="admin-products-intro-kpis">
              <article className="admin-kpi">
                <span>Total Products</span>
                <strong>{productStats.total}</strong>
              </article>
              <article className="admin-kpi">
                <span>Active Listings</span>
                <strong>{productStats.active}</strong>
              </article>
              <article className="admin-kpi">
                <span>Low Stock</span>
                <strong>{productStats.lowStockCount}</strong>
              </article>
              <article className="admin-kpi">
                <span>Inventory Value</span>
                <strong>{formatPKR(productStats.inventoryValue)}</strong>
              </article>
            </div>

            {productPanelTab === "catalog" && (
              <div className="admin-products-toolbar">
                <label className="admin-products-search">
                  <span>Search Product</span>
                  <input
                    value={productQuery}
                    onChange={(event) => setProductQuery(event.target.value)}
                    placeholder="Search by name, SKU, brand, category"
                  />
                </label>

                <label className="admin-products-filter">
                  <span>Status</span>
                  <select value={productStatusFilter} onChange={(event) => setProductStatusFilter(event.target.value)}>
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="sold_out">Sold Out</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </label>
              </div>
            )}
          </article>

          <div className="admin-subtabs">
            <button
              type="button"
              className={productPanelTab === "catalog" ? "active" : ""}
              onClick={() => openProductPanel("catalog")}
            >
              Catalog
            </button>
            <button
              type="button"
              className={productPanelTab === "editor" ? "active" : ""}
              onClick={() => openProductPanel("editor")}
            >
              Product Editor
            </button>
            <button
              type="button"
              className={productPanelTab === "meta" ? "active" : ""}
              onClick={() => openProductPanel("meta")}
            >
              Categories & Brands
            </button>
          </div>

          {productPanelTab === "editor" && (
          <div className="admin-product-grid">
            <article className="card admin-form-card">
              <h3>{productForm.id ? "Edit Product" : "Add Product"}</h3>
              <p>{productForm.id ? "Update product details and publish changes." : "Create a new product listing with media and pricing."}</p>
              <form className="form" onSubmit={handleSaveProduct}>
                <div className="form-2">
                  <div className="form-row">
                    <label>Name</label>
                    <input value={productForm.name} onChange={(event) => handleProductInput("name", event.target.value)} required />
                  </div>
                  <div className="form-row">
                    <label>SKU</label>
                    <input value={productForm.sku} onChange={(event) => handleProductInput("sku", event.target.value)} required />
                  </div>
                </div>

                <div className="form-2">
                  <div className="form-row">
                    <label>Category</label>
                    <select value={productForm.category_id} onChange={(event) => handleProductInput("category_id", event.target.value)} required>
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-row">
                    <label>Brand</label>
                    <select value={productForm.brand_id} onChange={(event) => handleProductInput("brand_id", event.target.value)} required>
                      <option value="">Select brand</option>
                      {brands.map((brand) => (
                        <option key={brand.id} value={brand.id}>{brand.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-2">
                  <div className="form-row">
                    <label>Price</label>
                    <input type="number" min="0" value={productForm.price} onChange={(event) => handleProductInput("price", event.target.value)} required />
                  </div>
                  <div className="form-row">
                    <label>Discount Price</label>
                    <input type="number" min="0" value={productForm.discount_price} onChange={(event) => handleProductInput("discount_price", event.target.value)} />
                  </div>
                </div>

                <div className="form-2">
                  <div className="form-row">
                    <label>Stock Quantity</label>
                    <input type="number" min="0" value={productForm.stock_quantity} onChange={(event) => handleProductInput("stock_quantity", event.target.value)} required />
                  </div>
                  <div className="form-row admin-checkbox-row">
                    <label htmlFor="productStatus">Product Status</label>
                    <select
                      id="productStatus"
                      value={getProductStatusValue(productForm)}
                      onChange={(event) => handleProductStatusChange(event.target.value)}
                    >
                      <option value="active">Active</option>
                      <option value="sold_out">Sold Out</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <label>Description</label>
                  <textarea value={productForm.description} onChange={(event) => handleProductInput("description", event.target.value)} rows={3} />
                </div>

                <div className="admin-image-manager">
                  <div className="admin-image-head">
                    <h4>Product Images</h4>
                  </div>

                  <div
                    className={`admin-upload-dropzone ${isUploadDragOver ? "is-dragover" : ""}`}
                    onDragEnter={handleUploadDragEnter}
                    onDragOver={handleUploadDragOver}
                    onDragLeave={handleUploadDragLeave}
                    onDrop={handleUploadDrop}
                  >
                    <input
                      ref={uploadInputRef}
                      className="admin-file-input admin-file-input-hidden"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      multiple
                      onChange={handleFileSelect}
                    />
                    <div className="admin-upload-dropzone-copy">
                      <span className="admin-upload-dropzone-icon">
                        <UiIcon name="package" />
                      </span>
                      <div>
                        <strong>Drag & drop product images</strong>
                        <p>JPG, PNG, WEBP (max 5MB each). Upload starts automatically after select/drop.</p>
                      </div>
                    </div>
                    <div className="admin-upload-dropzone-actions">
                      <button className="btn btn-soft" type="button" onClick={triggerUploadPicker}>
                        <UiIcon name="plus" />
                        Choose Images
                      </button>
                      {uploadQueue.length > 0 && (
                        <button className="btn btn-soft" type="button" onClick={clearUploadQueue}>
                          <UiIcon name="trash" />
                          Clear Queue
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="admin-upload-strip">
                    <p className="admin-upload-meta">
                      {uploadingImages
                        ? `Uploading ${Math.min(uploadQueue.length, MAX_UPLOAD_FILES)} image(s)...`
                        : uploadQueue.length > 0
                          ? `${uploadQueue.length} file(s) queued`
                          : "Images auto-upload when selected"}
                    </p>
                  </div>

                  {uploadQueue.length > 0 && (
                    <div className="admin-upload-queue">
                      {uploadQueue.map((file, index) => (
                        <div
                          key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                          className="admin-upload-file"
                        >
                          <div className="admin-upload-file-copy">
                            <strong>{file.name}</strong>
                            <span>{formatFileSize(file.size)}</span>
                          </div>
                          <button
                            className="btn btn-soft"
                            type="button"
                            onClick={() => removeQueuedFile(index)}
                          >
                            <UiIcon name="trash" />
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="admin-uploaded-summary">
                    <div className="admin-uploaded-head">
                      <p>
                        {uploadedImageRows.length > 0
                          ? `${uploadedImageRows.length} image(s) attached.`
                          : "No uploaded image yet. Drag and drop files above to attach images."}
                      </p>
                      {uploadedImageRows.length > 0 && (
                        <button className="btn btn-soft" type="button" onClick={clearAttachedImages}>
                          <UiIcon name="trash" />
                          Clear All
                        </button>
                      )}
                    </div>
                    <label className="admin-image-replace-check">
                      <input
                        type="checkbox"
                        checked={replaceImagesOnUpload}
                        onChange={(event) => setReplaceImagesOnUpload(event.target.checked)}
                      />
                      <span>Replace existing images on next upload</span>
                    </label>
                    <p className="admin-upload-note">After image changes, click {productForm.id ? "Update Product" : "Create Product"} to save.</p>
                    {uploadedImageRows.length > 0 && (
                      <div className="admin-uploaded-strip">
                        {uploadedImageRows.map((image, index) => (
                          <div
                            key={`uploaded-image-${index}`}
                            className={`admin-uploaded-card ${image.is_primary ? "is-primary" : ""}`}
                          >
                            <div className="admin-uploaded-thumb">
                              <SafeImage src={image.image_url} alt={`Uploaded image ${index + 1}`} index={index} />
                            </div>
                            <div className="admin-uploaded-card-actions">
                              <button
                                className="btn btn-soft"
                                type="button"
                                onClick={() => markImageAsPrimary(index)}
                                disabled={image.is_primary}
                              >
                                <UiIcon name="checkCircle" />
                                {image.is_primary ? "Cover" : "Set Cover"}
                              </button>
                              <button
                                className="btn btn-soft"
                                type="button"
                                onClick={() => removeAttachedImage(index)}
                              >
                                <UiIcon name="trash" />
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="admin-row-actions">
                  <button className="btn btn-main" type="submit" disabled={savingProduct}>
                    {savingProduct ? "Saving..." : productForm.id ? "Update Product" : "Create Product"}
                  </button>
                  {productForm.id && (
                    <button
                      className="btn btn-soft"
                      type="button"
                      onClick={() => {
                        resetProductForm();
                        openProductPanel("catalog");
                      }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </article>

            <article className="card admin-preview-card">
              <h3>Card Preview</h3>
              <p>Product card style according to storefront design.</p>
              <article className="product-card best-card">
                <div className="best-visual">
                  <SafeImage src={previewImage} alt={productForm.name || "Product preview"} index={0} />
                  <span className="best-tag">{(brands.find((brand) => String(brand.id) === String(productForm.brand_id))?.name || "Brand").slice(0, 16)}</span>
                </div>
                <div className="card-body">
                  <p className="best-kicker">{categories.find((category) => String(category.id) === String(productForm.category_id))?.name || "Category"}</p>
                  <h3>{productForm.name || "Product Name"}</h3>
                  <p className="best-copy">{productForm.description || "Product description preview will appear here."}</p>
                  <div className="best-specs">
                    <span>SKU: {productForm.sku || "---"}</span>
                    <span>Stock: {productForm.stock_quantity || 0}</span>
                  </div>
                  <div className="best-footer">
                    <span className="price">{formatPKR(previewPrice || 0)}</span>
                    <span className="best-cta">Open Details</span>
                  </div>
                </div>
              </article>

            </article>
          </div>
          )}

          {productPanelTab === "catalog" && (
          <article className="card admin-products-table-card">
            <div className="admin-products-table-head">
              <div>
                <h3>Catalog List</h3>
                <p>{filteredProducts.length} of {products.length} visible on this page ({Number(productMeta?.total || products.length)} total)</p>
              </div>
              <div className="admin-products-table-actions">
                <span>{selectedProductIds.length} selected</span>
                <button
                  className="btn btn-soft"
                  type="button"
                  onClick={() => setSelectedProductIds([])}
                  disabled={selectedProductIds.length === 0}
                >
                  Clear
                </button>
                <button
                  className="btn btn-soft"
                  type="button"
                  onClick={requestDeleteSelectedProducts}
                  disabled={selectedProductIds.length === 0}
                >
                  <UiIcon name="trash" />
                  Delete Selected
                </button>
              </div>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAllVisibleProducts}
                        aria-label="Select all visible products"
                      />
                    </th>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Images</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => {
                    const primaryImage = product?.images?.find((image) => image.is_primary)?.image_url
                      || product?.images?.[0]?.image_url
                      || DEFAULT_IMAGE;
                    const stockInfo = getStockTone(product.stock_quantity);
                    const basePrice = Number(product.price || 0);
                    const finalPrice = Number(product.final_price || product.price || 0);
                    const hasDiscount = finalPrice < basePrice;
                    const statusInfo = getProductStatusMeta(product);

                    return (
                      <tr key={product.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedProductSet.has(Number(product.id))}
                            onChange={() => toggleProductSelection(product.id)}
                            aria-label={`Select ${product.name}`}
                          />
                        </td>
                        <td>
                          <div className="admin-product-cell">
                            <div className="admin-product-cell-image">
                              <SafeImage src={primaryImage} alt={product.name} index={product.id} />
                            </div>
                            <div className="admin-product-cell-meta">
                              <strong>{product.name}</strong>
                              <span>{product?.brand?.name || "No brand assigned"}</span>
                            </div>
                          </div>
                        </td>
                      <td>{product.sku}</td>
                      <td>{product?.category?.name || "-"}</td>
                      <td>
                        <div className="admin-price-cell">
                          <strong>{formatPKR(finalPrice)}</strong>
                          {hasDiscount && <span>{formatPKR(basePrice)}</span>}
                        </div>
                      </td>
                      <td>
                        <span className={`admin-stock-chip ${stockInfo.tone}`}>{stockInfo.label}</span>
                      </td>
                      <td>
                        <span className="admin-count-pill">{product?.images?.length || 0}</span>
                      </td>
                      <td>
                        <span className={`admin-status-chip ${statusInfo.className}`}>
                          {statusInfo.label}
                        </span>
                      </td>
                      <td>
                        <div className="admin-row-actions">
                          <button className="btn btn-soft" type="button" onClick={() => startEditProduct(product)}>
                            <UiIcon name="note" />
                            Edit
                          </button>
                          <button className="btn btn-soft" type="button" onClick={() => requestDeleteProduct(product.id)}>
                            <UiIcon name="trash" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                    );
                  })}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={9}>{products.length === 0 ? "No products available." : "No products match current filters."}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {Number(productMeta?.last_page || 1) > 1 && (
              <div className="admin-pagination admin-product-pagination">
                <button
                  className="btn btn-soft"
                  type="button"
                  onClick={() => goToProductPage(Number(productPage || 1) - 1)}
                  disabled={loadingProducts || Number(productPage || 1) <= 1}
                >
                  Previous
                </button>
                <span>
                  Page {Number(productPage || 1)} of {Number(productMeta?.last_page || 1)}
                </span>
                <button
                  className="btn btn-soft"
                  type="button"
                  onClick={() => goToProductPage(Number(productPage || 1) + 1)}
                  disabled={loadingProducts || Number(productPage || 1) >= Number(productMeta?.last_page || 1)}
                >
                  Next
                </button>
              </div>
            )}
          </article>
          )}

          {productPanelTab === "meta" && (
            <article className="card admin-taxonomy-card">
              <div className="admin-taxonomy-head">
                <h3>Categories and Brands</h3>
                <p>Manage product taxonomy used in filters and product assignment.</p>
              </div>

              <div className="admin-taxonomy-grid">
                <article className="admin-taxonomy-block">
                  <h4>Categories</h4>
                  <form className="admin-taxonomy-form" onSubmit={handleCreateCategory}>
                    <input value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="New category name" />
                    <button className="btn btn-soft" type="submit" disabled={savingMeta}>Add Category</button>
                  </form>
                  <div className="admin-chip-list">
                    {categories.map((category) => (
                      <div key={category.id} className="admin-chip-item">
                        <span>{category.name}</span>
                        <button
                          type="button"
                          className="admin-chip-delete"
                          onClick={() => requestDeleteCategory(category)}
                          aria-label={`Delete ${category.name}`}
                        >
                          <UiIcon name="trash" />
                        </button>
                      </div>
                    ))}
                    {categories.length === 0 && <p className="small">No categories yet.</p>}
                  </div>
                </article>

                <article className="admin-taxonomy-block">
                  <h4>Brands</h4>
                  <form className="admin-taxonomy-form" onSubmit={handleCreateBrand}>
                    <input value={brandName} onChange={(event) => setBrandName(event.target.value)} placeholder="New brand name" />
                    <button className="btn btn-soft" type="submit" disabled={savingMeta}>Add Brand</button>
                  </form>
                  <div className="admin-chip-list">
                    {brands.map((brand) => (
                      <div key={brand.id} className="admin-chip-item">
                        <span>{brand.name}</span>
                        <button
                          type="button"
                          className="admin-chip-delete"
                          onClick={() => requestDeleteBrand(brand)}
                          aria-label={`Delete ${brand.name}`}
                        >
                          <UiIcon name="trash" />
                        </button>
                      </div>
                    ))}
                    {brands.length === 0 && <p className="small">No brands yet.</p>}
                  </div>
                </article>
              </div>
            </article>
          )}
        </section>
      )}

      {activeTab === "orders" && (
        <section className="admin-section admin-orders-section">
          <article className="card admin-orders-intro">
            <div className="admin-orders-intro-head">
              <div>
                <h3><UiIcon name="truck" />Order Operations</h3>
                <p>Review order progress, update status, and keep payment states synchronized.</p>
              </div>
            </div>

            <div className="admin-orders-kpis">
              {orderInsights.map((item) => (
                <article key={item.key} className={`admin-orders-kpi ${item.key}`}>
                  <span><UiIcon name={item.icon} />{item.label}</span>
                  <strong>{Number(item.value || 0).toLocaleString("en-PK")}</strong>
                  <p>{item.hint}</p>
                </article>
              ))}
            </div>
          </article>

          <article className="card admin-orders-table-card">
            <div className="admin-orders-table-head">
              <h3><UiIcon name="list" />Manage Orders</h3>
              <p>{orders.length} orders loaded</p>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table admin-orders-table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const draft = getOrderDraft(order);
                    const customerName = order?.address?.full_name || order?.user?.name || "-";
                    const phone = order?.address?.phone || "";

                    return (
                      <tr key={order.id}>
                        <td>
                          <div className="admin-order-cell">
                            <strong>{order.order_number}</strong>
                            <span><UiIcon name="calendar" />{order?.created_at ? new Date(order.created_at).toLocaleString("en-PK") : "No date"}</span>
                          </div>
                        </td>
                        <td>
                          <div className="admin-order-cell">
                            <strong>{customerName}</strong>
                            <span>{phone || "No contact"}</span>
                          </div>
                        </td>
                        <td>
                          <div className="admin-order-status-cell">
                            <span className={`admin-order-status-badge status-${draft.status}`}>
                              {draft.status}
                            </span>
                            <select
                              className="admin-order-select"
                              value={draft.status}
                              onChange={(event) => setOrderDraft(order.id, "status", event.target.value)}
                            >
                              <option value="pending">pending</option>
                              <option value="confirmed">confirmed</option>
                              <option value="shipped">shipped</option>
                              <option value="delivered">delivered</option>
                              <option value="cancelled">cancelled</option>
                            </select>
                          </div>
                        </td>
                        <td>
                          <div className="admin-order-status-cell">
                            <span className={`admin-order-status-badge status-${draft.payment_status}`}>
                              {draft.payment_status}
                            </span>
                            <select
                              className="admin-order-select"
                              value={draft.payment_status}
                              onChange={(event) => setOrderDraft(order.id, "payment_status", event.target.value)}
                            >
                              <option value="pending">pending</option>
                              <option value="paid">paid</option>
                              <option value="failed">failed</option>
                              <option value="refunded">refunded</option>
                            </select>
                          </div>
                        </td>
                        <td>
                          <div className="admin-order-total-cell">
                            <strong>{formatPKR(order.total_amount || 0)}</strong>
                            <span>{String(order?.payment_method || "cod").toUpperCase()}</span>
                          </div>
                        </td>
                        <td>
                          <div className="admin-order-actions">
                            <button className="btn btn-soft admin-order-details-btn" type="button" onClick={() => openOrderDetails(order)}>
                              <UiIcon name="eye" />
                              Details
                            </button>
                            <button className="btn btn-soft admin-order-save-btn" type="button" onClick={() => handleOrderUpdate(order)}>
                              <UiIcon name="checkCircle" />
                              Save
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={6}>No orders found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>
        </section>
      )}

      {activeTab === "settings" && (
        <section className="admin-section">
          <form className="admin-settings-grid" onSubmit={handleSaveSettings}>
            <article className="card admin-settings-card">
              <h3>Order Workflow Settings</h3>
              <p>Control defaults for order processing and internal notifications.</p>

              <div className="admin-settings-group">
                <label className="form-row" htmlFor="defaultOrderStatus">
                  <span>Default Order Status</span>
                  <select
                    id="defaultOrderStatus"
                    value={settingsForm.default_order_status}
                    onChange={(event) => handleSettingChange("default_order_status", event.target.value)}
                  >
                    <option value="pending">pending</option>
                    <option value="confirmed">confirmed</option>
                    <option value="shipped">shipped</option>
                    <option value="delivered">delivered</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                </label>

                <label className="form-row" htmlFor="lowStockThreshold">
                  <span>Low Stock Threshold</span>
                  <input
                    id="lowStockThreshold"
                    type="number"
                    min="0"
                    value={settingsForm.low_stock_threshold}
                    onChange={(event) => handleSettingChange("low_stock_threshold", event.target.value)}
                  />
                </label>
              </div>

              <div className="admin-settings-group">
                <label className="admin-toggle-row" htmlFor="autoConfirmCod">
                  <div>
                    <strong>Auto Confirm COD Orders</strong>
                    <span>Mark fresh COD orders as confirmed after placement.</span>
                  </div>
                  <input
                    id="autoConfirmCod"
                    type="checkbox"
                    checked={Boolean(settingsForm.auto_confirm_cod)}
                    onChange={(event) => handleSettingToggle("auto_confirm_cod", event.target.checked)}
                  />
                </label>

                <label className="admin-toggle-row" htmlFor="notifyOnNewOrder">
                  <div>
                    <strong>Notify On New Order</strong>
                    <span>Enable desktop alerts for newly placed orders.</span>
                  </div>
                  <input
                    id="notifyOnNewOrder"
                    type="checkbox"
                    checked={Boolean(settingsForm.notify_on_new_order)}
                    onChange={(event) => handleSettingToggle("notify_on_new_order", event.target.checked)}
                  />
                </label>
              </div>
            </article>

            <article className="card admin-settings-card admin-settings-card-side">
              <h3>Catalog & Visibility</h3>
              <p>Decide how inventory and stock information appear in admin operations.</p>

              <div className="admin-settings-group">
                <label className="admin-toggle-row" htmlFor="publishOutOfStock">
                  <div>
                    <strong>Publish Out-of-Stock Products</strong>
                    <span>Keep sold-out items visible in storefront listings.</span>
                  </div>
                  <input
                    id="publishOutOfStock"
                    type="checkbox"
                    checked={Boolean(settingsForm.publish_out_of_stock)}
                    onChange={(event) => handleSettingToggle("publish_out_of_stock", event.target.checked)}
                  />
                </label>

                <label className="admin-toggle-row" htmlFor="showInventoryToAdminsOnly">
                  <div>
                    <strong>Inventory Visible to Admins Only</strong>
                    <span>Restrict exact stock counts from non-admin interfaces.</span>
                  </div>
                  <input
                    id="showInventoryToAdminsOnly"
                    type="checkbox"
                    checked={Boolean(settingsForm.show_inventory_to_admins_only)}
                    onChange={(event) => handleSettingToggle("show_inventory_to_admins_only", event.target.checked)}
                  />
                </label>
              </div>

              <div className="admin-settings-note">
                These settings are stored locally for admin panel operations and can be reset anytime.
              </div>

              <div className="admin-settings-actions">
                <button className="btn btn-main" type="submit" disabled={savingSettings}>
                  {savingSettings ? "Saving..." : "Save Settings"}
                </button>
                <button className="btn btn-soft" type="button" onClick={handleResetSettings} disabled={savingSettings}>
                  Reset Defaults
                </button>
              </div>
            </article>
          </form>
        </section>
      )}

      {selectedOrder && (
        <div className="admin-confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="adminOrderDetailTitle">
          <div className="admin-order-detail-modal">
            <div className="admin-order-detail-head">
              <div>
                <p className="pill">Order History</p>
                <h3 id="adminOrderDetailTitle">{selectedOrder.order_number || `Order #${selectedOrder.id}`}</h3>
                <span>
                  {selectedOrder?.created_at
                    ? new Date(selectedOrder.created_at).toLocaleString("en-PK")
                    : "Date not available"}
                </span>
              </div>
              <button className="btn btn-soft" type="button" onClick={closeOrderDetails} disabled={loadingOrderDetail}>
                Close
              </button>
            </div>

            <div className="admin-order-detail-grid">
              <article className="admin-order-detail-card">
                <h4><UiIcon name="user" />Customer</h4>
                <p><strong>{selectedOrderCustomerName}</strong></p>
                <p>{selectedOrderPhone || "No contact"}</p>
                <p>{selectedOrder?.user?.email || ""}</p>
              </article>

              <article className="admin-order-detail-card">
                <h4><UiIcon name="mapPin" />Delivery Address</h4>
                <p>{selectedOrderAddress.line_1 || "-"}</p>
                {selectedOrderAddress.line_2 && <p>{selectedOrderAddress.line_2}</p>}
                <p>
                  {[selectedOrderAddress.city, selectedOrderAddress.state, selectedOrderAddress.postal_code, selectedOrderAddress.country]
                    .filter(Boolean)
                    .join(", ") || "-"}
                </p>
              </article>

              <article className="admin-order-detail-card">
                <h4><UiIcon name="wallet" />Payment</h4>
                <p>{formatAdminLabel(selectedOrder.payment_method, "COD")}</p>
                <p>
                  <span className={`admin-order-status-badge status-${selectedOrder.payment_status || "pending"}`}>
                    {selectedOrder.payment_status || "pending"}
                  </span>
                </p>
                <p><strong>{formatPKR(selectedOrder.total_amount || 0)}</strong></p>
              </article>
            </div>

            <div className="admin-order-detail-items">
              <div className="admin-order-detail-section-head">
                <h4><UiIcon name="list" />Order Items</h4>
                {loadingOrderDetail && <span>Loading full detail...</span>}
              </div>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Qty</th>
                      <th>Unit Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrderItems.map((item, index) => {
                      const unitPrice = Number(item.discount_price ?? item.unit_price ?? item.price ?? 0);
                      const lineTotal = Number(item.line_total ?? item.total ?? (unitPrice * Number(item.quantity || 0)));

                      return (
                        <tr key={item.id || `${item.product_id || "item"}-${index}`}>
                          <td>
                            <div className="admin-order-cell">
                              <strong>{item.product_name || item?.product?.name || "Product"}</strong>
                              <span>{item?.product?.brand?.name || item.brand_name || ""}</span>
                            </div>
                          </td>
                          <td>{item.sku || item?.product?.sku || "-"}</td>
                          <td>{item.quantity || 0}</td>
                          <td>{formatPKR(unitPrice)}</td>
                          <td>{formatPKR(lineTotal)}</td>
                        </tr>
                      );
                    })}
                    {selectedOrderItems.length === 0 && (
                      <tr>
                        <td colSpan={5}>No item details found for this order.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="admin-order-detail-summary">
              <div><span>Subtotal</span><strong>{formatPKR(selectedOrder.subtotal || 0)}</strong></div>
              <div><span>Discount</span><strong>{formatPKR(selectedOrder.discount_total || 0)}</strong></div>
              <div><span>Total</span><strong>{formatPKR(selectedOrder.total_amount || 0)}</strong></div>
            </div>
          </div>
        </div>
      )}

      {confirmDialog.open && (
        <div className="admin-confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="adminConfirmTitle">
          <div className="admin-confirm-modal">
            <h3 id="adminConfirmTitle">{confirmDialog.title}</h3>
            <p>{confirmDialog.message}</p>
            <div className="admin-confirm-actions">
              <button className="btn btn-soft" type="button" onClick={closeConfirmDialog} disabled={confirmBusy}>
                Cancel
              </button>
              <button className="btn btn-main" type="button" onClick={handleConfirmAction} disabled={confirmBusy}>
                {confirmBusy ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
