import {products} from "../data/products";
import ProductCard from "../components/productcard";
import { useState } from "react";

export default function Home ({ cart, setCart }){
    return (
        <div style={{padding: 20}}>
            <h2>Products</h2>
<div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20}}>
{products.map(product => (
    <ProductCard key={product.id} product={product} cart={cart} setCart={setCart} />
))}
</div>

</div>
);
}