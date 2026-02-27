"use client";
import React, { useRef, useState } from "react";
import TopHeader from "@/app/components/topHeader/TopHeader";
import globalStyle from "../../globalStyle.module.css";
import createCredStyle from "./styles.module.css";
import TopToolTip from "@/app/components/topToolTip/TopToolTip";
import TextField from "@/app/components/fields/textfield";

const Page = () => {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      console.log(file); // you can send this to backend later
    }
  };
  return (
    <div className={globalStyle.section}>
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader
            buttonText="Save"
            cancelButtonText="Cancel"
            topbarTitle="Create Credential"
            state="add"
          />
          {/* Create Crediantial Container */}
          <div className={createCredStyle.createCredContainer}>
            <TopToolTip />
            <div className={createCredStyle.inputFieldContainer}>
              {/* Project Name Input Container */}
              <div className={createCredStyle.projectName}>
                <div className={createCredStyle.label}>
                  <p className={createCredStyle.labelTxt}>Project Name</p>
                  <p className={createCredStyle.required}>*</p>
                </div>
                {/* Content */}
                <div className={createCredStyle.credInputField}>
                  <TextField placeHolder="Enter Credential Name" />
                </div>
              </div>
              {/* Upload File */}
              <div className={createCredStyle.uploadFile}>
                {/* Label */}
                <div className={createCredStyle.label}>
                  <p>Upload File</p>
                </div>

                {/* Hidden File Input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />

                {/* Custom Upload Box */}
                <div
                  className={createCredStyle.upload}
                  onClick={handleClick}
                  style={{ cursor: "pointer" }}
                >
                  {fileName ? (
                    <p>{fileName}</p>
                  ) : (
                    <>
                      <p className={createCredStyle.chooseTxt}>
                        Click to choose a file
                      </p>
                      <p className={createCredStyle.dragTxt}>
                        Drag or drop here
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
