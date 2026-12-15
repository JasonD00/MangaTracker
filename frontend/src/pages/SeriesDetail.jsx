import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteSeries, getSeriesById } from '../api/seriesApi';
import { getStats, getVolumes } from '../api/volumeApi';
import CoverBackground from '../components/CoverBackground';
import StatTiles from '../components/StatTiles';
import VolumeGrid from '../components/VolumeGrid';

/*
        Series Detail: handle and render

         - fetch sreies metadata, volumes and collection stats
         - confirmation on deletion
         - load and errors
         - full series header, stat tiles, volume grid and edit or delete actions for user
 */

export default function SeriesDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [series, setSeries] = useState(null);
    const [volumes, setVolumes] = useState([]);
    const [stats, setStats] = useState(null);
    const [error, setError] = useState('');

    // fetch series details, volume records and stats
    const load = useCallback(async () => {
        try {
            const [s, v, st] = await Promise.all([getSeriesById(id), getVolumes(id), getStats(id)]);
            setSeries(s);
            setVolumes(v);
            setStats(st);
        } catch (e) {
            setError(e.message);
        }
    }, [id]);

    // 1st data fetch - data trigger
    useEffect(() => { load(); }, [load]);

    // confirmation on deltete to avoid mistakes for users
    const remove = async () => {
        if (!window.confirm('Delete this series?')) return;
        await deleteSeries(id);
        navigate('/');
    };

    // incase of failed API requests or loading
    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!series || !stats) return <p className="muted">Loading...</p>;

    // apply cover atrt URL to the container if possible
    const coverStyle = series.coverUrl
        ? { backgroundImage: `url(${series.coverUrl})` }
        : undefined;

    // detail cover: blurred background
    // series cover image
    // series title, status badge, and rating
    return (
        <>
            <CoverBackground url={series.coverUrl} />
            <div className="detail">
                <div className="detail-cover"
                     style={coverStyle} />
                <section className="detail-info">
                    <h1>{series.title}</h1>
                    <p className="muted">{
                        series.author || 'Unknown author'}</p>
                    <div className="tags">
                        <span className="tag">{series.status}</span>
                        {series.rating && <span>{series.rating} / 10</span>}
                    </div>
                    {/* Collection and reading progress
                        Volume tracking grid and change on reload
                    */}
                    <StatTiles stats={stats} />

                    <h2 className="mt-4">Volumes</h2>
                    <VolumeGrid
                        seriesId={series.id}
                        total={stats.totalVolumes}
                        volumes={volumes}
                        onChange={load}
                    />

                    <div className="acts">
                        <Link to={`/series/${series.id}/edit`} className="btn btn-outline-light">Edit</Link>
                        <button className="btn btn-outline-danger" onClick={remove}>Delete</button>
                    </div>
                </section>
            </div>
        </>
    );
}