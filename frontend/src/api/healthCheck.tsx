export const healthCheck = async (): Promise<boolean> => {
  const url = import.meta.env.VITE_API_URL;
  if (!url) return false;
  try {
    const res = await fetch(`${url}/api/health_check`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    return res.ok;
  } catch {
    return false;
  }
};