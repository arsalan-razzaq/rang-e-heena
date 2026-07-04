import { ApiError, apiRequest, extractCollection } from "./client";
import { DEMO_BRANDS, DEMO_CATEGORIES, DEMO_PRODUCTS } from "../data/demoCatalog";

const ENABLE_DEMO_FALLBACK = String(import.meta.env.VITE_ENABLE_DEMO_FALLBACK || "").toLowerCase() === "true";

function applyFallbackFilters(items = [], params = {}) {
  const search = String(params.search || "").trim().toLowerCase();
  const categoryId = params.category_id ? Number(params.category_id) : null;
  const brandId = params.brand_id ? Number(params.brand_id) : null;
  const minPrice = params.min_price !== undefined && params.min_price !== "" ? Number(params.min_price) : null;
  const maxPrice = params.max_price !== undefined && params.max_price !== "" ? Number(params.max_price) : null;
  const sort = params.sort || "latest";
  const perPage = Math.max(1, Number(params.per_page || 12));
  const page = Math.max(1, Number(params.page || 1));

  let filtered = [...items];

  if (search) {
    filtered = filtered.filter((item) =>
      [item.name, item.sku, item.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }

  if (categoryId) {
    filtered = filtered.filter((item) => Number(item?.category?.id) === categoryId);
  }

  if (brandId) {
    filtered = filtered.filter((item) => Number(item?.brand?.id) === brandId);
  }

  if (minPrice !== null && !Number.isNaN(minPrice)) {
    filtered = filtered.filter((item) => Number(item.final_price ?? item.price ?? 0) >= minPrice);
  }

  if (maxPrice !== null && !Number.isNaN(maxPrice)) {
    filtered = filtered.filter((item) => Number(item.final_price ?? item.price ?? 0) <= maxPrice);
  }

  if (sort === "price_low") {
    filtered.sort((a, b) => Number(a.final_price ?? a.price ?? 0) - Number(b.final_price ?? b.price ?? 0));
  } else if (sort === "price_high") {
    filtered.sort((a, b) => Number(b.final_price ?? b.price ?? 0) - Number(a.final_price ?? a.price ?? 0));
  } else {
    filtered.sort((a, b) => Number(b.id) - Number(a.id));
  }

  const total = filtered.length;
  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(page, lastPage);
  const start = (currentPage - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  return {
    items: pageItems,
    meta: {
      current_page: currentPage,
      last_page: lastPage,
      per_page: perPage,
      total,
    },
  };
}

export async function getPublicProducts(params = {}) {
  try {
    const res = await apiRequest("/products", { params });
    const { items, meta } = extractCollection(res?.data?.products);

    return {
      items,
      meta: res?.data?.meta || meta,
    };
  } catch {
    if (!ENABLE_DEMO_FALLBACK) {
      throw new Error("Catalog API is not reachable.");
    }
  }

  return applyFallbackFilters(DEMO_PRODUCTS, params);
}

export async function getPublicProduct(productId) {
  try {
    const res = await apiRequest(`/products/${productId}`);
    if (res?.data?.product) {
      return res.data.product;
    }
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }

    if (!ENABLE_DEMO_FALLBACK) {
      throw new Error("Product API is not reachable.");
    }
  }

  return DEMO_PRODUCTS.find((item) => Number(item.id) === Number(productId)) || null;
}

export async function getPublicCategories() {
  try {
    const res = await apiRequest("/categories");
    const items = extractCollection(res?.data?.categories).items;
    if ((items || []).length > 0) {
      return items;
    }
  } catch {
    if (!ENABLE_DEMO_FALLBACK) {
      throw new Error("Categories API is not reachable.");
    }
  }

  return DEMO_CATEGORIES;
}

export async function getPublicBrands() {
  try {
    const res = await apiRequest("/brands");
    const items = extractCollection(res?.data?.brands).items;
    if ((items || []).length > 0) {
      return items;
    }
  } catch {
    if (!ENABLE_DEMO_FALLBACK) {
      throw new Error("Brands API is not reachable.");
    }
  }

  return DEMO_BRANDS;
}
