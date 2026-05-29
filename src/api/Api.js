export const apiCall = async (payload) => {
  const auth = import.meta.env.VITE_STAGE_AUTH_URL;
  const gds = import.meta.env.VITE_STAGE_BASE_URL;
  const search = import.meta.env.VITE_STAGE_SEARCH_URL;

  try {
    const baseURl = auth?auth:gds?gds:search?search:""
    payload.host === "AUTH" ? auth :
    payload.host === "SEARCH" ? search : gds;
    const apiUrl = `${baseURl}${payload.url}`;
    const options = {
      method: payload.method,
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        platform: "OPAP",
        "user-type": "opsapp",
        ...(payload.Authorization && { Authorization: payload.Authorization }),
      },
    };
    if ((payload.method === "PATCH" || payload.method === "PUT" || payload.method === 'POST') && payload.body) {
      options.body = JSON.stringify(payload.body);
    }
    const response = await fetch(apiUrl, options);
  
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in API call:", error);
    throw new Error(error || "Network error occurred.");
  }
};
