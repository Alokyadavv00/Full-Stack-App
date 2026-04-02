/**
 * API Service
 *
 * Centralized Axios instance and API call methods
 * for communicating with the backend.
 */

import axios from "axios";

const API_BASE_URL = import.meta.env.PROD 
  ? "https://full-stack-app-k2ay.onrender.com/api" 
  : "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

/**
 * Submits content data to the backend.
 *
 * @param {Object} contentData - The content form data
 * @param {string} contentData.heading
 * @param {string} contentData.paragraph
 * @param {string} contentData.backgroundImage
 * @param {string} contentData.textColor
 * @returns {Promise<Object>} API response data
 */
export const submitContent = async (contentData) => {
  try {
    const response = await apiClient.post("/content", contentData);
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with an error status
      throw error.response.data;
    }
    // Network error or timeout
    throw {
      success: false,
      message: "Unable to connect to the server. Please try again.",
      errors: [error.message],
    };
  }
};

export default apiClient;
