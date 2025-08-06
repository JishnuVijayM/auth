import React, { useContext, useState } from 'react'
import { CounterContext } from '../context/CounterContext'

function Counter() {

    const { count, increment, decrement, addToCart, cart } = useContext(CounterContext)

    const handleCart = (product) => {
        addToCart(product)
    }


    const products = [
        {
            id: 1,
            name: "Wireless Headphones",
            price: 2999,
            description: "Bluetooth over-ear headphones with noise cancellation",
            image: "https://via.placeholder.com/150?text=Headphones"
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 4999,
            description: "Water-resistant smartwatch with fitness tracking",
            image: "https://via.placeholder.com/150?text=Smart+Watch"
        },
        {
            id: 3,
            name: "Gaming Mouse",
            price: 1499,
            description: "Ergonomic mouse with customizable RGB lights",
            image: "https://via.placeholder.com/150?text=Gaming+Mouse"
        },
        {
            id: 4,
            name: "Mechanical Keyboard",
            price: 3499,
            description: "RGB mechanical keyboard with blue switches",
            image: "https://via.placeholder.com/150?text=Keyboard"
        },
        {
            id: 5,
            name: "HD Webcam",
            price: 2599,
            description: "1080p webcam with built-in microphone",
            image: "https://via.placeholder.com/150?text=Webcam"
        }
    ];



    return (
        <div>

            <h1>Count : {count}</h1>

            <button onClick={increment} type="button" className='bg-red-300'>Increment</button>
            <button onClick={decrement} type="button" className='bg-green-300'>Decrement</button>

            <button onClick={handleCart} type="button" className='bg-green-300 m-7'>Add to cart</button>


            {cart.map((item) => (
                <>
                    <h1>{item.name} - {item.price}</h1>
                    <button onClick={() => alert(item.price)} type="button" className='bg-green-300 m-7'>Add to cart</button>

                </>
            ))}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                {products.map((product) => (
                    <div key={product.id} style={{ border: "1px solid #ccc", padding: "16px", width: "200px" }}>
                        <img src={product.image} alt={product.name} style={{ width: "100%" }} />
                        <h2 style={{ fontSize: "1.2rem" }}>{product.name}</h2>
                        <p>₹{product.price}</p>
                        <p>{product.description}</p>

                        <button onClick={()=>handleCart(product)} type="button">Add to cart</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Counter