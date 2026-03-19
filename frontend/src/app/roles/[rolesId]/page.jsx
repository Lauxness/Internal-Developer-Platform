"use client";
import React, { useState } from "react";
import TopHeader from "@/app/components/topHeader/TopHeader";
import globalStyle from "../../globalStyle.module.css";
import editRoleStyle from "./styles.module.css";
import TextField from "@/app/components/fields/textfield";
import Permissions from "@/app/components/permissions/Permissions";
import Toggle from "@/app/components/mobileToggleTab/Toggle";

const ViewRolePage = () => {
  const sampleData = [
    { permission: "organization.delete" },
    { permission: "user.create" },
    { permission: "user.list" },
    { permission: "user.update" },
    { permission: "robot.create" },
    { permission: "user.delete" },
    { permission: "robot.list" },
    { permission: "robot.delete" },
    { permission: "project.delete" },
    { permission: "project.update" },
    { permission: "service.create" },
    { permission: "service.list" },
    { permission: "service.delete" },
    { permission: "service.update" },
  ];

  const [activeTab, setActiveTab] = useState("details");
  return (
    <div className={globalStyle.section}>
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader
            buttonText=""
            topbarTitle="View"
            state="view"
            requiredButtons={["back", "title", "edit", "download"]}
          />
          <div className={editRoleStyle.editRoleContainer}>
            {/* Mobile Toggle */}
            <Toggle
              activeTab={activeTab}
              onChange={setActiveTab}
              tabs={[
                { label: "Role Details", value: "details" },
                { label: "Permissions", value: "permissions" },
              ]}
            />
            {/* Input fields Container  */}
            <div className={editRoleStyle.inputFieldContainer}>
              {/* User Details */}
              <div
                className={`${editRoleStyle.roleDetails} ${activeTab !== "details" ? editRoleStyle.hiddenMobile : ""}`}
              >
                <div className={editRoleStyle.header}>
                  <div>
                    <p>Role Details</p>
                  </div>
                </div>
                <form className={editRoleStyle.fields}>
                  <div className={editRoleStyle.inputMainContainer}>
                    <div className={editRoleStyle.inputContainer}>
                      <div className={editRoleStyle.label}>
                        <p>Name</p>
                      </div>
                      {/* Input field */}
                      <div className={editRoleStyle.inputField}>
                        {/* Static */}
                        <TextField placeHolder="organization-owner" />
                      </div>
                    </div>
                  </div>
                  {/* Full Name */}
                  <div className={editRoleStyle.inputMainContainer}>
                    <div className={editRoleStyle.inputContainer}>
                      {/* Label */}
                      <div className={editRoleStyle.label}>
                        <p>Organization ID</p>
                      </div>
                      {/* Input field */}
                      <div className={editRoleStyle.inputField}>
                        {/* Static */}
                        <TextField placeHolder="67160a5ae69144ff19aafb86" />
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              {/* Permissions */}
              <div
                className={`${editRoleStyle.userPermissions} ${activeTab !== "permissions" ? editRoleStyle.hiddenMobile : ""}`}
              >
                <div className={editRoleStyle.imanginaryDiv}></div>
                <Permissions sampleData={sampleData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRolePage;
