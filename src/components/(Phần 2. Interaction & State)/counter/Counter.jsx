// src/components/counter/Counter.jsx
import { useState } from 'react'

export default function Counter({ initialValue = 0 }) {
    const [count, setCount] = useState(initialValue)

    return (
        <div>
            <p data-testid="count">Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Tăng</button>
            <button onClick={() => setCount(count - 1)}>Giảm</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    )
}