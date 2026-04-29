import React, { useEffect, useState } from "react";
import Breadcrum from "../components/Breadcrum";
import { useDispatch, useSelector } from "react-redux";
import { getMaincategory } from "../Redux/ActionCreators/MaincategoryActionCreator";
import { getSubcategory } from "../Redux/ActionCreators/SubcategoryActionCreator";
import { getProduct } from "../Redux/ActionCreators/ProductActionCreator";
import { getBrand } from "../Redux/ActionCreators/BrandActionCreator";
import { Link, useSearchParams } from "react-router-dom";

export default function ShopPage() {

  const [data, setData] = useState([])
  const [flag, setFlag] = useState(false)
  let [search, setSearch] = useState("")

  const [min, setMin] = useState(0)
  const [max, setMax] = useState(10000)

  let [mc, setMc] = useState("")
  let [sc, setSc] = useState("")
  let [br, setBr] = useState("")

  let [searchParams] = useSearchParams()

  let dispatch = useDispatch()

  let MaincategoryStateData = useSelector(state => state.MaincategoryStateDate)
  let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
  let ProductStateData = useSelector(state => state.ProductStateData)
  let BrandStateData = useSelector(state => state.BrandStateData)

  useEffect(() => {
    dispatch(getMaincategory())
  }, [MaincategoryStateData.length])

  useEffect(() => {
    dispatch(getSubcategory())
  }, [SubcategoryStateData.length])

  useEffect(() => {
    dispatch(getBrand())
  }, [BrandStateData.length])

  function Productfilter(mc, sc, br, min = -1, max = -1) {
    setData(ProductStateData.filter(x => x.active &&
      (mc === "All" || mc === x.maincategory) &&
      (sc === "All" || sc === x.subcategory) &&
      (br === "All" || br === x.brand) &&
      (min === -1 || (x.finalPrice >= min && x.finalPrice <= max))
    ))
  }

  function sortProduct(value) {
    if (value === "1")
      setData(data.sort((x, y) => x.id.localeCompare(y.id)))

    else if (value === "2")
      setData(data.sort((x, y) => x.finalPrice - y.finalPrice))

    else
      setData(data.sort((x, y) => y.finalPrice - x.finalPrice))

    setFlag(!flag)
  }

  function searchbtn(e) {
    e.preventDefault();
    search = search.toLowerCase();
    setData(ProductStateData.filter(x => x.active &&
      (x.name.toLowerCase().includes(search)) ||
      (x.maincategory.toLowerCase() === search) ||
      (x.subcategory.toLowerCase() === search) ||
      (x.brand.toLowerCase() === search) ||
      (x.color.toLowerCase() === search)
    ))
  }

  function postPriceFilter(e) {
    e.preventDefault();
    console.log(e)
    Productfilter(mc, sc, br, min, max)
  }

  useEffect(() => {
    setSearch("")
    let mc = searchParams.get('mc') ?? "All"
    let sc = searchParams.get('sc') ?? "All"
    let br = searchParams.get('br') ?? "All"

    dispatch(getProduct())
    if (ProductStateData.length) {
      setMc(mc)
      setSc(sc)
      setBr(br)
      Productfilter(mc, sc, br)
    }
  }, [searchParams, ProductStateData.length])

  return (
    <>
      <Breadcrum title="Shop" />
      <div className="container-fluid mt-2">

        <div className="row">
          <div className="col-md-2">
            <div className="list-group mb-3">
              <p className="list-group-item list-group-item-action active" aria-current="true">
                Maincategory
              </p>
              <Link to={`/shop/?mc=All&sc=${sc}&br=${br}`} className="list-group-item list-group-item-action">All</Link>
              {
                MaincategoryStateData.filter(x => x.active).map(item => {
                  return <Link key={item.id} to={`/shop/?mc=${item.name}&sc=${sc}&br=${br}`} className="list-group-item list-group-item-action">{item.name}</Link>
                })
              }
            </div>

            <div className="list-group mb-3">
              <p className="list-group-item list-group-item-action active" aria-current="true">
                Subcategory
              </p>
              <Link to={`/shop/?mc=${mc}&sc=All&br=${br}`} className="list-group-item list-group-item-action">All</Link>
              {
                SubcategoryStateData.filter(x => x.active).map(item => {
                  return <Link key={item.id} to={`/shop/?mc=${mc}&sc=${item.name}&br=${br}`} className="list-group-item list-group-item-action">{item.name}</Link>
                })
              }
            </div>

            <div className="list-group mb-3">
              <p className="list-group-item list-group-item-action active" aria-current="true">
                Brand
              </p>
              <Link to={`/shop/?mc=${mc}&sc=${sc}&br=All`} className="list-group-item list-group-item-action">All</Link>
              {
                BrandStateData.filter(x => x.active).map(item => {
                  return <Link key={item.id} to={`/shop/?mc=${mc}&sc=${sc}&br=${item.name}`} className="list-group-item list-group-item-action">{item.name}</Link>
                })
              }
            </div>

            <div className="mb-3">
              <h5 className="bg-primary w-100 text-center text-light py-1">Price Filter</h5>

              <form onSubmit={postPriceFilter}>
                <div className="btn-group w-100 mt-3">
                  <input type="range" name="min" step={500} className="w-100" onInput={(e) => parseInt(e.target.value) < max ? setMin(e.target.value) : null} value={min} min={0} max={50000} /> <span>{min}</span>
                </div>
                <div className="btn-group w-100 mt-3">
                  <input type="range" name="max" step={500} className="w-100" onInput={(e) => parseInt(e.target.value) > min ? setMax(e.target.value) : null} value={max} min={0} max={50000} /> <span>{max}</span>
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-3">Apply Filter</button>
              </form>

            </div>

          </div>
          <div className="col-md-10">
            <div className="row">
              <div className="col-md-9">
                <form onSubmit={searchbtn}>
                  <div className="btn-group w-100 mb-3">
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, color, maincategory, etc" className="form-control border-3 border-primary" />
                    <button className="btn btn-primary border-3" type="submit">Search</button>
                  </div>
                </form>
              </div>
              <div className="col-md-3">
                <select onChange={(e) => sortProduct(e.target.value)} className="form-select w-100 border-3 border-primary mb-3">
                  <option value="1">Sort by latest</option>
                  <option value="2">Price: Low to High</option>
                  <option value="3">Price: High to Low</option>
                </select>
              </div>
            </div>
            <section id="team" className="team section">
              <div className="row">

                {
                  data.map(item => {
                    return <div key={item.id} className="col-lg-3 col-md-4 col-sm-6">
                      <div className="d-flex align-items-stretch ms-1" data-aos="fade-up" data-aos-delay="100">
                        <div className="team-member">
                          <div className="member-img">
                            <img src={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic[0]}`} style={{ height: 280 }} className="w-100" alt="" />
                          </div>
                          <div className="member-info">
                            <h4 style={{ height: 50 }}>{item.name}</h4>
                            <span>{item.stock ? `${item.stockQuantity} Left in Stock` : 'Out of Stock'}</span>
                            <p><del>&#8377;{item.basePrice}</del> &#8377;{item.finalPrice} <sup>{item.discount}% Off</sup></p>
                            <div className="" >
                              <Link to={`/product/${item.id}`} className="btn btn-primary text-light w-100">
                                <i className="fa fa-shopping-cart"></i> Add to Cart
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  })
                }

              </div>
            </section>
          </div>
        </div>
      </div>

    </>
  );
}
