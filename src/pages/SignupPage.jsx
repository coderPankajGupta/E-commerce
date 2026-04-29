import React, { useState } from "react";
import Breadcrum from "../components/Breadcrum";
import FormValidator from "../Validator/FormValidator";
import { Link, useNavigate } from "react-router-dom";

export default function SignupPage() {
    const [data, setData] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        cpassword: "",
    });

    const [errormessage, setErrormessage] = useState({
        name: "Name Field is Mandatory",
        username: "Username Field is Mandatory",
        email: "Email Field is Mandatory",
        phone: "Phone Number is Mandatory",
        password: "Password is Mandatory",
    });

    const [show, setShow] = useState(false);
    let navigate = useNavigate()

    function getInputField(e) {
        let { name, value } = e.target;

        setErrormessage((old) => {
            return {
                ...old,
                [name]: FormValidator(e),
            };
        });

        setData((old) => {
            return {
                ...old,
                [name]: value,
            };
        });
    }

    async function postData(e) {
        e.preventDefault();
        if (data.password === data.cpassword) {
            let error = Object.values(errormessage).find(x => x !== "")
            if (error)
                setShow(true)
            else {
                let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}user`, {
                    method: "GET",
                    headers: {
                        "content-type": "application/json"
                    },
                })
                response = await response.json()
                let item = response.find(x => (x.username?.toLowerCase() === data.username.toLowerCase()) || (x.email?.toLowerCase() === data.email.toLowerCase()))
                if (item) {
                    setShow(true)
                    setErrormessage((old) => {
                        return {
                            ...old,
                            'username': item.username.toLowerCase() === data.username.toLowerCase() ? "Username Already Exists" : "",
                            'email': item.email.toLowerCase() === data.email.toLowerCase() ? "E-mail Already Exists" : ""
                        }
                    })
                    return
                }

                response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}user`, {
                    method: "POST",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify({
                        name: data.name,
                        username: data.username,
                        phone: data.phone,
                        email: data.email,
                        password: data.password,
                        role: "Buyer",
                        active: true
                    })
                })
                response = await response.json()
                navigate("/login")
            }
        }
        else {
            setShow(true)
            setErrormessage((old) => {
                return {
                    ...old,
                    'password': "Password and Confirm Password in not same"
                }
            })
        }
    }

    return (
        <>
            <Breadcrum title="Signup - Create your account" />
            <div className="container-fluid col-md-8 col-sm-10 my-auto">
                <h4 className="py-1 bg-primary text-light text-center my-3">
                    Create Your Account
                </h4>
                <form onSubmit={postData}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                onChange={getInputField}
                                className={`form-control border-3 ${show && errormessage.name
                                    ? "border-danger"
                                    : "border-primary"
                                    }`}
                            />
                            {show && errormessage.name ? <p className="text-danger">{errormessage.name}</p> : null}
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>Username</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Enter Username"
                                onChange={getInputField}
                                className={`form-control border-3 ${show && errormessage.username
                                    ? "border-danger"
                                    : "border-primary"
                                    }`}
                            />
                            {show && errormessage.username ? <p className="text-danger">{errormessage.username}</p> : null}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Phone</label>
                            <input
                                type="number"
                                name="phone"
                                placeholder="Phone number"
                                onChange={getInputField}
                                className={`form-control border-3 ${show && errormessage.phone
                                    ? "border-danger"
                                    : "border-primary"
                                    }`}
                            />
                            {show && errormessage.phone ? <p className="text-danger">{errormessage.phone}</p> : null}
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>E-mail</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter E-mail"
                                onChange={getInputField}
                                className={`form-control border-3 ${show && errormessage.email
                                    ? "border-danger"
                                    : "border-primary"
                                    }`}
                            />
                            {show && errormessage.email ? <p className="text-danger">{errormessage.email}</p> : null}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter Password"
                                onChange={getInputField}
                                className={`form-control border-3 ${show && errormessage.password
                                    ? "border-danger"
                                    : "border-primary"
                                    }`}
                            />
                            {show && errormessage.password ? <p className="text-danger">{errormessage.password}</p> : null}
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                name="cpassword"
                                placeholder="Enter Confirm Password"
                                onChange={getInputField}
                                className={`form-control border-3 ${show && errormessage.password
                                    ? "border-danger"
                                    : "border-primary"
                                    }`}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <button type="submit" className="btn btn-primary w-100">
                            Create Account
                        </button>
                        <Link to="/login">Already have an account? Login</Link>
                    </div>
                </form>
            </div>
        </>
    );
}
