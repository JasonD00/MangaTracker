import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStats } from '../api/volumeApi';

/*
        SeriesCard: render library series with:
        - cover art
        - status
        - metadata
        - collection progress bar
 */

export default function SeriesCard({ series }) {
    const [stats, setStats] = useState(null);

    // fetch the collection stats for series
    useEffect(() => {
        getStats(series.id).then(setStats).catch(() => {});
    }, [series.id]);

    // apply a cover image background if it exists
    const coverStyle = series.coverUrl
        ? { backgroundImage: `url(${series.coverUrl})` }
        : undefined;

    // series cards link with cover, meta data and progress bar RENDER
    return (
        <Link to={`/series/${series.id}`} className="series-card">
            <div className="cover" style={coverStyle}>
                <span className="badge-status">{series.status}</span>
            </div>
            <div className="meta">
                <b>{series.title}</b>
                <span>{series.author || 'Unknown author'}</span>
                {stats && stats.totalVolumes > 0 && (
                    <>
                        <span>{stats.ownedCount} of {stats.totalVolumes} volumes owned</span>
                        <div className="bar"><i style={{ width: `${stats.collectionPercent}%` }} /></div>
                    </>
                )}
            </div>
        </Link>
    );
}