import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router'

export default function BlogBlock({ blogs, num }) {
const [start,setStart]=useState(0);
    const [amnt,setAmnt] = useState(3);
   const nav= useNavigate();
    return (
        <>
            <div>BlogBlock</div>
            {blogs?.slice(start,start+amnt).map((b => {
                return (
                    <div key={b.id} className="card">
                        <h2>{b.title}</h2><p>{b.body}</p>

                        <button onClick={() => nav(`${b.id}`)}>view comments</button>
                    </div>
                )
            }))}
            <div className="pager">
                <button disabled={start===0 } onClick={() => {setStart(start-amnt); }}>prev</button>
                <button disabled={start+amnt>=blogs.length } onClick={()=>setStart(start+amnt)}>next</button>
            </div>
        </>
    )
}
