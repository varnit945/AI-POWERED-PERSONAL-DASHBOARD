const getBackendUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  if (
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
  ) {
    return "https://ai-powered-personal-dashboard.vercel.app";
  }
  return "http://127.0.0.1:8000";
};

const API_BASE_URL = getBackendUrl();

export default API_BASE_URL;
export { API_BASE_URL };

