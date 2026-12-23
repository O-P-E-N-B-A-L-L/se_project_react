const baseUrl = "http://localhost:3001";
const headers = { "Content-Type": "application/json" };

function request(url, options) {
  return fetch(url, options).then((res) => {
    return checkResponse(res);
  });
}

function checkResponse(res) {
  return res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);
}

export function getItems() {
  return request(`${baseUrl}/items`, { headers });
}

export function addItem({ name, imageUrl, weather }) {
  return request(`${baseUrl}/items`, {
    method: "POST",
    headers: headers,
    body: JSON.stringify({
      name,
      imageUrl,
      weather,
    }),
  });
}

export function deleteItem(itemID) {
  return request(`${baseUrl}/items/${itemID}`, {
    method: "DELETE",
    headers: headers,
  });
}
