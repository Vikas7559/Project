import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import secureLocalStorage from "react-secure-storage";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function fallback(name: string): string {
    const nameArr = name.length > 0 ? name.trim().split(" ") : [];
    let fallBackName = "";
    nameArr.forEach((nameEl) => {
        fallBackName += nameEl[0].toUpperCase();
    });
    return fallBackName;
}

function customReplaceAll(str: string, search: string, replacement: string): string {
    if (search === "") return str; // prevent infinite loop
    return str.split(search).join(replacement);
}

export function getLabelFromName(name: string): string {
    const label = customReplaceAll(name, "-", " ");
    const finalLabel = label.replace(/_/g, " ");
    return finalLabel;
}

import { SessionUserType, type MenuItemType } from "./types";
import axios from "axios";
import { BACKEND_URL } from "./constants";

export function nestMenuData(menuData: MenuItemType[]): MenuItemType[] {
    // Create a map to hold the items by their `mm_id`
    const menuMap: Record<number, MenuItemType> = {};

    // Initialize all menu items in the map
    menuData?.forEach((item) => {
        menuMap[item.mm_id] = { ...item, children: [] };
    });

    // Build the nested structure
    const nestedMenu: MenuItemType[] = [];
    menuData?.forEach((item) => {
        if (item.mm_parent_id === null) {
            // If it's a top-level item, add it to the root array
            nestedMenu.push(menuMap[item.mm_id]);
        } else {
            // If it's a child, add it to the parent's children array
            const parent = menuMap[item.mm_parent_id];
            if (parent) {
                parent.children?.push(menuMap[item.mm_id]);
            }
        }
    });

    return nestedMenu;
}

export function handleClick() {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
};

export async function getCRUDInfoForThePage(mm_id: number) {
    const jwt = await getFromStorage("token");
    const response = await axios.get(`${BACKEND_URL}/role-access/${mm_id}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${jwt}`,
        }
    });
    console.log(response.data.data);
    if (response.data.type === "success") {
        return response.data.data[0];
    } else {
        return null;
    }
}

export function getFromStorage(value: string) {
    return secureLocalStorage.getItem(value);
}

export function putIntoStorage(name: string, value: string | object | number | boolean) {
    secureLocalStorage.setItem(name, value);
}

export function deleteFromStorage(name: string) {
    secureLocalStorage.removeItem(name);
}

// export function handleClick() {
//     window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
// };

import Cookies from "js-cookie";

export const getAuthToken = async () => {
    try {
        const session = await Cookies.get('session');

        if (!session) return { token: null, payload: null };

        // Use the JWT decode function from previous answer
        const payload: SessionUserType | null = decodeJWT(session);
        return { token: session, payload };
    } catch (error) {
        console.error('Error getting auth token:', error);
        return { token: null, payload: null };
    }
};

/**
 * Decodes a JWT token and returns its payload
 * @param {string} token - The JWT token to decode
 * @returns {object | null} - The decoded payload or null if token is invalid
 */
export const decodeJWT = (token: string): SessionUserType | null => {
    try {
        // Check if token exists and has the correct structure
        if (!token || typeof token !== 'string' || token.split('.').length !== 3) {
            return null;
        }

        // Extract the payload part (middle part between the dots)
        const base64Url = token.split('.')[1];

        // Replace URL-safe characters and add padding if needed
        const base64 = base64Url
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        // Decode the Base64 string
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );

        // Parse and return the JSON payload
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Error decoding JWT:', error);
        return null;
    }
};

export function formatDate(inputDate: Date) {
    const date = inputDate.getDate();
    const month = inputDate.getMonth() + 1;
    const year = inputDate.getFullYear();

    const newDate = date.toString().padStart(2, '0');
    const newMonth = month.toString().padStart(2, '0');

    return `${year}-${newMonth}-${newDate}`;
}

export function formatDateReverse(inputDate: Date) {
    const date = inputDate.getDate();
    const month = inputDate.getMonth() + 1;
    const year = inputDate.getFullYear();

    const newDate = date.toString().padStart(2, '0');
    const newMonth = month.toString().padStart(2, '0');

    return `${newDate}-${newMonth}-${year}`;
}

export async function logout() {
    await Cookies.remove("session");
    await localStorage.clear();
}

export function calculateTotal(formType: string, rows: { account: string; paymentType?: string; paymentDetail: string; amount: number | string; drCr: string; naration: string; }[]) {
    let rowsTotal: number = 0;
    switch (formType.toUpperCase()) {
        case "BR":
            const total = rows.length > 0 ? rows.reduce((sum, row) => {
                const amount = Number(row.amount);
                return row.drCr === 'CR' ? sum + amount : sum - amount;
            }, 0) : 0;
            rowsTotal = total;

            break;

        case "BP":
            const bptotal = rows.length > 0 ? rows.reduce((sum, row) => {
                const amount = Number(row.amount);
                return row.drCr === 'CR' ? sum - amount : sum + amount;
            }, 0) : 0;
            rowsTotal = bptotal;
            break;

        case "DN":
            const dntotal = rows.length > 0 ? rows.reduce((sum, row) => {
                const amount = Number(row.amount);
                return sum + amount;
            }, 0) : 0;
            rowsTotal = dntotal;
            break;

        case "CN":
            const cntotal = rows.length > 0 ? rows.reduce((sum, row) => {
                const amount = Number(row.amount);
                return sum + amount;
            }, 0) : 0;
            rowsTotal = cntotal;
            break;

        default:
            break;
    }
    return rowsTotal;
}

export function calculateJVTotal(rows: { account: string; paymentType: string; paymentDetail: string; debit: number; credit: number; naration: string; }[]) {
    let drTotal = 0;
    let crTotal = 0;
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        drTotal += Number(row.debit);
        crTotal += Number(row.credit);
    }
    return { drTotal, crTotal };
}
