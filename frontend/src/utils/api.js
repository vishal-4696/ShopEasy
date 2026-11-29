const API_URL = "https://shopeasy-backend-3kyi.onrender.com";

//Products
export const fetchProducts = async () => {
  const response = await fetch(`${API_URL}/api/products`);
  const data = await response.json();
  return data;
};

//Cart
export const fetchCart = async (token) => {
  const response = await fetch(`${API_URL}/api/cart`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  return data;
};

export const addToCart = async (token, productData) => {
  const response = await fetch(`${API_URL}/api/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(productData),
  });
  const data = await response.json();
  return data;
};

export const updateCartItem = async (token, productId, quantity) => {
  const response = await fetch(`${API_URL}/api/cart/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ quantity }),
  });
  const data = await response.json();
  return data;
};

export const removeFromCart = async (token, productId) => {
  const response = await fetch(`${API_URL}/api/cart/${productId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  return data;
};
