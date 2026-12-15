import { Link } from 'react-router-dom';

/*
        NotFound:

        Basic 404 fallback

        header and error description
        link to Library
 */

export default function NotFound() {
    return (
        <div>
            <h1>Page not found</h1>
            <p className="muted mt-2">That page does not exist.</p>
            <Link to="/" className="btn btn-crimson mt-3">Back to library</Link>
        </div>
    );
}