import { jwtVerify } from "jose";
import { SessionUserType } from "./types";
import { REDIRECT_WHEN_JWT_EXPIRED } from "./constants";
import { deleteFromStorage, getFromStorage } from "./utils";

const secretKey: string = import.meta.env.VITE_JWT_SECRET as string;
const key = new TextEncoder().encode(secretKey);

export function logout() {
    deleteFromStorage("session");
    window.location.href = REDIRECT_WHEN_JWT_EXPIRED;
}

export async function decryptSession() {
    try {
        try {
            const session: string = getFromStorage("session") as string;
            if (!session) {
                return null;
            }

            const result: { payload: SessionUserType } = await jwtVerify(session, key, {
                algorithms: ["HS256"],
            });
            return {
                jwt: session,
                user: result.payload
            };
        } catch (error) {
            console.error("Invalid session token", error);
            return null;
        }
    } catch (error) {
        console.log("Error in authentication :: decryptSession() :: ", error);
        return null
    }
}

export async function getSession() {
    return await decryptSession();
}