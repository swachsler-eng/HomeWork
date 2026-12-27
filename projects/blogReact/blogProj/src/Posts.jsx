import React from 'react'
import { useParams } from 'react-router'

function Posts() {
    const postId = useParams()

    return (

        <h2>Posts</h2>

    )
}

export default Posts