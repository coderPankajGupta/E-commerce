import React from 'react'
import Breadcrum from '../components/Breadcrum'
import Profile from '../components/Profile'
import Cart from '../components/Cart'

export default function CheckoutPage() {
    return (
        <>
            <Breadcrum title="Checkout - Place Your Order" />

            <div className="container my-3">
                <div className="row">
                    <div className="col-md-6">
                        <Profile title="Billing Address" />
                    </div>
                    <div className="col-md-6">
                        <Cart title="Products in Cart" />
                    </div>
                </div>
            </div>
        </>
    )
}
