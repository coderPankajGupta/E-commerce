import React, { useEffect, useRef, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Breadcrum from "../../../components/Breadcrum";
import { Link, useNavigate, useParams } from "react-router-dom";
import FormValidator from "../../../Validator/FormValidator";
import ImageValidator from "../../../Validator/ImageValidator";
import { useDispatch, useSelector } from "react-redux";
import { getProduct, updateProduct } from "../../../Redux/ActionCreators/ProductActionCreator";
import { getMaincategory } from "../../../Redux/ActionCreators/MaincategoryActionCreator";
import { getSubcategory } from "../../../Redux/ActionCreators/SubcategoryActionCreator";
import { getBrand } from "../../../Redux/ActionCreators/BrandActionCreator";

let rte;
export default function AdminUpdateProduct() {
  let navigate = useNavigate();
  let dispatch = useDispatch();

  const [flag, setflag] = useState(false)

  let { id } = useParams();
  let refdiv = useRef(null);

  let ProductStateData = useSelector(state => state.ProductStateData)
  let MaincategoryStateData = useSelector(state => state.MaincategoryStateDate)
  let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
  let BrandStateData = useSelector(state => state.BrandStateData)

  useEffect(() => {
    dispatch(getMaincategory())
  }, [MaincategoryStateData.length]);

  useEffect(() => {
    dispatch(getSubcategory())
  }, [SubcategoryStateData.length]);

  useEffect(() => {
    dispatch(getBrand())
  }, [BrandStateData.length]);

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
    name: "",
    color: "",
    size: "",
    basePrice: "",
    discount: "",
    stockQuantity: "",
    pic: "",
  });

  const [show, setShow] = useState(false);

  useEffect(() => {
    dispatch(getProduct())
    if (ProductStateData.length) {
      let item = ProductStateData.find((x) => x.id === id)
      setData(item);
      rte = new window.RichTextEditor(refdiv.current);
      rte.setHTMLCode(item.description);
    }
  }, [ProductStateData.length]);

  function getInputData(e) {
    let name = e.target.name;
    let value = e.target.files && e.target.files.length ? data.pic.concat(Array.from(e.target.files).map(x => "product/" + x.name)) : e.target.value;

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
    let bp = parseInt(data.basePrice)
    let d = parseInt(data.discount)
    let fp = parseInt(bp - bp * d / 100)
    let stockQuantity = parseInt(data.stockQuantity)
    e.preventDefault();
    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) setShow(true);
    else {
      dispatch(updateProduct({
        ...data,
        basePrice: bp,
        discount: d,
        finalPrice: fp,
        stockQuantity: stockQuantity,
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
                <input placeholder="Product Name" value={data.name} type="text" name="name" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.name ? "border-danger" : "border-primary"}`} />
                {show && errorMessage.name ? (
                  <p className="text-danger">{errorMessage.name}</p>
                ) : null}
              </div>

              <div className="row">
                <div className="col-md-3 mb-3">
                  <label>Maincategory*</label>
                  <select name="maincategory" onChange={getInputData} value={data.maincategory} className="form-select border-3 border-primary">
                    {MaincategoryStateData && MaincategoryStateData.filter(x => x.active === true).map((item) => {
                      return <option key={item.id}>{item.name}</option>
                    })}
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Subcategory*</label>
                  <select name="subcategory" onChange={getInputData} value={data.subcategory} className="form-select border-3 border-primary">
                    {SubcategoryStateData && SubcategoryStateData.filter(x => x.active === true).map((item) => {
                      return <option key={item.id}>{item.name}</option>
                    })}
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Brand*</label>
                  <select name="brand" onChange={getInputData} value={data.brand} className="form-select border-3 border-primary">
                    {BrandStateData && BrandStateData.filter(x => x.active === true).map((item) => {
                      return <option key={item.id}>{item.name}</option>
                    })}
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Stock*</label>
                  <select name="stock" onChange={getInputData} value={data.stock} className="form-select border-3 border-primary">
                    <option value={1}>Yes</option>
                    <option value={0}>No</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Base Price*</label>
                  <input placeholder="Product Price" value={data.basePrice} type="number" name="basePrice" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.basePrice ? "border-danger" : "border-primary"}`} />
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
                  <input placeholder="Product Color" type="text" value={data.color} name="color" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.color ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.color ? (<p className="text-danger">{errorMessage.color}</p>) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Size*</label>
                  <input placeholder="Product Size" type="text" value={data.size} name="size" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.size ? "border-danger" : "border-primary"}`} />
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

                <div className="col-md-6 mb-3">
                  <label>Stock Quantity*</label>
                  <input placeholder="StockQuantity" value={data.stockQuantity} type="number" name="stockQuantity" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.stockQuantity ? "border-danger" : "border-primary"}`} />
                  {show && errorMessage.stockQuantity ? (<p className="text-danger">{errorMessage.stockQuantity}</p>) : null}
                </div>

                <div className="col-md-6 mb-3">
                  <label>Active*</label>
                  <select value={data.active} name="active" onChange={getInputData} className="form-select border-primary border-3">
                    <option value="1">YES</option>
                    <option value="0">NO</option>
                  </select>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label>Pic</label>
                    <input type="file" name="pic" multiple onChange={getInputData} className={`form-control border-3 ${show && errorMessage.pic ? "border-danger" : "border-primary"}`} />
                    {show && errorMessage.pic ? <p className="text-danger">{errorMessage.pic}</p> : null}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Pic(Click on image to delete)</label>
                    <div>
                      {
                        data.pic.map((pic, index) => {
                          return <img key={index} onClick={() => {
                            data.pic.splice(index, 1)
                            setflag(!flag)
                          }} className="me-1 mb-1" src={`${import.meta.env.VITE_BACKEND_SERVER}${pic}`} height={80} width={80} />
                        })
                      }
                    </div>
                  </div>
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
