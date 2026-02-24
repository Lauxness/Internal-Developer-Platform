import React from "react";
import TopHeader from "../components/topHeader/TopHeader";
import globalStyle from "../globalStyle.module.css";
const RolesPage = () => {
  return (
    <div className={globalStyle.section}>
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader buttonText="Add Role" topbarTitle="Roles" />
        </div>
      </div>
    </div>
  );
};

export default RolesPage;
