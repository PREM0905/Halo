import 'server-only';

export type BackendUser = {
  id: string;
  username?: string;
  email?: string;
  avatar?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function getBackendUserFromRequest(request: Request): Promise<BackendUser | null> {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return null;

  try {
    const response = await fetch(`${API_URL}/users/me`, {
      method: 'GET',
      headers: {
        Authorization: authHeader,
      },
      cache: 'no-store',
    });

    if (!response.ok) return null;

    const json = await response.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}
