const apiUrl = process.env.EXPO_PUBLIC_API_URL;
const clientApiKey = process.env.EXPO_PUBLIC_X_API_KEY;

if (!apiUrl) {
  throw new Error("Missing EXPO_PUBLIC_API_URL environment variable.");
}

if (!clientApiKey) {
  throw new Error("Missing EXPO_PUBLIC_X_API_KEY environment variable.");
}

export const API_URL = apiUrl;
export const CLIENT_API_KEY = clientApiKey;
