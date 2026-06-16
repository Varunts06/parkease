// Utility to attach auth headers automatically to API calls
export function useCustomFetch() {
  const token = localStorage.getItem("parkease_token");
  return token;
}
