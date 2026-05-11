import React from 'react'
import Badge from './components/(Render & Props (Cơ bản nhất))/badge/Badge'

const App = () => {
    return (
        <div>
            <Badge type="success" label="Success" />
            <Badge type="error" label="Error" />
        </div>
    )
}

export default App