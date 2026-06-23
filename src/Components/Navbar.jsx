import {Link} from "react-router-dom";

function Navbar() {
    return (

        <nav className="navbar">
            <h2>Registration system</h2>
            <div>
                <Link to = "/"> Registration </Link>  
                <Link to = "/login">Login</Link>
            </div>

        </nav>
    );
}
export default Navbar;