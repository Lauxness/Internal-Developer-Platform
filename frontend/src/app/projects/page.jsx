import React from "react";
import TopHeader from "../components/topHeader/TopHeader";
import globalStyle from "../globalStyle.module.css";
const ProjectsPage = () => {
  return (
    <div className={globalStyle.section}>
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader buttonText="Create Project" topbarTitle="Project" />
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
