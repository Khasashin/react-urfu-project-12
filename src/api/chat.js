import { request } from "./client.js";

export const fetchChannels = (token) => request("GET", "/channels", { token });

export const fetchMessages = (token) => request("GET", "/messages", { token });

export const sendMessage = (token, message) =>
  request("POST", "/messages", { token, body: message });
