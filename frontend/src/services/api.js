import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 second timeout
});

export const analyzeAssessment = async (assessmentData) => {
  try {
    const response = await api.post("/api/analyze", assessmentData);
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw new Error(
      error.response?.data?.detail ||
        "Failed to analyze assessment. Please try again."
    );
  }
};

export const getAssessment = async (assessmentId) => {
  try {
    const response = await api.get(`/api/assessments/${assessmentId}`);
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to retrieve assessment.");
  }
};

export const listAssessments = async (skip = 0, limit = 10) => {
  try {
    const response = await api.get("/api/assessments", {
      params: { skip, limit },
    });
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to list assessments.");
  }
};

export const checkHealth = async () => {
  try {
    const response = await api.get("/api/health");
    return response.data;
  } catch (error) {
    console.error("Health Check Error:", error);
    return { status: "error", message: "API is not responding" };
  }
};

export default api;
