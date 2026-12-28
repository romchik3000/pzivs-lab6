import type { IFormAuth, LoginResult } from "../../interfaces/forms";
import type { IUserInfo } from "../../interfaces/users";

export const login = async (payload: IFormAuth): Promise<LoginResult> => {
  const url = import.meta.env.VITE_API_URL;
  if (!url) {
    return { status: 0, error: "VITE_API_URL не задано в .env" };
  }
  try {
    const res = await fetch(`${url}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await res.json().catch(() => null)) as { data?: IUserInfo; error?: string } | null;
    if (res.ok && body?.data) {
      return { status: res.status, data: body.data };
    }
    return { status: res.status, error: body?.error || "Incorrect password/login" };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Something went wrong!";
    return { status: 0, error: message };
  }
};