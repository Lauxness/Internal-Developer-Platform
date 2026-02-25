"use client";

import React from "react";
import styles from "./styles.module.css";
import HeaderDetails from "./components/HeaderDetails";

const Header = () => {
  return (
    <div className={styles.mainContainer}>
      <HeaderDetails />
    </div>
  );
};

export default Header;
