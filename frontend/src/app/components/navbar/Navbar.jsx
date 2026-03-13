"use client";

import React from "react";
import styles from "./styles.module.css";
import NavLeft from "./navleft/Header";
import NavRight from "./navright/Profile";

const Navbar = () => {
  return (
    <div className={styles.mainContainer}>
      <NavLeft />
      <NavRight />
    </div>
  );
};

export default Navbar;
