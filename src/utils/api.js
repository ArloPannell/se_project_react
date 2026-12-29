import { checkRes } from "./functions.js";

const baseUrl =
  process.env.NODE_ENV === "production"
    ? "https://api.apsoftware.robot-armies.com/"
    : "http://localhost:3001/";
const baseHeaders = { "Content-Type": "application/json" };

function getItems() {
  return fetch(`${baseUrl}items`).then(checkRes);
}

function postItem(token, garmetData) {
  const newHeaders = { ...baseHeaders };
  newHeaders.Authorization = `Bearer ${token}`;
  return fetch(`${baseUrl}items`, {
    method: "POST",
    headers: newHeaders,
    body: JSON.stringify(garmetData),
  }).then(checkRes);
}

function deleteItem(_id) {
  const token = localStorage.getItem("jwt");
  const newHeaders = { ...baseHeaders };
  newHeaders.Authorization = `Bearer ${token}`;
  return fetch(`${baseUrl}items/${_id}`, {
    method: "DELETE",
    headers: newHeaders,
  }).then(checkRes);
}

function addCardLike(_id, token) {
  return fetch(`${baseUrl}items/${_id}/likes`, {
    method: "PUT",
    headers: { ...baseHeaders, Authorization: `Bearer ${token}` },
  }).then(checkRes);
}

function removeCardLike(_id, token) {
  return fetch(`${baseUrl}items/${_id}/likes`, {
    method: "DELETE",
    headers: { ...baseHeaders, Authorization: `Bearer ${token}` },
  }).then(checkRes);
}

function updateUserProfile({ name, avatar }, token) {
  return fetch(`${baseUrl}users/me`, {
    method: "PATCH",
    headers: { ...baseHeaders, Authorization: `Bearer ${token}` },
    body: JSON.stringify({ name, avatar }),
  }).then(checkRes);
}

export {
  getItems,
  postItem,
  deleteItem,
  addCardLike,
  removeCardLike,
  updateUserProfile,
};
