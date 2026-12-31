import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { useNavigate } from 'react-router';
import useFetch from './useFetch';

function Users() {
    // const [users, setUsers] = useState([]);
    const navigate = useNavigate();
    const { data: users } = useFetch('https://jsonplaceholder.typicode.com/users')
    // useEffect(() => {
    //     (async () => {
    //         try {
    //             const p = await fetch('https://jsonplaceholder.typicode.com/users');
    //             if (!p.ok) {
    //                 throw new Error(`${p.status}-${p.statusText}`)
    //             }
    //             const response = await p.json();
    //             console.log(response);
    //             setUsers(response)
    //         } catch (e) {
    //             console.log(e)
    //         }

    //     })()
    // }, [])
    return (
        <>

            {users?.map((u) => {
                return (<div key={u.id} className="card">
                    <h2>{u.name}</h2>
                    <button onClick={() => navigate(`${u.id}`)}>View Posts</button>
                </div>)
            })}
        </>

    )
}
//  const newBlog = document.createElement("div");
//         newBlog.classList.add("blogContent");
//         newBlog.dataset.id = i;
//         newBlog.innerHTML =
//             `
//            <h2>${data[i].name}</h2>
//            <p>Company: ${data[i].company.name}</p>
//            <p>${data[i].company.bs}</p>
//            ` ;
//         newBlog.addEventListener('click', handleUserClick)
//         blog.append(newBlog);
export default Users