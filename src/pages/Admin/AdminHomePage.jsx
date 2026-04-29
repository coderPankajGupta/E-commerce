import React from "react";
import Sidebar from "../../components/Sidebar";
import Breadcrum from "../../components/Breadcrum";
import Profile from "../../components/Profile";

export default function AdminHomePage() {
  return (
    <>
      <Breadcrum title="Admin" />
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <Profile title='Admin Profile'/>
          </div>
        </div>
      </div>
    </>
  );
}
