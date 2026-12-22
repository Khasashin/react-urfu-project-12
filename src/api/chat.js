import { request } from "./client.js";

export const fetchChannels = (token) => request("GET", "/channels", { token });

export const fetchMessages = (token) => request("GET", "/messages", { token });

export const sendMessage = (token, message) =>
  request("POST", "/messages", { token, body: message });

export const addChannel = (token, name) => request("POST", "/channels", { token, body: { name } });

export const renameChannel = (token, { id, name }) =>
  request("PATCH", `/channels/${id}`, { token, body: { name } });

export const removeChannel = (token, id) => request("DELETE", `/channels/${id}`, { token });
