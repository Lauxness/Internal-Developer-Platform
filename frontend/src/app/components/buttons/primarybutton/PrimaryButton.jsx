import React from "react";
import styles from "./styles.module.css";
import AddIcon from "../../icons/add";
const PrimaryButton = (props) => {
  return (
    <button className={styles.button} {...props}>
      <AddIcon width={20} height={20} />
      Add
    </button>
  );
};

export default PrimaryButton;
