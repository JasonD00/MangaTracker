// Load the API URL from the env config
const BASE = import.meta.env.VITE_API_URL;

// Send HTTP req with default json and options
async function request(path, options) {
    const res = await fetch(`${BASE}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    });
    //  check the response status
    if (!res.ok) {
        // parse error JSON, if this dails go to default
        const err = await res.json().catch(() => ({}));
        // throw the error
        throw new Error(err.message || `Request failed (${res.status})`);
    }
    return res.status === 204 ? null : res.json(); // return 204 no content
}

// getSeries function inside - req /api/series
export const getSeries = () => request('/api/series');
// createSeries - POST method - req api/series
export const createSeries = (data) =>
    request('/api/series', { method: 'POST', body: JSON.stringify(data) });
// deleteSeries(id) - DELETE - req: api/series
export const deleteSeries = (id) =>
    request(`/api/series/${id}`, { method: 'DELETE' });