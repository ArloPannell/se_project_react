import { checkRes } from "./functions.js";

const baseUrl = "http://localhost:3001";
const baseHeaders = { "Content-Type": "application/json" };

function getItems() {
  return fetch(`${baseUrl}/items`).then(checkRes);
}

function postItem(token, garmetData) {
  const newHeaders = { ...baseHeaders };
  newHeaders.Authorization = `Bearer ${token}`;
  return fetch(`${baseUrl}/items`, {
    method: "POST",
    headers: newHeaders,
    body: JSON.stringify(garmetData),
  }).then(checkRes);
}

function deleteItem(_id) {
  const token = localStorage.getItem("jwt");
  const newHeaders = { ...baseHeaders };
  newHeaders.Authorization = `Bearer ${token}`;
  return fetch(`${baseUrl}/items/${_id}`, {
    method: "DELETE",
    headers: newHeaders,
  }).then(checkRes);
}

function addCardLike(_id, token) {
  return fetch(`${baseUrl}/items/${_id}/likes`, {
    method: "PUT",
    headers: { ...baseHeaders, Authorization: `Bearer ${token}` },
  }).then(checkRes);
}

function removeCardLike(_id, token) {
  return fetch(`${baseUrl}/items/${_id}/likes`, {
    method: "DELETE",
    headers: { ...baseHeaders, Authorization: `Bearer ${token}` },
  }).then(checkRes);
}

export { getItems, postItem, deleteItem, addCardLike, removeCardLike };
