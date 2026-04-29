import React, { useEffect, useState } from "react";
import Breadcrum from "../components/Breadcrum";
import FormValidator from "../Validator/FormValidator";
import { useNavigate } from "react-router-dom";
import ImageValidator from "../Validator/ImageValidator";

export default function UpdateProfilePage() {

    const [show, setShow] = useState(false);
    let navigate = useNavigate()

    const [data, setData] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        pin: "",
        city: "",
        state: "",
        address: "",
        pic: "",
    });

    const [errormessage, setErrormessage] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        pic: ""
    });

    function getInputField(e) {
        let name = e.target.name
        let value = e.target.files && e.target.files.length ? "product/" + e.target.files[0].name : e.target.value;

        setErrormessage((old) => {
            return {
                ...old,
                [name]: e.target.files ? ImageValidator(e) : FormValidator(e),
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
            let item = response.find(x => x.id !== localStorage.getItem("userid") && ((x.username?.toLowerCase() === data.username.toLowerCase()) || (x.email?.toLowerCase() === data.email.toLowerCase())))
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

            response = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}user/${localStorage.getItem("userid")}`, {
                method: "PUT",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({ ...data })
            })
            response = await response.json()
            if (data.role === "Buyer")
                navigate("/profile")
            else
                navigate("/admin")
        }
    }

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
            <Breadcrum title="Update Profile" />
            <div className="container-fluid col-md-8 col-sm-10 my-auto">
                <h4 className="py-1 bg-primary text-light text-center my-3">
                    Update Your Profile Details
                </h4>
                <form onSubmit={postData}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Name</label>
                            <input
                                type="text"
                                value={data.name}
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
                                value={data.username}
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
                                value={data.phone}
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
                                value={data.email}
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

                    <div className="mb-3">
                        <label>Address</label>
                        <textarea name="address" placeholder="Address..."
                            onChange={getInputField}
                            value={data.address}
                            className={`form-control border-3 border-primary`} ></textarea>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Pin</label>
                            <input
                                type="text"
                                name="pin"
                                value={data.pin}
                                placeholder="Pin"
                                onChange={getInputField}
                                className="form-control border-3 border-primary"
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>City</label>
                            <input
                                type="text"
                                name="city"
                                value={data.city}
                                placeholder="Enter City"
                                onChange={getInputField}
                                className="form-control border-3 border-primary"
                            />
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>State</label>
                            <input
                                type="text"
                                value={data.state}
                                name="state"
                                placeholder="State"
                                onChange={getInputField}
                                className="form-control border-3 border-primary"
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>Pic</label>
                            <input
                                type="file"
                                name="pic"
                                onChange={getInputField}
                                className={`form-control border-3 ${show && errormessage.pic
                                    ? "border-danger"
                                    : "border-primary"
                                    }`}
                            />
                            {show && errormessage.pic ? <p className="text-danger">{errormessage.pic}</p> : null}
                        </div>
                    </div>


                    <div className="mb-3">
                        <button type="submit" className="btn btn-primary w-100">
                            Update Profile
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
