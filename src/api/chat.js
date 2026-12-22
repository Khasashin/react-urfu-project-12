import { request } from "./client.js";

export const fetchChannels = (token) => request("GET", "/channels", { token });

export const fetchMessages = (token) => request("GET", "/messages", { token });
