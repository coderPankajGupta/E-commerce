import React, { useEffect } from 'react'
import Breadcrum from '../components/Breadcrum'
import { useNavigate } from 'react-router-dom'

export default function ErrorPage() {

    let navigate = useNavigate()

    useEffect(() => {
        setTimeout(() => {
            if (localStorage.getItem("login")) {
                if (localStorage.getItem("role") !== "Buyer" && window.location.pathname==="/admin") {
                    navigate(0)
                } else if (localStorage.getItem("role") === "Buyer" && window.location.pathname==="/profile")
                    navigate(0)
            }
        }, 500)
    }, [window.location.href])

    return (
        <>
            <Breadcrum title="404 Page not found" />
            <div style={{ width: "100%", height: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <h1 className='text-dark text-center'>404 Page Not Found</h1>
            </div>
        </>
    )
}
