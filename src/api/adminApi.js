import { apiRequest, extractCollection } from "./client";

export async function getAdminDashboard(token) {
  const res = await apiRequest("/admin/dashboard", { token });
  return res?.data || {};
}

export async function getAdminProducts(token, params = {}) {
  const res = await apiRequest("/admin/products", { token, params });
  return {
    items: extractCollection(res?.data?.products).items,
    meta: res?.data?.meta || null,
  };
}

export async function createAdminProduct(token, payload) {
  const res = await apiRequest("/admin/products", {
    method: "POST",
    token,
    body: payload,
  });

  return res?.data?.product;
}

export async function updateAdminProduct(token, productId, payload) {
  const res = await apiRequest(`/admin/products/${productId}`, {
    method: "PUT",
    token,
    body: payload,
  });

  return res?.data?.product;
}

export async function deleteAdminProduct(token, productId) {
  await apiRequest(`/admin/products/${productId}`, {
    method: "DELETE",
    token,
  });
}

export async function getAdminOrders(token, params = {}) {
  const res = await apiRequest("/admin/orders", { token, params });
  return {
    items: extractCollection(res?.data?.orders).items,
    meta: res?.data?.meta || null,
  };
}

export async function getAdminOrder(token, orderId) {
  const res = await apiRequest(`/admin/orders/${orderId}`, { token });
  return res?.data?.order || null;
}

export async function updateAdminOrderStatus(token, orderId, payload) {
  const res = await apiRequest(`/admin/orders/${orderId}/status`, {
    method: "PUT",
    token,
    body: payload,
  });

  return res?.data?.order;
}

export async function getAdminCategories(token) {
  const res = await apiRequest("/admin/categories", { token });
  return extractCollection(res?.data?.categories).items;
}

export async function createAdminCategory(token, payload) {
  const res = await apiRequest("/admin/categories", {
    method: "POST",
    token,
    body: payload,
  });

  return res?.data?.category;
}

export async function deleteAdminCategory(token, categoryId) {
  await apiRequest(`/admin/categories/${categoryId}`, {
    method: "DELETE",
    token,
  });
}

export async function getAdminBrands(token) {
  const res = await apiRequest("/admin/brands", { token });
  return extractCollection(res?.data?.brands).items;
}

export async function createAdminBrand(token, payload) {
  const res = await apiRequest("/admin/brands", {
    method: "POST",
    token,
    body: payload,
  });

  return res?.data?.brand;
}

export async function deleteAdminBrand(token, brandId) {
  await apiRequest(`/admin/brands/${brandId}`, {
    method: "DELETE",
    token,
  });
}

export async function uploadAdminProductImages(token, files = []) {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("images[]", file);
  });

  const res = await apiRequest("/admin/uploads/product-images", {
    method: "POST",
    token,
    body: formData,
  });

  return res?.data?.images || [];
}
