import { checkRes } from "../utils/functions.js";

export const baseUrl =
  process.env.NODE_ENV === "production"
    ? "https://api.apsoftware.robot-armies.com/"
    : "http://localhost:3001/";

export const register = ({ name, avatar, email, password }) => {
  return fetch(`${baseUrl}signup`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, avatar, email, password }),
  }).then((res) => {
    return checkRes(res);
  });
};

export const authorize = ({ email, password }) => {
  return fetch(`${baseUrl}signin`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  }).then((res) => {
    return checkRes(res);
  });
};

export const validate = (token) => {
  return fetch(`${baseUrl}users/me`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => {
    return checkRes(res);
  });

  // if (response.status === 401) {
  //   // Token is invalid or expired on the server side
  //   handleLogout();
  // }
};
