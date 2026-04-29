import React, { useEffect } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import $ from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { useDispatch, useSelector } from "react-redux";
import { deleteContactus, getContactus, updateContactus } from "../../../Redux/ActionCreators/ContactusActionCreator";
import { Link } from "react-router-dom";

export default function AdminContactUs() {
  let dispatch = useDispatch()
  let ContactusStateData = useSelector((state) => state.ContactusStateData)

  function deleteData(id) {
    if (window.confirm("Do you want to delete?")) {
      dispatch(deleteContactus({ id: id }))
      fetchData();
    }
  }

  function fetchData() {
    dispatch(getContactus())
  }

  function updateRecord(id) {
    if (window.confirm("Do you want to update the status?")) {
      let item = ContactusStateData.find(x => x.id === id)
      dispatch(updateContactus({ ...item, active: !item.active }))
      setTimeout(() => fetchData(), 300);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (ContactusStateData.length) {
      const timer = setTimeout(() => {
        $("#myTable").DataTable();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [ContactusStateData]);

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
              ContactUs
            </h5>
            <div className="table-responsive">
              <table id="myTable" className="table table-bordered table-hover table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Active</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {ContactusStateData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.subject}</td>
                      <td>{new Date(item.date).toLocaleDateString()}</td>
                      <td onClick={() => updateRecord(item.id)} style={{ cursor: "pointer" }}>{item.active ? "Yes" : "No"}</td>
                      <td>
                        <Link to={`/admin/contactus/show/${item.id}`} className="btn btn-primary"><i className="fa fa-eye"></i></Link>
                      </td>
                      <td>
                        {localStorage.getItem("role") === "Super Admin" && item.active === false ? <button className="btn btn-danger" onClick={() => deleteData(item.id)}>
                          <i className="fa fa-trash"></i>
                        </button> : ""}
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
