import React from "react";
import TopHeader from "../components/topHeader/TopHeader";
import globalStyle from "../globalStyle.module.css";
const UsersPage = () => {
  return (
    <div className={globalStyle.section}>
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader buttonText="Add User" topbarTitle="Users" />
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
