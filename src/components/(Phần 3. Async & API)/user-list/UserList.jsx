// src/components/user-list/UserList.jsx
import { useState, useEffect } from 'react'

export default function UserList() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => {
                setUsers(data)
                setLoading(false)
            })
            .catch(() => {
                setError('Không thể tải dữ liệu')
                setLoading(false)
            })
    }, [])

    if (loading) return <p>Đang tải...</p>
    if (error) return <p>{error}</p>

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    )
}