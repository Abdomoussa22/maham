import { post, get } from "../axiosInstance";

// Login method
export function login(
  username: string,
  password: string,
  code: string,
  uuid: string,
  clientId: string
) {
  const data = {
    username,
    password,
    code,
    uuid,
    clientId,
    loginIP: typeof window !== 'undefined' ? window.location.hostname : '',
    tenantId: "",
  };

  return post("/login", data, {
    headers: {
      userName: username,
    },
  });
}

// Get user detailed information
export function getInfo() {
  return get("/getInfo");
}

// Logout method
export function logout() {
  return post("/LogOut");
}

// Get verification code
export function getCodeImg() {
  return get("/captchaImage");
}

// Generate QR code
export function generateQrcode(data?: any) {
  return get("/GenerateQrcode", data);
}

// Register
export function register(data: any) {
  return post("/register", data);
}

// Third-party OAuth callback
export function oauthCallback(data: any, params: any) {
  return post("/auth/callback", data, { params });
}

// Verify scan
export function verifyScan(data: any) {
  return post("/VerifyScan", data);
}

// Send SMS verification code
export function checkMobile(data: any) {
  return post("/checkMobile", data);
}

// Phone login method
export function phoneLogin(data: any) {
  return post("/phoneLogin", data);
}