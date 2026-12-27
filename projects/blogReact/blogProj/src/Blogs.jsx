import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router';

export default function Blogs() {
    const { userId } = useParams();
    const [blogs, setBlogs] = useState([]);
    const nav = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                const p = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${Number(userId)}`)
                if (!p.ok) {
                    throw new Error(`${e.status}-${e.statusText}`)
                }
                const res = await p.json();
                setBlogs(res);
                console.log(res)
            } catch (e) {
                console.error(e)
            }


        })()
    }, []

    )
    return (
        <>
            <div>Blogs</div>
            {blogs.map((b => {
                return (
                    <div>
                        <h1>{b.title}</h1><p>{b.body}</p>
                    <button onClick={()=>nav(`${b.id}`)}>view comments</button>
                    </div>
                )
            }))}
        </>

    )
}
