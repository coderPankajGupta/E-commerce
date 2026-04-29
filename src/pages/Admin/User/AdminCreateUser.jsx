import React, { useEffect, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link, useNavigate } from "react-router-dom";
import FormValidator from "../../../Validator/FormValidator";
import { useDispatch, useSelector } from "react-redux";
import { createUser, getUser } from "../../../Redux/ActionCreators/UserActionCreator";

export default function AdminCreateUser() {
  let navigate = useNavigate();

  let UserStateData = useSelector(state => state.UserStateData)

  let dispatch = useDispatch()

  useEffect(() => {
    dispatch(getUser())
  }, [UserStateData.length]);

  const [data, setData] = useState({
    name: "",
    username: "",
    phone: "",
    email: "",
    password: "",
    cpassword: "",
    role: "Admin",
    active: true,
  });

  const [errorMessage, setErrorMessage] = useState({
    name: "Name Field is Mendatory",
    username: "User Name Field is Mendatory",
    phone: "Phone Number Field is Mendatory",
    email: "Email Field is Mendatory",
    password: "Password Field is Mendatory",
  });

  const [show, setShow] = useState(false);

  function getInputData(e) {
    let { name, value } = e.target

    setErrorMessage((old) => {
      return {
        ...old,
        [name]: FormValidator(e)
      };
    });

    setData((old) => {
      return {
        ...old,
        [name]: value,
      };
    });
  }

  function postData(e) {
    e.preventDefault();
    if (data.password === data.cpassword) {
      let error = Object.values(errorMessage).find((x) => x !== "");
      if (error) setShow(true);
      else {
        let duplicate = UserStateData.find((x) => (x.username.toLowerCase() === data.username.toLowerCase()) || (x.email.toLowerCase() === data.email.toLowerCase()));
        if (duplicate) {
          setShow(true);
          setErrorMessage((old) => {
            return {
              ...old,
              'username': duplicate.username === data.username ? "Username is already exist" : "",
              'email': duplicate.email === data.email ? "Email is already exist" : "",
            };
          });
          return;
        }
        dispatch(createUser({ ...data }))
        navigate("/admin/user");
      }
    }
    else {
      setShow(true);
      setErrorMessage((old) => {
        return {
          ...old,
          'password': "Password and Confirm Password doesn't matched",
        };
      });
      return;
    }
  }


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
              User
              <Link to="/admin/user">
                <i className="fa fa-long-arrow-left float-end pe-2 text-light"></i>
              </Link>
            </h5>
            <form onSubmit={postData}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Name*</label>
                  <input placeholder="Full Name" type="text" name="name" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.name ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.name ? (
                    <p className="text-danger">{errorMessage.name}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Phone*</label>
                  <input type="number" placeholder="Phone Number" name="phone" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.phone ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.phone ? (
                    <p className="text-danger">{errorMessage.phone}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Username*</label>
                  <input placeholder="Username" type="text" name="username" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.username ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.username ? (
                    <p className="text-danger">{errorMessage.username}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email*</label>
                  <input type="email" placeholder="Email" name="email" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.email ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.email ? (
                    <p className="text-danger">{errorMessage.email}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Active*</label>
                  <select name="active" onChange={getInputData} className="form-select border-primary border-3">
                    <option value="1">YES</option>
                    <option value="0">NO</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Role*</label>
                  <select name="role" onChange={getInputData} className="form-select border-primary border-3">
                    <option value="Admin">Admin</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Password*</label>
                  <input placeholder="Password" type="password" name="password" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.password ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.password ? (
                    <p className="text-danger">{errorMessage.password}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Confirm Password*</label>
                  <input type="password" placeholder="Confirm Password" name="cpassword" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.password ? "border-danger" : "border-primary"}`} />
                </div>

                <div className="mb-3">
                  <button type="submit" className="form-control border-primary border-3 bg-primary text-light">
                    Create
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
