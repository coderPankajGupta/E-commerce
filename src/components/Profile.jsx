import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Profile({ title }) {

  const [data, setData] = useState({})

  useEffect(() => {
    const fetchingUser = async () => {
      let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}user/${localStorage.getItem("userid")}`, {
        method: "GET",
        headers: {
          "content-type": "application/json"
        }
      })

      response = await response.json()
      if (response)
        setData({ ...response })
    }

    fetchingUser()
  }, [])


  return (
    <>
      <h5 className="bg-primary py-2 text-center text-light">{title}</h5>
      <div className="row">
        <div className="col-md-6">
          <img src={data.pic ? `${import.meta.env.VITE_BACKEND_SERVER}${data.pic}` : "/assets/img/nouser.png"} className={`${title === "Billing Address" ? 'd-none' : null} w-100`} height={390} alt="" />
        </div>
        <div className={`${title === "Billing Address" ? "col-md-12" : "col-md-6"}`}>
          <table className='table table-bordered table-striped table-hover'>
            <tbody>
              <tr>
                <th>Name</th>
                <td>{data.name}</td>
              </tr>
              <tr>
                <th>Username</th>
                <td>{data.username}</td>
              </tr>
              <tr>
                <th>Email Address</th>
                <td>{data.email}</td>
              </tr>
              <tr>
                <th>Phone</th>
                <td>{data.phone}</td>
              </tr>
              {
                title === "Admin Profile" ?
                  <>
                    <tr>
                      <th>Role</th>
                      <td>{data.role}</td>
                    </tr>
                  </> : null
              }
              {
                title !== "Admin Profile" ?
                  <>
                    <tr>
                      <th>Address</th>
                      <td>{data.address}</td>
                    </tr>
                    <tr>
                      <th>City</th>
                      <td>{data.city}</td>
                    </tr>
                    <tr>
                      <th>Pin</th>
                      <td>{data.pin}</td>
                    </tr>
                    <tr>
                      <th>State</th>
                      <td>{data.state}</td>
                    </tr>
                  </> : null
              }
              <tr>
                <td colSpan={2}>
                  <Link to="/update-profile" className="btn btn-primary w-100">
                    Update
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
