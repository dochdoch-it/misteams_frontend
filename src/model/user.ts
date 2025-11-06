export interface User {
  id?: number;
  username: string;
  email?: string;
  fullname?: string;
  password?: string;

  // Token info
  access_token?: string;
  expire_in?: string;
  refresh_token?: string;

  // OAuth / Client info
  client_secret?: string;
  client_id?: string;
  scope?: string;
  application_type?: string;
  device_id?: string;
  grant_type?: string;
  redirect_uri?: string;
}
