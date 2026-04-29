import { all } from "redux-saga/effects";
import maincategorySagas from "./MaincategorySagas";
import subcategorySagas from "./SubcategorySagas";
import testimonialSagas from "./TestimonialSagas";
import productSagas from "./ProductSagas";
import brandSagas from "./BrandSagas";
import contactUsSagas from "./ContactusSagas";
import cartSagas from "./CartSagas";
import wishlistSagas from "./WishlistSagas";
import checkoutSagas from "./CheckoutSagas";
import newsletterSagas from "./NewsletterSagas";
import userSagas from "./UserSagas";

export default function* RootSaga() {
  yield all(
    [
      maincategorySagas(),
      subcategorySagas(),
      testimonialSagas(),
      productSagas(),
      brandSagas(),
      cartSagas(),
      contactUsSagas(),
      wishlistSagas(),
      checkoutSagas(),
      newsletterSagas(),
      userSagas()
    ]
  );
}
