// src/config/api.js
export const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;

export const openaiHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${OPENAI_API_KEY}`,
});
