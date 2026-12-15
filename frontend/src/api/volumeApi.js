import { request } from './seriesApi.js'

/*
        Volume and Stats endpoint

        API:

        getVolumes()     - GET /api/series{seriesId}/volumes
        addVolumes()     - POST /api/series/{seriesId}/volumes
        updateVolume()   - PUT /api/series{seriesId}/volumes/{volumeId}
        deleteVolume()   - DELETE /api/series{seriesId}/volumes/{volumeId}
        getStats()       - GET /api/series/{seriesId}/stats
 */

// get all volumes for a series
export const getVolumes = (seriesId) => request(`/api/series/${seriesId}/volumes`);
// create new volume record in series
export const addVolume = (seriesId, data) => request(`/api/series/${seriesId}/volumes`, {
    method: 'POST', body: JSON.stringify(data)
    });
// update a volumes status
export const updateVolume = (seriesId, volumeId, data) =>
    request(`/api/series/${seriesId}/volumes/${volumeId}`, {
        method: 'PUT', body: JSON.stringify(data)
    });
// remove a volume record from a sereis
export const deleteVolume = (seriesId, volumeId) =>
    request(`/api/series/${seriesId}/volumes/${volumeId}`, {
        method: 'DELETE'
    });
// Fetch the collection adn reading progress for a series
export const getStats = (seriesId) => request(`/api/series/${seriesId}/stats`);

