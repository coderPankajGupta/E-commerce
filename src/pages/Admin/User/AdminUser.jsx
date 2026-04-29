import React, { useEffect } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link } from "react-router-dom";
import $ from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, getUser } from "../../../Redux/ActionCreators/UserActionCreator";

export default function AdminUser() {
  let dispatch = useDispatch()
  let UserStateData = useSelector((state) => state.UserStateData)

  function deleteData(id) {
    if (window.confirm("Do you want to delete?")) {
      dispatch(deleteUser({ id: id }))
      fetchData();
    }
  }

  function fetchData() {
    dispatch(getUser())
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (UserStateData.length) {
      const timer = setTimeout(() => {
        $("#myTable").DataTable();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [UserStateData]);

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
              User {localStorage.getItem("role") === "Super Admin" ? <Link to="/admin/user/create">
                <i className="fa fa-plus float-end pe-2 text-light"></i>
              </Link> : null}
            </h5>
            <div className="table-responsive">
              <table id="myTable" className="table table-bordered table-hover table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User Name</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Active</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {UserStateData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.username}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.role}</td>
                      <td>{item.active === "0" ? "No" : "Yes"}</td>
                      <td>
                        {
                          localStorage.getItem("role") === "Super Admin" && item.role !== "Buyer" ? <Link to={`/admin/user/update/${item.id}`} className="btn btn-primary">
                            <i className="fa fa-edit"></i>
                          </Link> : null
                        }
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
