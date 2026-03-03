import React from "react";
import TopHeader from "@/app/components/topHeader/TopHeader";
import globalStyle from "../../globalStyle.module.css";
import editRoleStyle from "./styles.module.css";
import TextField from "@/app/components/fields/textfield";
import ActionButton from "@/app/components/actionButton/ActionButton";
import DeleteIcon from "@/app/components/icons/delete";
import FileIcon from "@/app/components/icons/file";

const page = () => {
  const sampleData = [
    { permission: "organization.delete" },
    { permission: "user.create" },
    { permission: "user.list" },
    { permission: "user.update" },
    { permission: "robot.create" },
    { permission: "user.delete" },
    { permission: "robot.list" },
    // { permission: "robot.delete" },
    // { permission: "project.delete" },
    // { permission: "project.update" },
    // { permission: "service.create" },
    // { permission: "service.list" },
    // { permission: "service.delete" },
    // { permission: "service.update" },
  ];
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
          <div className={editRoleStyle.addRoleContainer}>
            {/* Input fields Container  */}
            <div className={editRoleStyle.inputFieldContainer}>
              {/* User Details */}
              <div className={editRoleStyle.userDetails}>
                {/* Header */}
                <div className={editRoleStyle.header}>
                  <div>
                    <p>Role Details</p>
                  </div>
                </div>
                {/* Input fields */}
                <form className={editRoleStyle.fields}>
                  {/* Email */}
                  <div className={editRoleStyle.inputMainContainer}>
                    <div className={editRoleStyle.inputContainer}>
                      {/* Label */}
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
              <div className={editRoleStyle.userPermissions}>
                {/* Add permissions */}
                <div className={editRoleStyle.permissionsContainer}>
                  {/* Header */}
                  <div className={editRoleStyle.permissionsHeader}>
                    <p>Permissions</p>
                    <div className={editRoleStyle.svgContainer}>
                      <div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={24}
                          height={24}
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M12 5.29199V18.7087"
                            stroke="#333649"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.29102 12H18.7077"
                            stroke="#333649"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* State text (static) */}
                  {sampleData.map((perm, index) => {
                    return (
                      <div className={editRoleStyle.permissions} key={index}>
                        <div className={editRoleStyle.permissionsItem}>
                          <FileIcon />
                          <p>{perm.permission}</p>
                        </div>

                        <div className={editRoleStyle.deleteBtn}>
                          <ActionButton icon={<DeleteIcon />} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
