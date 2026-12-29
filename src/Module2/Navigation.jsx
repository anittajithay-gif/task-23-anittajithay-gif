import React from 'react'
import { Link } from 'react-router-dom'

function Navigation() {
    return (
        <div style={{display:"flex",gap:"30px",padding:"20px",backgroundColor:"gray"}}>
            <Link to="/">Home</Link> 

            <Link to="/about">About</Link> 

            <Link to="/contact">Contact</Link>
        </div>
    )
}

export default Navigation