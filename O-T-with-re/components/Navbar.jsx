export default function Navbar({setPage, cartCount}) {
    return (
        <nav style={{padding: 10, background:"#222", color:"white"}}>
            <button onClick={ () => setPage("home")}>Home</button>
            <button onClick={ () => setPage("Login")}>Login</button>
            <button onClick={ () => setPage("admin")}>Admin</button>
            <button onClick={ () => setPage("cart")}>Cart({cartCount})</button>

            </nav>
    );
}