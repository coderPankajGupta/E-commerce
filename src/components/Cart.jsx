import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCart, getCart, updateCart } from '../Redux/ActionCreators/CartActionCreator'
import { Link, useNavigate } from 'react-router-dom'
import { createCheckout } from '../Redux/ActionCreators/CheckoutActionCreator'
import { getProduct, updateProduct } from '../Redux/ActionCreators/ProductActionCreator'

export default function Cart({ title, data }) {

    let [cart, setCart] = useState(data ? data : [])
    let [total, setTotal] = useState(0)
    let [subtotal, setSubtotal] = useState(0)
    let [shipping, setShipping] = useState(0)
    const [mode, setMode] = useState("COD")

    let CartStateData = useSelector(state => state.CartStateData)
    let ProductStateData = useSelector(state => state.ProductStateData)
    let dispatch = useDispatch()
    let navigate = useNavigate()

    function calculation(data) {
        let subtotal = 0
        data.forEach(x => subtotal = subtotal + x.total)
        if (subtotal > 0 && subtotal < 1000) {
            setTotal(subtotal + 150)
            setShipping(150)
        }
        else {
            setTotal(subtotal)
            setShipping(0)
        }
        setSubtotal(subtotal)
    }

    function getAPIData() {
        dispatch(getCart())
        if (data)
            calculation(data)
        else if (CartStateData.length) {
            let data = CartStateData.filter(x => x.user === localStorage.getItem("userid"))
            setCart(data)
            calculation(data)
        } else {
            setCart([])
            calculation([])
        }
    }

    useEffect(() => {
        getAPIData()
    }, [CartStateData.length])

    useEffect(() => {
        (() => {
            dispatch(getProduct())
        })()
    }, [ProductStateData.length])

    function deleteItem(id) {
        if (window.confirm("Do you want to delete?")) {
            dispatch(deleteCart({ id: id }))
            getAPIData();
        }
    }

    function handleUpdation(id, option) {
        let item = cart.find(x => x.id === id)
        let index = cart.findIndex(x => x.id === id)

        if ((option === "DEC" && item.qty === 1) || (option === "INC" && item.qty === item.stockQuantity))
            return
        else if (option === "DEC") {
            item.qty = item.qty - 1
            item.total = item.total - item.price
        }
        else {
            item.qty = item.qty + 1
            item.total = item.total + item.price
        }
        dispatch(updateCart({ ...item }))
        cart[index].qty = item.qty
        cart[index].total = item.total
        calculation(cart)
    }

    function placeOrder() {
        let item = {
            user: localStorage.getItem('userid'),
            orderStatus: "Order is Placed",
            paymentMode: mode,
            paymentStatus: "Pending",
            subtotal: subtotal,
            shipping: shipping,
            total: total,
            date: new Date(),
            products: [...cart]
        }
        dispatch(createCheckout(item))

        cart.forEach(cartItem => {
            let product = ProductStateData.find(x => x.id === cartItem.product)
            product.stockQuantity = product.stockQuantity - cartItem.qty
            product.stock = product.stockQuantity === 0 ? false : true
            dispatch(updateProduct({ ...product }))
            dispatch(deleteCart({ id: cartItem.id }))
        })

        navigate('/order-confirmation')
    }

    return (
        <>
            <h5 className='bg-primary p-2 text-center text-light'>{title}</h5>
            {
                cart.length ?
                    <>
                        <div className="table-responsive">
                            <table className='table table-bordered table-striped table-hover text-center'>
                                <thead>
                                    <tr>
                                        <th></th>
                                        <th>Name</th>
                                        <th className={`${title !== "Cart" ? 'd-none' : null}`}>Brand</th>
                                        <th>Color</th>
                                        <th>Size</th>
                                        <th className={`${title !== "Cart" ? 'd-none' : null}`}>Stock</th>
                                        <th>Price</th>
                                        <th>Qty</th>
                                        <th>Total</th>
                                        <th className={`${title !== "Cart" ? 'd-none' : null}`}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        cart.map((item) => {
                                            return <tr key={item.id}>
                                                <td>
                                                    <Link to={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic}`} target='_blank'>
                                                        <img src={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic}`} width={80} height={50} alt="" />
                                                    </Link>
                                                </td>
                                                <td>{item.name}</td>
                                                <td className={`${title !== "Cart" ? 'd-none' : null}`}>{item.brand}</td>
                                                <td>{item.color}</td>
                                                <td>{item.size}</td>
                                                <td className={`${title !== "Cart" ? 'd-none' : null}`}>{item.stockQuantity ? `${item.stockQuantity} Left In Stock` : "Out Of Stock"}</td>
                                                <td>&#8377;{item.price}</td>
                                                <td>
                                                    <div className="btn-group w-100">
                                                        <button className={`btn btn-primary ${title !== "Cart" ? 'd-none' : null}`} onClick={() => handleUpdation(item.id, "DEC")}><i className='fa fa-minus w-100'></i></button>
                                                        <h4 className='text-center w-50'>{item.qty}</h4>
                                                        <button className={`btn btn-primary ${title !== "Cart" ? 'd-none' : null}`} onClick={() => handleUpdation(item.id, "INC")}><i className='fa fa-plus w-100'></i></button>
                                                    </div>
                                                </td>
                                                <td>&#8377;{item.total}</td>
                                                <td className={`${title !== "Cart" ? 'd-none' : null}`}><button className='btn btn-danger' onClick={() => deleteItem(item.id)}><i className='fa fa-trash'></i></button></td>
                                            </tr>
                                        })}
                                </tbody>
                            </table>
                        </div>

                        <div className={`row ${title === "Products in Order" ? 'd-none' : ""}`}>
                            <div className="col-md-6"></div>
                            <div className={`${title === "Cart" ? 'col-md-6' : 'col-md-12'}`}>
                                <table className="table table-bordered table-responsive table-striped table-hover">
                                    <tbody>
                                        <tr>
                                            <th>Subtotal</th>
                                            <td>{subtotal}</td>
                                        </tr>
                                        <tr>
                                            <th>Shipping</th>
                                            <td>{shipping}</td>
                                        </tr>
                                        <tr>
                                            <th>Total</th>
                                            <td>{total}</td>
                                        </tr>
                                        <tr className={title === "Products in Cart" ? "" : 'd-none'}>
                                            <th>Payment Mode</th>
                                            <td>
                                                <select name="mode" onChange={(e) => setMode(e.target.value)} className='form-select border-3 border-primary'>
                                                    <option value="COD">COD</option>
                                                    <option value="Net Banking" disabled>Net Banking/UPI/Card</option>
                                                </select>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colSpan={2}>
                                                <Link to='/checkout' className={`btn btn-primary w-100 ${title !== "Cart" ? "d-none" : ""}`} >Proceed to Checkout</Link>
                                                <button className={`btn btn-primary w-100 ${title === "Cart" ? "d-none" : ""}`} onClick={placeOrder}>Place Order</button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </> :
                    <div className='text-center mt-2'>
                        <h3>No Item in Cart</h3>
                        <Link to='/shop' className="btn btn-primary py-2">Shop Now</Link>
                    </div>
            }
        </>
    )
}
