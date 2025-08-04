// src/api/company.js or any relevant file
import axios from "axios";

export const updateCompanyProfile = async (updatedData, token) => {
  try {
    const response = await axios.patch(
      "http://localhost:4000/api/v1/companies/update",
      updatedData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};
