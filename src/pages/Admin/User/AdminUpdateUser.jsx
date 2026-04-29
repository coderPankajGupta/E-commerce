import React, { useEffect, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link, useNavigate, useParams } from "react-router-dom";
import FormValidator from "../../../Validator/FormValidator";
import { useDispatch, useSelector } from "react-redux";
import { getUser, updateUser } from "../../../Redux/ActionCreators/UserActionCreator";

export default function AdminUpdateUser() {
  let navigate = useNavigate();

  let { id } = useParams();

  let UserStateData = useSelector(state => state.UserStateData)

  let dispatch = useDispatch()

  const [data, setData] = useState({
    name: "",
    username: "",
    phone: "",
    email: "",
    role: "Admin",
    active: true,
  });

  const [errorMessage, setErrorMessage] = useState({
    name: "",
    username: "",
    phone: "",
    email: "",
  });

  const [show, setShow] = useState(false);

  useEffect(() => {
    dispatch(getUser())
    if (UserStateData.length) {
      let item = UserStateData.find((x) => x.id === id)
      if (item.role === "Buyer") {
        navigate("/admin/user")
      }
      setData(item);
    }
  }, [UserStateData.length]);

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
    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) setShow(true);
    else {
      let duplicate = UserStateData.find((x) => x.id !== id && ((x.username.toLowerCase() === data.username.toLowerCase()) || (x.email.toLowerCase() === data.email.toLowerCase())));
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
      dispatch(updateUser({ ...data }))
      navigate("/admin/user");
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
              User{" "}
              <Link to="/admin/user">
                <i className="fa fa-long-arrow-left float-end pe-2 text-light"></i>
              </Link>
            </h5>
            <form onSubmit={postData}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Name*</label>
                  <input placeholder="Full Name" type="text" value={data.name} name="name" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.name ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.name ? (
                    <p className="text-danger">{errorMessage.name}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Phone*</label>
                  <input type="number" placeholder="Phone Number" value={data.phone} name="phone" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.phone ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.phone ? (
                    <p className="text-danger">{errorMessage.phone}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Username*</label>
                  <input placeholder="Username" type="text" name="username" value={data.username} onChange={getInputData} className={`form-control border-3 ${show && errorMessage.username ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.username ? (
                    <p className="text-danger">{errorMessage.username}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email*</label>
                  <input type="email" placeholder="Email" name="email" value={data.email} onChange={getInputData} className={`form-control border-3 ${show && errorMessage.email ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.email ? (
                    <p className="text-danger">{errorMessage.email}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Active*</label>
                  <select name="active" onChange={getInputData} value={data.active} className="form-select border-primary border-3">
                    <option value="1">YES</option>
                    <option value="0">NO</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Role*</label>
                  <select name="role" onChange={getInputData} value={data.role} className="form-select border-primary border-3">
                    <option value="Admin">Admin</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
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
