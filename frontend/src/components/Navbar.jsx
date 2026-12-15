import { Link, NavLink} from "react-router-dom";

/*
        Navbar: renders top nav bar with MangaTracker name, library link and add series option
 */

export default function Navbar() {
    return (
    <nav className="navbar-mt">
        <Link to="/" className="brand">MANGA<em>TRACKER</em></Link>
        <NavLink to="/" end className="nav-l">Library</NavLink>
        <Link to="/series/new" className="btn btn-crimson ms-auto">Add series</Link>
    </nav>
    );
}