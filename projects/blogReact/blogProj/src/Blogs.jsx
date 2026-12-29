import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router';
import BlogBlock from './BlogBlock';

export default function Blogs() {
    const { userId } = useParams();
    const [blogs, setBlogs] = useState([]);
 
    const pageNum = 1;

    useEffect(() => {
        (async () => {
            try {
                const p = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${Number(userId)}`)
                if (!p.ok) {
                    throw new Error(`${p.status}-${p.statusText}`)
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
            <BlogBlock blogs={blogs} num={pageNum} />
            {/* {blogs.map((b => {
                return (
                    <div key={b.id} className="card">
                        <h2>{b.title}</h2><p>{b.body}</p>
                        
                    <button onClick={()=>nav(`${b.id}`)}>view comments</button>
                    </div>
                )
            }))} */}
        </>

    )
}
