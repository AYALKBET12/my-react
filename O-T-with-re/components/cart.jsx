export default function Cart ({ cart}){
    return (
        <div style={{padding: 20}}>
            <h2>Shopping Cart</h2>
            {cart.map((item, i) => (
                <p key={i}>{item.name} - {item.price} ETB</p>

            ))}
            <h3>Total:{total} ETB</h3>
        </div>
    );
}