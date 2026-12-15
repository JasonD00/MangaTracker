import { addVolume, deleteVolume, updateVolume } from '../api/volumeApi';

/*
        VolumeGrid: handler and render: Tap to cycle: missing - owned - read - missing

           - volume lookup map by number
           - click state cycling (missing -> owned -> read -> missing)
           - empty total volumes prompt
           - volume tile legend and interactive grid


 */


export default function VolumeGrid({ seriesId, total, volumes, onChange }) {
    // volume records by voluemNumber when rendering tiles
    const byNumber = new Map(volumes.map((v) => [v.volumeNumber, v]));

    // click for cycling through state
    const click = async (n) => {
        const v = byNumber.get(n);
        try {
            if (!v) {
                // not tracked : missing - owned and unread
                await addVolume(seriesId, {
                    volumeNumber: n, owned: true, read: false });
            } else if (!v.read) {
                // owned but unread,
                await updateVolume(seriesId, v.id, {
                    volumeNumber: n, owned: true, read: true });
            } else {
                // delete  by id
                await deleteVolume(seriesId, v.id);
            }
        } catch (e) {
            alert(e.message);
        } finally {
            onChange(); // refresh on success or fail
        }
    };

    // if the total volume count has yet to be added, user input
    if (total === 0) {
        return <p className="muted">Set the total volumes (Edit) to start tracking volumes.</p>;
    }

    // create volumen number from 1 to total
    const numbers = Array.from({ length: total }, (_, i) => i + 1);

    // Grid of volume buttons
    return (
        <>
            <div className="legend">
                <span>Filled: read</span>
                <span>Outlined: owned, unread</span>
                <span>Dashed: missing</span>
            </div>
            <div className="vol-grid">
                {numbers.map((n) => {
                    const v = byNumber.get(n);
                    // m = missing, r = read, o = owned/unread
                    const state = !v || !v.owned ? 'm' : v.read ? 'r' : 'o';
                    return (
                        <button key={n} className={`vol ${state}`} onClick={() => click(n)}>
                            {n}
                        </button>
                    );
                })}
            </div>
            <p className="muted small mt-2">Tap a volume to cycle: missing, owned, read.</p>
        </>
    );
}