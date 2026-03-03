import React from "react";
import TopHeader from "@/app/components/topHeader/TopHeader";
import globalStyle from "../../globalStyle.module.css";
import addUserStyle from "./styles.module.css";
import TextField from "@/app/components/fields/textfield";
import SelectField from "@/app/components/select/SelectField";
import Permissions from "@/app/components/permissions/Permissions";
const page = () => {
  return (
    <div className={globalStyle.section}>
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader
            buttonText="Save"
            cancelButtonText="Cancel"
            topbarTitle="Add User"
            state="add"
            requiredButtons={["title", "save"]}
          />
          <div className={addUserStyle.addUserContainer}>
            {/* Input fields Container  */}
            <div className={addUserStyle.inputFieldContainer}>
              {/* User Details */}
              <div className={addUserStyle.userDetails}>
                {/* Header */}
                <div className={addUserStyle.header}>
                  <div>
                    <p>User Details</p>
                  </div>
                </div>
                {/* Input fields */}
                <form className={addUserStyle.fields}>
                  {/* Role and Dropdown */}
                  <SelectField
                    label="Select Role"
                    options={[
                      { label: "Option", value: "Option" },
                      { label: "Option 1", value: "Option 1" },
                      { label: "Option 2", value: "Option 2" },
                    ]}
                  />
                  {/* Email */}
                  <div className={addUserStyle.inputMainContainer}>
                    <div className={addUserStyle.inputContainer}>
                      {/* Label */}
                      <div className={addUserStyle.label}>
                        <p>Email</p>
                      </div>
                      {/* Input field */}
                      <div className={addUserStyle.inputField}>
                        <TextField placeHolder="Enter email" />
                      </div>
                    </div>
                  </div>
                  {/* Full Name */}
                  <div className={addUserStyle.inputMainContainer}>
                    <div className={addUserStyle.inputContainer}>
                      {/* Label */}
                      <div className={addUserStyle.label}>
                        <p>Full Name</p>
                      </div>
                      {/* Input field */}
                      <div className={addUserStyle.inputField}>
                        <TextField placeHolder="Enter full name" />
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              {/* Permissions */}
              <Permissions />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
