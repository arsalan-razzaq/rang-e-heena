import { apiRequest, extractCollection } from "./client";

export async function getCartApi(token) {
  const res = await apiRequest("/cart", { token });
  return res?.data?.cart || null;
}

export async function addCartItemApi(token, payload) {
  const res = await apiRequest("/cart/items", {
    method: "POST",
    token,
    body: payload,
  });

  return res?.data?.cart || null;
}

export async function updateCartItemApi(token, itemId, payload) {
  const res = await apiRequest(`/cart/items/${itemId}`, {
    method: "PUT",
    token,
    body: payload,
  });

  return res?.data?.cart || null;
}

export async function removeCartItemApi(token, itemId) {
  const res = await apiRequest(`/cart/items/${itemId}`, {
    method: "DELETE",
    token,
  });

  return res?.data?.cart || null;
}

export async function listAddressesApi(token) {
  const res = await apiRequest("/addresses", { token });
  return extractCollection(res?.data?.addresses).items;
}

export async function createAddressApi(token, payload) {
  const res = await apiRequest("/addresses", {
    method: "POST",
    token,
    body: payload,
  });

  return res?.data?.address || null;
}

export async function updateAddressApi(token, addressId, payload) {
  const res = await apiRequest(`/addresses/${addressId}`, {
    method: "PUT",
    token,
    body: payload,
  });

  return res?.data?.address || null;
}

export async function deleteAddressApi(token, addressId) {
  await apiRequest(`/addresses/${addressId}`, {
    method: "DELETE",
    token,
  });
}

export async function checkoutApi(token, payload) {
  const res = await apiRequest("/checkout", {
    method: "POST",
    token,
    body: payload,
  });

  return {
    order: res?.data?.order || null,
    paymentRedirectUrl: res?.data?.payment_redirect_url || null,
  };
}

export async function listOrdersApi(token, params = {}) {
  const res = await apiRequest("/orders", { token, params });
  return {
    items: extractCollection(res?.data?.orders).items,
    meta: res?.data?.meta || null,
  };
}

export async function getOrderApi(token, orderId) {
  const res = await apiRequest(`/orders/${orderId}`, { token });
  return res?.data?.order || null;
}
