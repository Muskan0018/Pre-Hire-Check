export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export async function analyzeProfile(linkedInUrl: string, githubUrl: string, company: string) {
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ linkedInUrl, githubUrl, company }),
  });

  if (!response.ok) {
    throw new Error(`Backend error: ${response.status}`);
  }

  return response.json();
}
