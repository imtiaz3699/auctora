import Cookies from "js-cookie";
import { getRefreshedToken } from "../auth/authSlice";

const API_URL = process.env.NEXT_PUBLIC_API_URI;





export async function apiFetch(
  endpoint: string,
  options: RequestInit = {},
  retry = true,
): Promise<Response> {
  const accessToken = Cookies.get("accessToken");
  
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(accessToken && {
        Authorization: `Bearer ${accessToken}`,
      }),
    },
  });
  console.log(response?.status,'fasdlfjhasldkfjhasldkjfsa')

  if (response.status === 401 && retry) {
    console.log('refreshTokenRequest',10)
    const newAccessToken = await getRefreshedToken();
      console.log(newAccessToken,'fasdlhfjshadlkfjshdanew')
    if (!newAccessToken) {
      throw new Error("Session expired. Please login again.");
    }

    return apiFetch(endpoint, options, false);
  }
  return response;
}
export async function apiFetchDashboard(
  endpoint: string,
  options: RequestInit = {},
  retry = true,
): Promise<Response> {
  const accessToken = Cookies.get("dashboardAccessToken");
  
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      ...(accessToken && {
        Authorization: `Bearer ${accessToken}`,
      }),
    },
  });


  // if (response.status === 401 && retry) {
  //   const newAccessToken = await getRefreshedToken();
  //   // if (!newAccessToken) {
  //   //   throw new Error("Session expired. Please login again.");
  //   // }

  // // return apiFetch(endpoint, options, false);
  // }
  return response;
}
