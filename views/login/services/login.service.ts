export interface LoginResponse {
  ok?: boolean;
  error?: string;
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<LoginResponse> {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = (await response.json()) as LoginResponse;
  if (!response.ok) {
    return { error: data.error ?? "Connexion impossible." };
  }
  return data;
}
