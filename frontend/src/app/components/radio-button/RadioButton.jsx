import React from "react";
import styles from "./styles.module.css";
const RadioButton = (props) => {
  return (
    <div className={styles.container}>
      <label className={styles.radio}>
        <input type="radio" {...props} />
        <span className={styles.custom}></span>
        <span className={styles.labelText}>{props?.label}</span>
      </label>
    </div>
  );
};

export default RadioButton;
