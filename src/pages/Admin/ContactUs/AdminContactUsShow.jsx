import React, { useEffect, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { useDispatch, useSelector } from "react-redux";
import { deleteContactus, getContactus, updateContactus } from "../../../Redux/ActionCreators/ContactusActionCreator";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function AdminContactUsShow() {
  let { id } = useParams()
  let [data, setData] = useState({})
  let navigate = useNavigate()

  let dispatch = useDispatch()
  let ContactusStateData = useSelector((state) => state.ContactusStateData)

  function deleteData() {
    if (window.confirm("Do you want to delete?")) {
      dispatch(deleteContactus({ id: id }))
      navigate("/admin/contactus")
    }
  }

  function updateRecord() {
    if (window.confirm("Do you want to update the status?")) {
      dispatch(updateContactus({ ...data, active: !data.active }))
      setTimeout(() => fetchData(), 300);
    }
  }

  function fetchData() {
    dispatch(getContactus())
    if (ContactusStateData.length) {
      let item = ContactusStateData.find(x => x.id === id)
      if (item)
        setData(item)
      else
        navigate('/admin/contactus')
    }
  }

  useEffect(() => {
    fetchData();
  }, [ContactusStateData.length]);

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
              <table className="table table-bordered table-hover table-striped">
                <tbody>
                  <tr>
                    <th>ID</th>
                    <td>{data.id}</td>
                  </tr>
                  <tr>
                    <th>Name</th>
                    <td>{data.name}</td>
                  </tr>
                  <tr>
                    <th>Email</th>
                    <td>{data.email}</td>
                  </tr>
                  <tr>
                    <th>Subject</th>
                    <td>{data.subject}</td>
                  </tr>
                  <tr>
                    <th>Message</th>
                    <td>{data.message}</td>
                  </tr>
                  <tr>
                    <th>Date</th>
                    <td>{new Date(data.date).toLocaleDateString()}</td>
                  </tr>
                  <tr>
                    <th>Active</th>
                    <td>{data.active ? "Yes" : "No"}</td>
                  </tr>
                  <tr>
                    <td colSpan={2}>
                      {
                        data.active ?
                          <button className="w-100 btn btn-primary" onClick={updateRecord}>Update</button> :
                          <button className="w-100 btn btn-danger" onClick={deleteData}>Delete</button>
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
