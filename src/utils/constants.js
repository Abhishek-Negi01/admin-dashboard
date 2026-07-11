// DummyJSON has no built-in role system, so roles are simulated by
// mapping specific known DummyJSON test usernames to a role. Any other
// valid DummyJSON login defaults to "user". This keeps auth real
// (actual DummyJSON /auth/login call, real token) while still letting
// us demo RBAC.
export const API_BASE_URL = "https://dummyjson.com";

export const ROLES = {
  ADMIN: "admin",
  USER: "user",
};

// DummyJSON seeded users: https://dummyjson.com/users
// "emilys" is designated the admin account for this demo.
export const ROLE_OVERRIDES = {
  emilys: ROLES.ADMIN,
};

export const DEFAULT_ROLE = ROLES.USER;

export const STORAGE_KEYS = {
  AUTH: "admin_dashboard_auth",
  THEME: "admin_dashboard_theme",
  HIDDEN_PRODUCTS: "admin_dashboard_hidden_products",
  COLUMN_PREFS: "admin_dashboard_columns",
  SIDEBAR_COLLAPSED: "admin_dashboard_sidebar_collapsed",
};

export const PRODUCTS_PER_PAGE = 12;

export const SORT_FIELDS = [
  { value: "title", label: "Name" },
  { value: "price", label: "Price" },
  { value: "rating", label: "Rating" },
  { value: "stock", label: "Stock" },
];

export const SORT_ORDERS = [
  { value: "asc", label: "Ascending" },
  { value: "desc", label: "Descending" },
];

export const RATING_OPTIONS = [4, 3, 2, 1];

export const STOCK_OPTIONS = [
  { value: "in-stock", label: "In Stock" },
  { value: "low-stock", label: "Low Stock (< 10)" },
  { value: "out-of-stock", label: "Out of Stock" },
];

export const PUBLISHED_OPTIONS = [
  { value: "published", label: "Published" },
  { value: "hidden", label: "Hidden" },
];

export const VIEW_MODES = {
  TABLE: "table",
  CARD: "card",
};

export const DEFAULT_TABLE_COLUMNS = [
  { key: "image", label: "Image", visible: true, locked: true },
  { key: "title", label: "Name", visible: true, locked: true },
  { key: "category", label: "Category", visible: true },
  { key: "brand", label: "Brand", visible: true },
  { key: "price", label: "Price", visible: true },
  { key: "rating", label: "Rating", visible: true },
  { key: "stock", label: "Stock", visible: true },
  { key: "status", label: "Status", visible: true },
];
