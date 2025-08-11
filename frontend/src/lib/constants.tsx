import logo from "@/assets/logo.png";
import noRowsExists from "@/assets/no-rows-exist.png";

export const AUTH_URL = "http://localhost:5001/api/auth/google";
export const BACKEND_URL = "http://localhost:5050/api";
export const APP_NAME = "Society";
export const APP_DESCRIPTION = "Some Random Description.";
export const APP_ADDRESS = "1305, Keela Aprt, Near Gateway of America, Mulund West, Mumbai, Maharashtra 400080";
export const APP_PHONE_NO = "+91 9321012106";
export const APP_EMAIL = "support@some_application.in";
export const APP_LOGO = logo;
export const PLACEHOLDER = "../../public/placeholder.png";

export const NO_ROWS_EXIST = noRowsExists;
export const NAV_SEARCH_KEYBOARD_KEY = "/";
export const COMPANY_TOGGLE_KEYBOARD_KEY = "j";

export const REDIRECT_WHEN_JWT_EXPIRED = "/login";
export const REDIRECT_WHEN_JWT_EXISTS = "/";
export const APP_SIDEBAR_PARENT_LINK = "/";

export const PAYMENT_TYPES = [
    "cheque",
    "online",
    "cash"
];