import React from 'react'
import { Link } from 'react-router'
export default function SideBar() {
    return (
        <>
            <Link to="/">Home</Link>
            <Link to="users">Users</Link>
            <a>About</a>
            <a>Contact</a>
        </>
    )
}
