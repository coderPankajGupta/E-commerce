import React, { useEffect } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link } from "react-router-dom";
import $ from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, getProduct } from "../../../Redux/ActionCreators/ProductActionCreator";

export default function AdminProduct() {
  let dispatch = useDispatch()
  let ProductStateData = useSelector((state) => state.ProductStateData)

  function deleteData(id) {
    if (window.confirm("Do you want to delete?")) {
      dispatch(deleteProduct({ id: id }))
      fetchData();
    }
  }

  function fetchData() {
    dispatch(getProduct())
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (ProductStateData.length) {
      const timer = setTimeout(() => {
        $("#myTable").DataTable();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [ProductStateData]);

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
              Product{" "}
              <Link to="/admin/product/create">
                <i className="fa fa-plus float-end pe-2 text-light"></i>
              </Link>
            </h5>
            <div className="table-responsive">
              <table
                id="myTable"
                className="table table-bordered table-hover table-striped text-center"
              >
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Maincategory</th>
                    <th>Subcategory</th>
                    <th>Brand</th>
                    <th>Color</th>
                    <th>Size</th>
                    <th>Base Price</th>
                    <th>Discount</th>
                    <th>Final Price</th>
                    <th>Stock</th>
                    <th>Stock Quantity</th>
                    <th>Pic</th>
                    <th>Active</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {ProductStateData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.maincategory}</td>
                      <td>{item.subcategory}</td>
                      <td>{item.brand}</td>
                      <td>{item.color}</td>
                      <td>{item.size}</td>
                      <td>{item.basePrice}</td>
                      <td>{item.discount}%</td>
                      <td>{item.finalPrice}</td>
                      <td>{item.stock ? "Yes" : "No"}</td>
                      <td>{item.stockQuantity}</td>
                      <td>
                        <div className="testimonial-table">
                          {
                            item.pic.map((pic, index) => {
                              return <Link to={`${import.meta.env.VITE_BACKEND_SERVER}${pic}`} target="_blank">
                                <img key={index} className="me-2 mb-2" src={`${import.meta.env.VITE_BACKEND_SERVER}${pic}`} height={80} width={80} />
                              </Link>
                            })
                          }
                        </div>
                      </td>
                      <td>{item.active === "0" ? "No" : "Yes"}</td>
                      <td>
                        <Link to={`/admin/product/update/${item.id}`} className="btn btn-primary">
                          <i className="fa fa-edit"></i>
                        </Link>
                      </td>
                      <td>
                        {
                          localStorage.getItem("role") === "Super Admin" ? <button className="btn btn-danger" onClick={() => deleteData(item.id)}>
                            <i className="fa fa-trash"></i>
                          </button> : null
                        }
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
