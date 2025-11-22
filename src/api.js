export const BASE_URL = "https://hmrs-y0ca.onrender.com";

export const api = async (endpoint, method = "GET", body = null, token = null) => {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (body) options.body = JSON.stringify(body);
  if (token) options.headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${BASE_URL}${endpoint}`, options);
  return response.json();
};
