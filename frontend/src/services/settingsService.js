import api from "./api";


export const getProfile = async () => {
  const response = await api.get("/customers/profile");
  return response.data;
};

export const updateProfile = async (data) => {
  const response = await api.put("/customers/profile", data);
  return response.data;
};


export const changePassword = async (data) => {
  const response = await api.put("/customers/password", data);
  return response.data;
};



export const updateMonthlyIncome = async (monthlyIncome) => {
  const response = await api.put("/customers/monthly-income", {
    monthlyIncome,
  });

  return response.data;
};

export const updateMonthlyBudget = async (monthlyBudget) => {
  const response = await api.put("/customers/monthly-budget", {
    monthlyBudget,
  });

  return response.data;
};

export const deleteAccount = async () => {
  const response = await api.delete("/customers");

  return response.data;
};


export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};