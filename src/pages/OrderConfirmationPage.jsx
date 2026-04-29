import React from 'react'
import Breadcrum from '../components/Breadcrum'
import { Link } from 'react-router-dom'

export default function OrderConfirmationPage() {
    return (
        <>
            <Breadcrum title="Order Placed" />
            <div className="container my-3 text-center">
                <div className="card p-5">
                    <h1>Thank You</h1>
                    <h3>Your Order Has Been Placed</h3>
                    <h5>You Can Track Your Order In Profile Page</h5>
                    <div className="btn-group w-50 m-auto">
                        <Link to='/shop' className='btn btn-primary'>Shop More</Link>
                        <Link to='/profile' className='btn btn-secondary'>Profile</Link>
                    </div>
                </div>
            </div>
        </>
    )
}
