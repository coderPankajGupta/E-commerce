import React, { useEffect, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link, useNavigate, useParams } from "react-router-dom";
import FormValidator from "../../../Validator/FormValidator";
import ImageValidator from "../../../Validator/ImageValidator";
import { useDispatch, useSelector } from "react-redux";
import { getMaincategory, updateMaincategory } from "../../../Redux/ActionCreators/MaincategoryActionCreator";

export default function AdminUpdateMaincategory() {
  let navigate = useNavigate();

  let { id } = useParams();

  let MaincategoryStateDate = useSelector(state => state.MaincategoryStateDate)

  let dispatch = useDispatch()

  const [data, setData] = useState({
    name: "",
    pic: "",
    active: true,
  });

  const [errorMessage, setErrorMessage] = useState({
    name: "",
    pic: "",
  });

  const [show, setShow] = useState(false);

  useEffect(() => {
    dispatch(getMaincategory())
    if (MaincategoryStateDate.length) {
      setData(MaincategoryStateDate.find((x) => x.id === id));
    }
  }, [MaincategoryStateDate.length]);

  function getInputData(e) {
    let name = e.target.name;
    let value =
      e.target.files && e.target.files.length
        ? "maincategory/" + e.target.files[0].name
        : e.target.value;

    setErrorMessage((old) => {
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

  function postData(e) {
    e.preventDefault();
    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) setShow(true);
    else {
      let duplicate = MaincategoryStateDate.find(
        (x) => x.id !== id && x.name.toLowerCase() === data.name.toLowerCase()
      );
      if (duplicate) {
        setShow(true);
        setErrorMessage((old) => {
          return {
            ...old,
            name: "Item is already exist",
          };
        });
        return;
      }
      dispatch(updateMaincategory({ ...data }))
      navigate("/admin/maincategory");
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
              Maincategory{" "}
              <Link to="/admin/maincategory">
                <i className="fa fa-long-arrow-left float-end pe-2 text-light"></i>
              </Link>
            </h5>
            <form onSubmit={postData}>
              <div className="mb-3">
                <label>Name*</label>
                <input
                  placeholder="Maincategory Name"
                  type="text"
                  value={data.name}
                  name="name"
                  onChange={getInputData}
                  className={`form-control border-3 ${show && errorMessage.name
                    ? "border-danger"
                    : "border-primary"
                    }`}
                />
                {show && errorMessage.name ? (
                  <p className="text-danger">{errorMessage.name}</p>
                ) : null}
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Pic</label>
                  <input
                    type="file"
                    name="pic"
                    onChange={getInputData}
                    className={`form-control border-3 ${show && errorMessage.pic
                      ? "border-danger"
                      : "border-primary"
                      }`}
                  />
                  {show && errorMessage.pic ? (
                    <p className="text-danger">{errorMessage.pic}</p>
                  ) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Active*</label>
                  <select
                    name="active"
                    value={data.active}
                    onChange={getInputData}
                    className="form-select border-primary border-3"
                  >
                    <option value="1">YES</option>
                    <option value="0">NO</option>
                  </select>
                </div>

                <div className="mb-3">
                  <button
                    type="submit"
                    className="form-control border-primary border-3 bg-primary text-light"
                  >
                    Update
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
