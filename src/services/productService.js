import axiosClient from "@/api/axiosClient";

// DummyJSON supports limit/skip pagination and a dedicated /search
// endpoint. We keep sorting/category filtering server-side where the
// API supports it, and do rating/stock/price-range/published filtering
// client-side since DummyJSON doesn't expose those as query params.
export async function fetchProducts({
  search = "",
  category = "",
  sortBy = "",
  order = "asc",
  limit = 0,
  skip = 0,
} = {}) {
  let url = "/products";
  const params = {};

  if (search) {
    url = "/products/search";
    params.q = search;
  } else if (category) {
    url = `/products/category/${category}`;
  }

  params.limit = limit;
  params.skip = skip;
  if (sortBy) {
    params.sortBy = sortBy;
    params.order = order;
  }

  const { data } = await axiosClient.get(url, { params });
  return data; // { products, total, skip, limit }
}

export async function fetchAllProductsUnpaged() {
  // Used by the Analytics page, which needs the full dataset to compute
  // aggregate stats rather than a single paginated slice.
  const { data } = await axiosClient.get("/products", {
    params: { limit: 0 },
  });
  return data.products;
}

export async function fetchProductById(id) {
  const { data } = await axiosClient.get(`/products/${id}`);
  return data;
}

export async function fetchCategories() {
  const { data } = await axiosClient.get("/products/categories");
  // DummyJSON returns [{ slug, name, url }, ...]
  return data;
}
