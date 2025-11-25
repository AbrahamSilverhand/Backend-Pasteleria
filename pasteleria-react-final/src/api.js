const API_URL = "http://localhost:8081";

export async function api(endpoint, method = "GET", data = null, token = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (token) {
    options.headers["Authorization"] = `Bearer ${token}`;
  }

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);

    // Si hay error del backend (401, 403, 404, 500…)
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Error en la solicitud");
    }

    return response.json();
  } catch (err) {
    console.error("API ERROR:", err);
    throw err;
  }
}
