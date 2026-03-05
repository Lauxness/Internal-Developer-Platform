import React from "react";
import styles from "./styles.module.css";
import AddIcon from "../../icons/add";
const PrimaryButton = (props) => {
  return (
    <button className={styles.button} {...props} type="submit">
      {props?.icon}
      {props.text}
    </button>
  );
};

export default PrimaryButton;
