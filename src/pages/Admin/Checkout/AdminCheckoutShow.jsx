import React, { use, useEffect, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { useDispatch, useSelector } from "react-redux";
import { getCheckout, updateCheckout } from "../../../Redux/ActionCreators/CheckoutActionCreator";
import { useNavigate, useParams } from "react-router-dom";
import Cart from "../../../components/Cart";

export default function AdminCheckoutShow() {
  let { id } = useParams()
  let [data, setData] = useState({})
  let [user, setUser] = useState("")
  const [flag, setFlag] = useState(false)

  let [orderStatus, setOrderStatus] = useState("")
  let [paymentStatus, setPaymentStatus] = useState("")

  let navigate = useNavigate()

  let dispatch = useDispatch()
  let CheckoutStateData = useSelector((state) => state.CheckoutStateData)

  function updateRecord() {
    if (window.confirm("Do you want to update the status?")) {
      data.orderStatus = orderStatus
      data.paymentStatus = paymentStatus
      dispatch(updateCheckout({ ...data }))
      setFlag(!flag)
    }
  }

  async function fetchData() {
    dispatch(getCheckout())
    if (CheckoutStateData.length) {
      let item = CheckoutStateData.find(x => x.id === id)
      setOrderStatus(item.orderStatus)
      setPaymentStatus(item.paymentStatus)
      if (item) {
        setData(item)
        let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}user/${item.user}`, {
          method: "GET",
          headers: {
            "content-type": "application/json"
          }
        })
        response = await response.json()
        setUser(response)
      }
      else
        navigate('/admin/checkout')
    }
  }

  useEffect(() => {
    fetchData();
  }, [CheckoutStateData.length]);

  return (
    <>
      <Breadcrum title="Admin" />
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <h5 className="text-center w-100 bg-primary py-2 text-light">
              Checkout Query
            </h5>
            <div className="table-responsive">
              <table className="table table-bordered table-hover table-striped">
                <tbody>
                  <tr>
                    <th>ID</th>
                    <td>{data.id}</td>
                  </tr>
                  <tr>
                    <th>User</th>
                    <td>
                      {user.name}<br />
                      {user.phone},{user.email}<br />
                      {user.address}<br />
                      {user.pin},{user.city},{user.state}<br />
                    </td>
                  </tr>
                  <tr>
                    <th>Order Status</th>
                    <td>{data.orderStatus}
                      {
                        data.orderStatus !== "Delivered" ?
                          <select value={orderStatus} name="orderStatus" onChange={(e) => setOrderStatus(e.target.value)} className="form form-select border-3 border-primary mt-3">
                            <option>Order is Placed</option>
                            <option>Order is Packed</option>
                            <option>Order is ready to Shipped</option>
                            <option>Order is in Transit</option>
                            <option>Order is Reached at the Final Delivery Station</option>
                            <option>Order is Out for the Delivery</option>
                            <option>Delivered</option>
                          </select> : null
                      }
                    </td>
                  </tr>
                  <tr>
                    <th>Payment Mode</th>
                    <td>{data.paymentMode}</td>
                  </tr>
                  <tr>
                    <th>Payment Status</th>
                    <td>{data.paymentStatus}
                      {
                        data.paymentStatus !== "Done" ?
                          <select value={paymentStatus} name="paymentStatus" onChange={(e) => setPaymentStatus(e.target.value)} className="form form-select border-3 border-primary mt-3">
                            <option>Pending</option>
                            <option>Done</option>
                          </select> : null
                      }
                    </td>
                  </tr>
                  <tr>
                    <th>Subtotal</th>
                    <td>&#8377;{data.subtotal}</td>
                  </tr>
                  <tr>
                    <th>Shipping</th>
                    <td>&#8377;{data.shipping}</td>
                  </tr>
                  <tr>
                    <th>Total</th>
                    <td>&#8377;{data.total}</td>
                  </tr>
                  <tr>
                    <th>Date</th>
                    <td>{new Date(data.date).toLocaleDateString()}</td>
                  </tr>
                  <tr>
                    <th>RPPID</th>
                    <td>{data.rppid ? data.rppid : "N/A"}</td>
                  </tr>
                  <tr>
                    <td colSpan={2}>
                      {
                        data.orderStatus !== "Delivered" || data.paymentStatus !== "Done"
                          ? <button className="w-100 btn btn-primary" onClick={updateRecord}>Update</button>
                          : null
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {
              data.products && data.products.length ? <Cart title="Products in Order" data={data.products} /> : null
            }
          </div>
        </div>
      </div>
    </>
  );
}
