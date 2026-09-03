export async function api(path, options = {}) {
  try {
    const response = await fetch(`/api${path}`, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await response.json().catch(() => ({}))
      : {};

    if (!response.ok) {
      throw new Error(data.message || `Request failed (${response.status}).`);
    }

    return data;
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Server connection failed. Please make sure Greenly backend and MongoDB are running.');
    }
    throw error;
  }
}
