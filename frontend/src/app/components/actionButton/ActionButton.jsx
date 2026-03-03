import React from "react";
import styles from "./styles.module.css";

const ActionButton = ({ icon }) => {
  return <button className={styles.iconButton}>{icon}</button>;
};

export default ActionButton;
