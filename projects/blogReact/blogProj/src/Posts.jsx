import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

function Posts() {
    const {postId} = useParams()
    const [comments, setComments] = useState([]);

    useEffect(() => {
       (async () => {
            try {
                const p = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
                if (!p.ok) {
                    throw new Error(`${p.status}- ${p.statusText}`)
                }
                const coms = await p.json()
                console.log(postId)
                setComments(coms);
                console.log(coms);
            } catch (e) {
                console.error(e)
        }
        
        } ) ()
    },[])
    return (
        <>
            <h2>Comments</h2>
            {comments.map(c => {
                return( <div key={c.id} className="card">
                    <h2>{c.name}</h2>
                    <p>{ c.body}</p>
            </div>)
               
        })}
</>
      
    )
}

export default Posts