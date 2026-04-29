import React, { useEffect, useState } from 'react'
import Breadcrum from '../components/Breadcrum'
import Profile from '../components/Profile'
import { useDispatch, useSelector } from 'react-redux'
import { deleteWishlist, getWishlist } from '../Redux/ActionCreators/WishlistActionCreator'
import { Link } from 'react-router-dom'
import { getCheckout } from '../Redux/ActionCreators/CheckoutActionCreator'
import Cart from '../components/Cart'

export default function ProfilePage() {

    const [wishlist, setWishlist] = useState([])
    const [orders, setOrders] = useState([])

    const WishlistStateData = useSelector(state => state.WishlistStateData)
    const CheckoutStateData = useSelector(state => state.CheckoutStateData)
    const dispatch = useDispatch()

    function getWishlistAPIData() {
        dispatch(getWishlist())
        if (WishlistStateData.length)
            setWishlist(WishlistStateData.filter((x) => x.user === localStorage.getItem("userid")))
        else
            setWishlist([])
    }

    useEffect(() => {
        getWishlistAPIData()
    }, [WishlistStateData.length])

    useEffect(() => {
        dispatch(getCheckout())
        if (CheckoutStateData.length) {
            setOrders(CheckoutStateData.filter(x => x.user === localStorage.getItem('userid')))
        }
    }, [CheckoutStateData.length])

    function deleteItem(id) {
        if (window.confirm("Do you want to delete?")) {
            dispatch(deleteWishlist({ id: id }))
            getWishlistAPIData();
        }
    }

    return (
        <>
            <Breadcrum title="Profile" />
            <div className="container my-3">
                <Profile title="Buyer" />

                <h5 className='p-2 w-100 bg-primary text-center text-light mt-4'>Wishlist Section</h5>
                {
                    wishlist.length ?
                        <>
                            <div className="table-responsive">
                                <table className='table table-bordered table-striped table-hover text-center'>
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th>Name</th>
                                            <th>Brand</th>
                                            <th>Color</th>
                                            <th>Size</th>
                                            <th>Stock</th>
                                            <th>Price</th>
                                            <th></th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            wishlist.map((item) => {
                                                return <tr key={item.id}>
                                                    <td>
                                                        <Link to={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic}`} target='_blank'>
                                                            <img src={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic}`} width={80} height={50} alt="" />
                                                        </Link>
                                                    </td>
                                                    <td>{item.name}</td>
                                                    <td>{item.brand}</td>
                                                    <td>{item.color}</td>
                                                    <td>{item.size}</td>
                                                    <td>{item.stockQuantity ? `${item.stockQuantity} Left In Stock` : "Out Of Stock"}</td>
                                                    <td>&#8377;{item.price}</td>
                                                    <td><Link to={`/product/${item.product}`} className='btn btn-primary'><i className='fa fa-shopping-cart'></i></Link></td>
                                                    <td><button className='btn btn-danger' onClick={() => deleteItem(item.id)}><i className='fa fa-trash'></i></button></td>
                                                </tr>
                                            })}
                                    </tbody>
                                </table>
                            </div>
                        </> :
                        <div className='text-center mt-2'>
                            <h3>No Item in Wishlist</h3>
                            <Link to='/shop' className="btn btn-primary py-2">Shop Now</Link>
                        </div>
                } 


                <h5 className='p-2 w-100 bg-primary text-center text-light mt-4'>Order History Section</h5>
                {
                    orders.length ?
                        <>
                            {
                                orders.map((item) => {
                                    return <div className="row border-bottom border-3 border-secondary mb-2" key={item.id}>
                                        <div className="col-md-4">
                                            <div className="table-responsive">
                                                <table className='table table-bordered table-striped table-hover'>
                                                    <tbody>
                                                        <tr>
                                                            <th>Order ID</th>
                                                            <td>{item.id}</td>
                                                        </tr>
                                                        <tr>
                                                            <th>Order Status</th>
                                                            <td>{item.orderStatus}</td>
                                                        </tr>
                                                        <tr>
                                                            <th>Payment Mode</th>
                                                            <td>{item.paymentMode}</td>
                                                        </tr>
                                                        <tr>
                                                            <th>Payment Status</th>
                                                            <td>{item.paymentStatus}</td>
                                                        </tr>
                                                        <tr>
                                                            <th>Subtotal</th>
                                                            <td>&#8377;{item.subtotal}</td>
                                                        </tr>
                                                        <tr>
                                                            <th>Shipping</th>
                                                            <td>&#8377;{item.shipping}</td>
                                                        </tr>
                                                        <tr>
                                                            <th>Total</th>
                                                            <td>&#8377;{item.total}</td>
                                                        </tr>
                                                        <tr>
                                                            <th>Date</th>
                                                            <td>{new Date(item.date).toLocaleDateString()}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div className="col-md-8">
                                            <Cart title="Products in Order" data={item.products}/>
                                        </div>
                                    </div>
                                })
                            }
                        </> :
                        <div className='text-center mt-2'>
                            <h3>No Order History Found</h3>
                            <Link to='/shop' className="btn btn-primary py-2">Shop Now</Link>
                        </div>
                }
            </div>

        </>
    )
}
