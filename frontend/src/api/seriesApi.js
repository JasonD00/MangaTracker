// Load the API URL from the env config
const BASE = import.meta.env.VITE_API_URL;

// Send HTTP req with default json and options
export async function request(path, options) {
    const res = await fetch(`${BASE}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    });
    //  check the response status - changed slightly for neater json req reading
    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const error = new Error(body.message || `Request failed (${res.status})`);
        error.errors = body.errors;
        throw error;
    }
    return res.status === 204 ? null : res.json(); // return 204 no content
}

// getSeries function inside - req /api/series
export const getSeries = () => request('/api/series');
// getSeriesById(id) - GET - req /api/series/{id}
export const getSeriesById = (id) => request(`/api/series/${id}`);
// createSeries - POST method - req api/series
export const createSeries = (data) =>
    request('/api/series', {
        method: 'POST', body: JSON.stringify(data) });
// deleteSeries(id) - DELETE - req: api/series
export const deleteSeries = (id) =>
    request(`/api/series/${id}`, {
        method: 'DELETE' });

export const updateSeries = (id, data) =>
    request(`/api/series/${id}`, {
        method: 'PUT', body: JSON.stringify(data)});
