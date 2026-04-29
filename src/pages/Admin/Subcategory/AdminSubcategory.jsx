import React, { useEffect } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link } from "react-router-dom";
import $ from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { useDispatch, useSelector } from "react-redux";
import { deleteSubcategory, getSubcategory } from "../../../Redux/ActionCreators/SubcategoryActionCreator";

export default function AdminSubcategory() {
  let dispatch = useDispatch()
  let SubcategoryStateData = useSelector((state) => state.SubcategoryStateData)

  function deleteData(id) {
    if (window.confirm("Do you want to delete?")) {
      dispatch(deleteSubcategory({ id: id }))
      fetchData();
    }
  }

  function fetchData() {
    dispatch(getSubcategory())
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (SubcategoryStateData.length) {
      const timer = setTimeout(() => {
        $("#myTable").DataTable();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [SubcategoryStateData]);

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
              Subcategory{" "}
              <Link to="/admin/subcategory/create">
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
                    <th>NAME</th>
                    <th>PIC</th>
                    <th>ACTIVE</th>
                    <th>EDIT</th>
                    <th>DELETE</th>
                  </tr>
                </thead>
                <tbody>
                  {SubcategoryStateData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>
                        <Link
                          to={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic}`}
                          target="_blank"
                        >
                          {" "}
                          <img
                            src={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic}`}
                            height={80}
                            width={80}
                          />{" "}
                        </Link>
                      </td>
                      <td>{item.active === "0" ? "No" : "Yes"}</td>
                      <td>
                        <Link
                          to={`/admin/subcategory/update/${item.id}`}
                          className="btn btn-primary"
                        >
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
