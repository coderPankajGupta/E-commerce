import React, { useEffect } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import $ from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { useDispatch, useSelector } from "react-redux";
import { getCheckout } from "../../../Redux/ActionCreators/CheckoutActionCreator";
import { Link } from "react-router-dom";

export default function AdminCheckout() {
  let dispatch = useDispatch()
  let CheckoutStateData = useSelector((state) => state.CheckoutStateData)

  function fetchData() {
    dispatch(getCheckout())
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (CheckoutStateData.length) {
      const timer = setTimeout(() => {
        $("#myTable").DataTable();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [CheckoutStateData]);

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
              Checkout
            </h5>
            <div className="table-responsive">
              <table id="myTable" className="table table-bordered table-hover table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>User</th>
                    <th>Order Status</th>
                    <th>Payment Mode</th>
                    <th>Payment Status</th>
                    <th>Subtotal</th>
                    <th>Shipping</th>
                    <th>Total</th>
                    <th>RPPID</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {CheckoutStateData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{new Date(item.date).toLocaleDateString()}</td>
                      <td>{item.user}</td>
                      <td>{item.orderStatus}</td>
                      <td>{item.paymentMode}</td>
                      <td>{item.paymentStatus}</td>
                      <td>&#8377;{item.subtotal}</td>
                      <td>&#8377;{item.shipping}</td>
                      <td>&#8377;{item.total}</td>
                      <td>{item.rppid ? item.rppid : "N/A"}</td>
                      <td>
                        <Link to={`/admin/checkout/show/${item.id}`} className="btn btn-primary"><i className="fa fa-eye"></i></Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
