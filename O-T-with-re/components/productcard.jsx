export default function ProductCard({product , cart , setCart}) {
    const addToCart = () =>{
        setCart({...cart, product});
    };
    return(
        <div style={{ border: "1px solid #ccc",padding: 10}}>
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
            <button onClick={addToCart}>Add to Cart</button>
        </div>
    );
 }