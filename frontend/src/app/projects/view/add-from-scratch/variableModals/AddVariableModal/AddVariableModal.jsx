import React from "react";
import styles from "./styles.module.css";
import CloseIcon from "@/app/components/icons/close";
import TextField from "@/app/components/fields/textfield";
const AddConfigMapModal = () => {
  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <p>Environment Variables</p>
          <CloseIcon />
        </div>
        <div className={styles.contentContainer}>
          <div>
            <div className={styles.contentHeader}>
              <div>
                <p>Generic</p>
              </div>
              <div>
                <p>Generic</p>
              </div>
            </div>
            <div className={styles.fieldContainer}>
              <div className={styles.fields}>
                <div>
                  <div>
                    <div>
                      <p>Key</p>
                      <TextField placeHolder="Enter variable key" />
                    </div>
                    <div>
                      <p>Value</p>
                      <TextField placeHolder="Enter" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AddConfigMapModal;
