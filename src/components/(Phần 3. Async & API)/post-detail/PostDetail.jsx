// PostDetail.jsx
import { useState, useEffect } from 'react'

export default function PostDetail({ id }) {
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then(res => res.json())
            .then(data => { setPost(data); setLoading(false) })
            .catch(() => { setError('Lỗi tải bài viết'); setLoading(false) })
    }, [id])

    if (loading) return <p>Đang tải...</p>
    if (error) return <p>{error}</p>
    if (!post) return null

    return (
        <div>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </div>
    )
}