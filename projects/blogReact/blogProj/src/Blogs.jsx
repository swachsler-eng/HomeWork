import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router';

export default function Blogs() {
    const { userId } = useParams();
    const [blogs, setBlogs] = useState();

    useEffect(() => {
        async () => {
            try {
                const p = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${Number(userId)}`)
                if (!p.ok) {
                    throw new Error(`${e.status}-${e.statusText}`)
                }
                const res = await p.json();
                blogs = res;
                console.log(blogs)
            } catch (e) {
                console.error(e)
            }


        }
    }

    )
    return (
        <>
            <div>Blogs</div>
            {blogs.map((b => {
                <div></div>
            }))}
        </>

    )
}
