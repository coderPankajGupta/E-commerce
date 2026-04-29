import React from 'react'
import Breadcrum from '../components/Breadcrum'
import Cart from '../components/Cart'

export default function CartPage() {
    return (
        <>
            <Breadcrum title="Cart" />

            <div className="container-fluid my-3">
                <Cart title="Cart" />
            </div>
        </>
    )
}
