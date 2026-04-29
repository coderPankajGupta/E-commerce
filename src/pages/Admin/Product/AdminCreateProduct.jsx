import React, { useEffect, useRef, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link, useNavigate } from "react-router-dom";
import FormValidator from "../../../Validator/FormValidator";
import ImageValidator from "../../../Validator/ImageValidator";
import { useDispatch, useSelector } from "react-redux";
import { createProduct } from "../../../Redux/ActionCreators/ProductActionCreator";
import { getMaincategory } from "../../../Redux/ActionCreators/MaincategoryActionCreator";
import { getSubcategory } from "../../../Redux/ActionCreators/SubcategoryActionCreator";
import { getBrand } from "../../../Redux/ActionCreators/BrandActionCreator";

let rte;
export default function AdminCreateProduct() {
  let navigate = useNavigate();

  let refdiv = useRef(null);

  let MaincategoryStateData = useSelector(state => state.MaincategoryStateDate)
  let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
  let BrandStateData = useSelector(state => state.BrandStateData)

  let dispatch = useDispatch();

  useEffect(() => {
    dispatch(getMaincategory())
  }, [MaincategoryStateData.length]);

  useEffect(() => {
    dispatch(getSubcategory())
  }, [SubcategoryStateData.length]);

  useEffect(() => {
    dispatch(getBrand())
  }, [BrandStateData.length]);

  useEffect(() => {
    rte = new window.RichTextEditor(refdiv.current);
    rte.setHTMLCode("");
  }, [])

  const [data, setData] = useState({
    name: "",
    maincategory: "",
    subcategory: "",
    brand: "",
    color: "",
    size: "",
    basePrice: "",
    discount: 0,
    finalPrice: "",
    stock: true,
    stockQuantity: "",
    description: "",
    pic: [],
    active: true,
  });

  const [errorMessage, setErrorMessage] = useState({
    name: "Name Field is Mendatory",
    color: "Color Field is Mendatory",
    size: "Size Field is Mendatory",
    basePrice: "Baseprice Field is Mendatory",
    discount: "",
    stockQuantity: "Stock Quantity Field is Mendatory",
    pic: "Pic Field is Mendatory",
  });

  const [show, setShow] = useState(false);

  function getInputData(e) {
    let name = e.target.name;
    let value = e.target.files && e.target.files.length ? Array.from(e.target.files).map(x => "product/" + x.name) : e.target.value;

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

    let bp = parseInt(data.basePrice)
    let d = parseInt(data.discount)
    let fp = parseInt(bp - bp * d / 100)
    let stockQuantity = parseInt(data.stockQuantity)

    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) setShow(true);
    else {
      dispatch(createProduct({
        ...data,
        basePrice: bp,
        discount: d,
        finalPrice: fp,
        stockQuantity: stockQuantity,
        maincategory: data.maincategory ? data.maincategory : MaincategoryStateData[0].name,
        subcategory: data.subcategory ? data.subcategory : SubcategoryStateData[0].name,
        brand: data.brand ? data.brand : BrandStateData[0].name,
        description: rte.getHTMLCode()
      }))
      navigate("/admin/product");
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
              Product{" "}
              <Link to="/admin/product">
                <i className="fa fa-long-arrow-left float-end pe-2 text-light"></i>
              </Link>
            </h5>
            <form onSubmit={postData}>
              <div className="mb-3">
                <label>Name*</label>
                <input placeholder="Product Name" type="text" name="name" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.name ? "border-danger" : "border-primary"}`} />
                {show && errorMessage.name ? (
                  <p className="text-danger">{errorMessage.name}</p>
                ) : null}
              </div>

              <div className="row">
                <div className="col-md-3 mb-3">
                  <label>Maincategory*</label>
                  <select name="maincategory" onChange={getInputData} className="form-select border-3 border-primary">
                    {MaincategoryStateData && MaincategoryStateData.filter(x => x.active === true).map((item) => {
                      return <option key={item.id}>{item.name}</option>
                    })}
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Subcategory*</label>
                  <select name="subcategory" onChange={getInputData} className="form-select border-3 border-primary">
                    {SubcategoryStateData && SubcategoryStateData.filter(x => x.active === true).map((item) => {
                      return <option key={item.id}>{item.name}</option>
                    })}
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Brand*</label>
                  <select name="brand" onChange={getInputData} className="form-select border-3 border-primary">
                    {BrandStateData && BrandStateData.filter(x => x.active === true).map((item) => {
                      return <option key={item.id}>{item.name}</option>
                    })}
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Stock*</label>
                  <select name="stock" onChange={getInputData} className="form-select border-3 border-primary">
                    <option value={1}>Yes</option>
                    <option value={0}>No</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Base Price*</label>
                  <input placeholder="Product Price" type="number" name="basePrice" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.basePrice ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.basePrice ? (<p className="text-danger">{errorMessage.basePrice}</p>) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Discount*</label>
                  <input placeholder="Discount on Product" value={data.discount} type="number" name="discount" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.discount ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.discount ? (<p className="text-danger">{errorMessage.discount}</p>) : null}
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Color*</label>
                  <input placeholder="Product Color" type="text" name="color" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.color ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.color ? (<p className="text-danger">{errorMessage.color}</p>) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Size*</label>
                  <input placeholder="Product Size" type="text" name="size" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.size ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.size ? (<p className="text-danger">{errorMessage.size}</p>) : null}
                </div>
              </div>

              <div className="mb-3">
                <label>Description</label>
                <div className="form-control border-3 border-primary">
                  <textarea ref={refdiv} type="text" onChange={getInputData} name="description" placeholder="Product Description..." rows={5}></textarea>
                </div>
              </div>

              <div className="row">

                <div className="col-md-4 mb-3">
                  <label>Stock Quantity*</label>
                  <input placeholder="StockQuantity" type="number" name="stockQuantity" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.stockQuantity ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.stockQuantity ? (<p className="text-danger">{errorMessage.stockQuantity}</p>) : null}
                </div>

                <div className="col-md-4 mb-3">
                  <label>Pic*</label>
                  <input
                    type="file"
                    name="pic"
                    multiple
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

                <div className="col-md-4 mb-3">
                  <label>Active*</label>
                  <select
                    name="active"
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
