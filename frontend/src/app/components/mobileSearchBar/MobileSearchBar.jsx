import React, { useState } from "react";
import styles from "./styles.module.css";
import SearchIcon from "../icons/search";

const MobileSearchBar = (props) => {
  const [open, setOpen] = useState(false);
  return (
    <form className={`${styles.searchBarContainer} ${open ? styles.open : ""}`}>
      <input type="text" placeholder="Search" className={styles.searchBar} />
      <div
        className={styles.searchBtn}
        onClick={() => setOpen((open) => !open)}
      >
        <SearchIcon />
      </div>
    </form>
  );
};

export default MobileSearchBar;
