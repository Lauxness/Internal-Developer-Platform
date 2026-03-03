import React from "react";
import styles from "./styles.module.css";
const TextField = ({ placeHolder, ...props }) => {
  return (
    <input
      className={styles.input}
      type="text"
      placeholder={placeHolder}
      {...props}
    />
  );
};

export default TextField;
