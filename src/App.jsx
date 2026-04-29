import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ShopPage from "./pages/ShopPage";
import FeaturePage from "./pages/FeaturePage";
import TestimonialPage from "./pages/TestimonialPage";
import ContactUsPage from "./pages/ContactUsPage";
import AdminHomePage from "./pages/Admin/AdminHomePage";
import AdminMaincaterory from "./pages/Admin/Maincategory/AdminMaincategory";
import AdminCreateMaincaterory from "./pages/Admin/Maincategory/AdminCreateMaincategory";
import AdminUpdateMaincategory from "./pages/Admin/Maincategory/AdminUpdateMaincategory";
import AdminBrand from "./pages/Admin/Brand/AdminBrand";
import AdminCreateBrand from "./pages/Admin/Brand/AdminCreateBrand";
import AdminUpdateBrand from "./pages/Admin/Brand/AdminUpdateBrand";
import AdminTestimonial from "./pages/Admin/Testimonial/AdminTestimonial";
import AdminCreateTestimonial from "./pages/Admin/Testimonial/AdminCreateTestimonial";
import AdminUpdateTestimonial from "./pages/Admin/Testimonial/AdminUpdateTestimonial";
import AdminProduct from "./pages/Admin/Product/AdminProduct";
import AdminCreateProduct from "./pages/Admin/Product/AdminCreateProduct";
import AdminUpdateProduct from "./pages/Admin/Product/AdminUpdateProduct";
import ProductPage from "./pages/ProductPage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import UpdateProfilePage from "./pages/UpdateProfilePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import AdminNewsletter from "./pages/Admin/Newsletter/AdminNewsletter";
import AdminContactUs from "./pages/Admin/ContactUs/AdminContactUs";
import AdminContactUsShow from "./pages/Admin/ContactUs/AdminContactUsShow";
import AdminCheckout from "./pages/Admin/Checkout/AdminCheckout";
import AdminCheckoutShow from "./pages/Admin/Checkout/AdminCheckoutShow";
import AdminUser from "./pages/Admin/User/AdminUser";
import AdminCreateUser from "./pages/Admin/User/AdminCreateUser";
import AdminUpdateUser from "./pages/Admin/User/AdminUpdateUser";
import AdminSubcategory from "./pages/Admin/Subcategory/AdminSubcategory";
import AdminCreateSubcategory from "./pages/Admin/Subcategory/AdminCreateSubcategory";
import AdminUpdateSubcategory from "./pages/Admin/Subcategory/AdminUpdateSubcategory";
import ErrorPage from "./pages/ErrorPage";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/features" element={<FeaturePage />} />
          <Route path="/testimonial" element={<TestimonialPage />} />
          <Route path="/contactus" element={<ContactUsPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />


          {/* Buyers Route */}
          {
            localStorage.getItem("login") ?
              <>
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/update-profile" element={<UpdateProfilePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
              </> : null
          }

          {/* Admin Route  */}

          {
            localStorage.getItem("login") && localStorage.getItem("role") !== "Buyer" ?
              <>
                <Route path="/admin" element={<AdminHomePage />} />

                <Route path="/admin/maincategory" element={<AdminMaincaterory />} />
                <Route path="/admin/maincategory/create" element={<AdminCreateMaincaterory />} />
                <Route path="/admin/maincategory/update/:id" element={<AdminUpdateMaincategory />} />

                <Route path="/admin/subcategory" element={<AdminSubcategory />} />
                <Route path="/admin/subcategory/create" element={<AdminCreateSubcategory />} />
                <Route path="/admin/subcategory/update/:id" element={<AdminUpdateSubcategory />} />

                <Route path="/admin/brand" element={<AdminBrand />} />
                <Route path="/admin/brand/create" element={<AdminCreateBrand />} />
                <Route path="/admin/brand/update/:id" element={<AdminUpdateBrand />} />

                <Route path="/admin/testimonial" element={<AdminTestimonial />} />
                <Route path="/admin/testimonial/create" element={<AdminCreateTestimonial />} />
                <Route path="/admin/testimonial/update/:id" element={<AdminUpdateTestimonial />} />

                <Route path="/admin/product" element={<AdminProduct />} />
                <Route path="/admin/product/create" element={<AdminCreateProduct />} />
                <Route path="/admin/product/update/:id" element={<AdminUpdateProduct />} />

                <Route path="/admin/newsletter" element={<AdminNewsletter />} />

                <Route path="/admin/contactus" element={<AdminContactUs />} />
                <Route path="/admin/contactus/show/:id" element={<AdminContactUsShow />} />

                <Route path="/admin/checkout" element={<AdminCheckout />} />
                <Route path="/admin/checkout/show/:id" element={<AdminCheckoutShow />} />

                <Route path="/admin/user" element={<AdminUser />} />
                <Route path="/admin/user/create" element={<AdminCreateUser />} />
                <Route path="/admin/user/update/:id" element={<AdminUpdateUser />} />
              </> : null
          }

          <Route path="/*" element={<ErrorPage />} />

        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}
