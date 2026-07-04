import api from "./api";

export const getProfile = async () => {
    const response = await api.get("/customers/profile");
    return response.data;
};

export const updateProfile = async (data) => {
    const response = await api.put("/customers/profile", data);
    return response.data;
};