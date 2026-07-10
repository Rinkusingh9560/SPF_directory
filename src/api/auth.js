import api from "./api";

// Logs user in
export const loginUser = (data) => {
  return api.post("/auth/login", data);
};

// Logs user out
export const logoutUser = () => {
  // No need to manually pass headers here! 
  // Your api.js interceptor automatically catches and attaches the token.
  return api.post("/auth/logout", {});
};