import { createContext, useState } from "react";


export const CounterContext = createContext()

export const CounterProvider = ({ children }) => {
    const [count, setCount] = useState(0)
    const [cart, setCart] = useState([])

    const increment = () => {
        setCount(count + 1)
    }

    const decrement = () => {
        setCount(count - 1)
    }

    const addToCart = (data) => {
        setCart([...cart, data])
    }

    return (
        <CounterContext.Provider value={{ count, increment, decrement, addToCart ,cart   }}>
            {children}
        </CounterContext.Provider>
    )

}