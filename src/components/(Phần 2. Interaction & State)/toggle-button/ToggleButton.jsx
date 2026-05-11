// ToggleButton.jsx
import { useState } from 'react'

export default function ToggleButton() {
    const [on, setOn] = useState(false)
    return (
        <button onClick={() => setOn(!on)}>
            {on ? 'ON' : 'OFF'}
        </button>
    )
}