import axios from "axios";
import { loginUrl } from "../constant/constant";

export const login = async (username: string, password: string) => {
  try {
    const data = {
      username,
      password,
      client_id: "string",
      client_secret: "string",
      scope: "string",
      application_type: "string",
      device_id: "string",
      grant_type: "password",
      redirect_uri: "string",
      refresh_token: "string",
    };

    const response = await axios.post(loginUrl, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      // Save token if exists
      if (response.data?.data?.access_token) {
        localStorage.setItem("token", response.data.data.access_token);
      }
      return response.data;
    }

    return null;
  } catch (error) {
    // Do not log errors in console
    return null;
  }
};
