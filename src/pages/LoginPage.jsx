import React, { useState } from "react";
import Breadcrum from "../components/Breadcrum";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
    const [data, setData] = useState({
        username: "",
        password: "",
    });

    const [errormessage, setErrormessage] = useState("");

    let navigate = useNavigate()

    function getInputField(e) {
        let { name, value } = e.target;

        setData((old) => {
            return {
                ...old,
                [name]: value,
            };
        });
    }

    async function postData(e) {
        e.preventDefault();
        let response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}user`, {
            method: "GET",
            headers: {
                "content-type": "application/json"
            },
        })
        response = await response.json()
        let item = response.find(x => (x.username === data.username || x.email === data.username) && x.password === data.password)
        if (item && item.active === false)
            setErrormessage("Your account has been blocked due to some reason, Please contact with us")
        else if (item) {
            localStorage.setItem("login", true)
            localStorage.setItem("name", item.name)
            localStorage.setItem("userid", item.id)
            localStorage.setItem("role", item.role)
            if (item.role === "Buyer")
                navigate("/profile")
            else
                navigate("/admin")
        }

        else {
            setErrormessage("Invalid Username and Password")
        }
    }

    return (
        <>
            <Breadcrum title="Login to Account" />
            <div className="container-fluid col-md-8 col-sm-10 my-auto">
                <h4 className="py-1 bg-primary text-light text-center my-3">
                    Login to Your Account
                </h4>
                <form onSubmit={postData}>
                    <div className="mb-3">
                        <label>Username</label>
                        <input type="text" name="username" placeholder="Enter Username" onChange={getInputField}
                            className={`form-control border-3 ${errormessage
                                ? "border-danger"
                                : "border-primary"}`}
                        />
                        {errormessage ? <p className="text-danger">{errormessage}</p> : null}
                    </div>


                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            onChange={getInputField}
                            className={`form-control border-3 border-primary`}
                        />
                    </div>


                    <div className="">
                        <button type="submit" className="btn w-100 btn-primary">
                            Login
                        </button>
                    </div>

                </form>
                <div className="d-flex justify-content-between mb-3">
                    <Link to="/signup">Doesn't have an account? Signup</Link>
                    <Link to="/">Forget Password</Link>
                </div>
            </div>
        </>
    );
}
