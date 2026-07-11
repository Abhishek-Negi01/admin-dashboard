import axiosClient from "@/api/axiosClient.js";
import { ROLE_OVERRIDES, DEFAULT_ROLE } from "@/utils/constants.js";

// DummyJSON has real auth (https://dummyjson.com/docs/auth) but no role
// field, so we call the real endpoint for a real token + user object,
// then attach a role locally based on username. This keeps login/
// password validation genuine while still giving us two RBAC tiers.
export async function login(username, password) {
  const { data } = await axiosClient.post("/auth/login", {
    username,
    password,
    expiresInMins: 60,
  });

  const role = ROLE_OVERRIDES[data.username] ?? DEFAULT_ROLE;

  return {
    id: data.id,
    username: data.username,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    image: data.image,
    token: data.accessToken ?? data.token,
    role,
  };
}

export async function getCurrentUser(token) {
  const { data } = await axiosClient.get("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  const role = ROLE_OVERRIDES[data.username] ?? DEFAULT_ROLE;
  return { ...data, role };
}
