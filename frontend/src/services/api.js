const API_BASE_URL = "http://127.0.0.1:8000";

// ----------------------------------
// SINGLE REVIEW SENTIMENT PREDICTION
// ----------------------------------

export async function predictSentiment(review) {
  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        review: review.trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail || "Unable to predict sentiment."
      );
    }

    return data;

  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Backend connection failed. Please start your FastAPI server."
      );
    }

    throw error;
  }
}




// ----------------------------------
// BACKEND HEALTH CHECK
// ----------------------------------

export async function checkBackendHealth() {
  try {
    const response = await fetch(
      `${API_BASE_URL}/health`
    );

    if (!response.ok) {
      throw new Error("Backend health check failed.");
    }

    return await response.json();

  } catch (error) {
    throw new Error(
      "FastAPI server is not responding."
    );
  }
}


// ==========================================
// BULK SENTIMENT PREDICTION
// ==========================================

export const bulkPredictReviews = async (reviews) => {
  try {
    const response = await fetch(`${API_URL}/bulk-predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        reviews: reviews,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();

      throw new Error(
        errorData.detail || "Bulk prediction failed"
      );
    }

    return await response.json();

  } catch (error) {
    console.error("Bulk API Error:", error);
    throw error;
  }
};

// ==========================================
// REVIEW RADAR - API SERVICE
// ==========================================

// Get API URL from Settings
function getApiBaseUrl() {

  const savedUrl = localStorage.getItem(
    "reviewRadarApiUrl"
  );

  const envUrl = import.meta.env.VITE_API_BASE_URL;

  const baseUrl =
    savedUrl || envUrl || "http://127.0.0.1:8000";

  return baseUrl.replace(/\/+$/, "");
}


// ==========================================
// COMMON API REQUEST FUNCTION
// ==========================================

async function apiRequest(endpoint, options = {}, customUrl) {

  const baseUrl = customUrl
    ? customUrl.replace(/\/+$/, "")
    : getApiBaseUrl();

  let response;

  try {

    response = await fetch(`${baseUrl}${endpoint}`, {
      ...options,

      headers: {
        ...(options.body
          ? { "Content-Type": "application/json" }
          : {}),

        ...options.headers,
      },
    });

  } catch (error) {

    if (error instanceof TypeError) {
      throw new Error(
        "Cannot connect to FastAPI. Check your backend URL and server."
      );
    }

    throw error;
  }


  // Read response safely
  const responseText = await response.text();

  let data = {};

  if (responseText) {

    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error(
        `Invalid server response. HTTP ${response.status}`
      );
    }

  }


  // Handle errors
  if (!response.ok) {

    let message = data.detail || data.message;

    if (Array.isArray(message)) {
      message = message
        .map(item => item.msg || "Invalid input")
        .join(", ");
    }

    throw new Error(
      message || `Request failed: ${response.status}`
    );

  }

  return data;

}

export async function getAnalysisHistory() {
  return apiRequest("/history");
}

export async function getDashboardStats(range = "6M") {
  return apiRequest(
    `/dashboard/stats?range=${encodeURIComponent(range)}`
  );
}