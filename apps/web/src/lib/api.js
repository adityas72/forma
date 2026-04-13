export const apiBaseUrl = import.meta.env.VITE_API_URL ?? "http://localhost:8080/api";
export async function fetchJson(path, fallback) {
    try {
        const response = await fetch(`${apiBaseUrl}${path}`);
        if (!response.ok)
            return fallback;
        return (await response.json());
    }
    catch {
        return fallback;
    }
}
