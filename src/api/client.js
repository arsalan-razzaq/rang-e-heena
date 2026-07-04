const DEFAULT_API_BASE_URL =
  typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://127.0.0.1:8000/api/"
    : "https://app.rangehenna.com/public/api/";

const API_BASE_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_BASE_URL).replace(/\/$/, "");

function buildUrl(path, params) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        return;
      }
      url.searchParams.set(key, String(value));
    });
  }

  return url.toString();
}

export class ApiError extends Error {
  constructor(message, status = 500, errors = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export async function apiRequest(path, options = {}) {
  const { method = "GET", params, body, token, headers = {} } = options;
  const upperMethod = method.toUpperCase();
  const hasBody = body !== undefined && !["GET", "HEAD"].includes(upperMethod);
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const needsJsonBody = hasBody && !isFormData;
  const baseHeaders = {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  if (needsJsonBody) {
    baseHeaders["Content-Type"] = "application/json";
  }

  const response = await fetch(buildUrl(path, params), {
    method: upperMethod,
    headers: {
      ...baseHeaders,
      ...headers,
    },
    body: hasBody ? (needsJsonBody ? JSON.stringify(body) : body) : undefined,
  });

  const contentType = response.headers.get("content-type") || "";
  const isJsonResponse = contentType.includes("application/json");
  let json = null;

  if (isJsonResponse) {
    try {
      json = await response.json();
    } catch {
      json = null;
    }
  }

  if (!response.ok) {
    throw new ApiError(
      json?.message || "Request failed.",
      response.status,
      json?.errors || null
    );
  }

  if (!isJsonResponse) {
    throw new ApiError("Unexpected response from API.", response.status);
  }

  return json;
}

export function extractCollection(payload) {
  if (Array.isArray(payload)) {
    return { items: payload, meta: null };
  }

  if (payload && Array.isArray(payload.data)) {
    return {
      items: payload.data,
      meta: payload.meta || null,
    };
  }

  return { items: [], meta: null };
}

export { API_BASE_URL };
