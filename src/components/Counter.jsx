import React, { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0)
    const [isVissible, setIsVissible] = useState(false)

    function increment() {

        if (count === 5) {
            setIsVissible(true)
            return
        } {
            setCount(count + 1)
            setIsVissible(false)
        }

    }

    function decrement() {
        if (count > 0) {
            setCount(count - 1)
             setIsVissible(false)
        }
    }

    return (
        <div>

            <h1>Count : {count}</h1>



            <button onClick={increment} type="button">Increment</button>
            <button onClick={decrement} type="button">Decrement</button>

            {count === 0 && (<h1>Limit</h1>)}

            {isVissible && (
                <h1>Reached</h1>
            )}


        </div>
    )
}

export default Counter