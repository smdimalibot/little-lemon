
import { Link } from 'react-router-dom';

function Nav() {
    return (
        <nav>
            <img src="logo.png" alt="Little Lemon Logo"/>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/">About</Link></li>
                <li><Link to="/">Menu</Link></li>
                <li><Link to="/booking">Reservations</Link></li>
            </ul>
        </nav>
    );
}

export default Nav;