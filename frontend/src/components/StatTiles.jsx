/*
       StatTiles: render:

       - collection progress
       - read progress
       - next volume
       - missing list
 */
export default function StatTiles({ stats }) {
    return (
        <>
            <div className="stat-tiles">
                <div className="stat-tile">
                    <small>Collection</small>
                    <b>{stats.collectionPercent}%</b>
                </div>
                <div className="stat-tile">
                    <small>Read</small>
                    <b>{stats.readCount} of {stats.totalVolumes}</b>
                </div>
                <div className="stat-tile">
                    <small>Read next</small>
                    <b>{stats.nextToRead ? `Vol ${stats.nextToRead}` : 'None'}</b>
                </div>
            </div>
            {stats.missingVolumes.length > 0 && (
                <p className="muted mt-3">
                    Missing: {stats.missingVolumes.map((n) => `Vol ${n}`).join(', ')}
                </p>
            )}
        </>
    );
}
