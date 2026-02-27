import React from "react";
import styles from "./styles.module.css";
const TextField = ({ placeHolder }) => {
  return (
    <input className={styles.input} type="text" placeholder={placeHolder} />
  );
};

export default TextField;
