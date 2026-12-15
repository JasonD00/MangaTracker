import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSeries } from '../api/seriesApi';
import CoverBackground from '../components/CoverBackground';
import SeriesCard from '../components/SeriesCard';

// filters for library view
const FILTERS = ['ALL', 'READING', 'PLANNED', 'COMPLETED', 'DROPPED'];

/*
        SeriesList: render and handle

        - fetch library series, if a cover isnt chosen apply a rand background
        - filter by status
        - loading and error or empty states accounted for
        - series card with inline add series title
 */

export default function SeriesList() {
    const [series, setSeries] = useState([]);
    const [filter, setFilter] = useState('ALL');
    const [bgUrl, setBgUrl] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // fetch series and pick random cover for background
    useEffect(() => {
        getSeries()
            .then((data) => {
                setSeries(data);
                const covers = data.filter((s) => s.coverUrl);
                if (covers.length) {
                    setBgUrl(covers[Math.floor(Math.random() * covers.length)].coverUrl);
                }
            })
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    // displayed series filter on active statsus
    const shown = filter === 'ALL' ? series : series.filter((s) => s.status === filter);

    // incase of pending load or failed API fetch
    if (loading) return <p className="muted">Loading...</p>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <>
            {/* Blurred background cover for library  */}
            <CoverBackground url={bgUrl} />
            {/* headings and status pills */}
            <h1>Your library</h1>
            <div className="pills">
                {FILTERS.map((f) => (
                    <button
                        key={f}
                        className={`pill ${filter === f ? 'on' : ''}`}
                        onClick={() => setFilter(f)}
                    >
                        {f === 'ALL' ? 'All' : f[0] + f.slice(1).toLowerCase()}
                    </button>
                ))}
            </div>
            <div className="series-grid">
                {shown.map((s) => <SeriesCard key={s.id} series={s} />)}
                <Link to="/series/new" className="add-card">+ Add a series</Link>
            </div>
            {series.length === 0 && <p className="muted mt-3">No series yet. Add your first one.</p>}
        </>
    );
}