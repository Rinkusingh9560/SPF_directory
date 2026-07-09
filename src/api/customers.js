import api from "./api";

// Fetch all customers (supports filtering and search handled on the backend)
export const getCustomers = () => {
  return api.get("/customers");
};

// Fetch details for a specific customer by ID
export const getCustomerById = (id) => {
  return api.get(`/customers/${id}`);
};

// Add a new customer record
export const addCustomer = (customerData) => {
  return api.post("/customers", customerData);
};

// Update an existing customer's details by ID
export const updateCustomer = (id, customerData) => {
  return api.put(`/customers/${id}`, customerData);
};

// Delete a customer record by ID
export const deleteCustomer = (id) => {
  return api.delete(`/customers/${id}`);
};