export interface HealthResponse {
  status: "ok" | "degraded";
  database: "ok" | "unavailable";
}

const BACKEND_API_URL =
  process.env.BACKEND_API_URL ?? "http://localhost:8000";

export async function getApiHealth(): Promise<HealthResponse | null> {
  try {
    const response = await fetch(`${BACKEND_API_URL}/api/v1/health`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as HealthResponse;
  } catch {
    return null;
  }
}
