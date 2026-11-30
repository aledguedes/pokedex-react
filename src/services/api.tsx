const API_URL = 'https://pokeapi.co/api/v2';

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Erro HTTP: ${response.status}`);
  }

  // Respostas sem conteúdo (ex.: HTTP 204)
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
