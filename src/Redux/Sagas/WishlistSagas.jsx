import { put, takeEvery } from "redux-saga/effects";
import { CREATE_WISHLIST, CREATE_WISHLIST_RED, DELETE_WISHLIST, DELETE_WISHLIST_RED, GET_WISHLIST, GET_WISHLIST_RED } from "../Constants";
import { createMultipartRecord, createRecord, deleteRecord, getRecord, updateMultipartRecord, updateRecord, } from "./Services/index";

function* createSaga(action) {
  let response = yield createRecord("wishlist", action.payload);
  yield put({ type: CREATE_WISHLIST_RED, payload: response });

  //   when realbackend we will connect
  //   let response = yield createMultipartRecord("wishlist", action.payload);
  //   yield put({ type: CREATE_WISHLIST_RED, payload: response });
}

function* getSaga() {
  let response = yield getRecord("wishlist");
  yield put({ type: GET_WISHLIST_RED, payload: response });
}

function* deleteSaga(action) {
  yield deleteRecord("wishlist", action.payload);
  yield put({ type: DELETE_WISHLIST_RED, payload: action.payload });
}

export default function* wishlistSagas() {
  yield takeEvery(CREATE_WISHLIST, createSaga);
  yield takeEvery(GET_WISHLIST, getSaga);
  yield takeEvery(DELETE_WISHLIST, deleteSaga);
}
