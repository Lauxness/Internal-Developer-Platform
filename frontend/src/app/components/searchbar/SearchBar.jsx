import React, { useState } from "react";
import searchBarStyle from "./styles.module.css";
import SearchIcon from "../icons/search";

const SearchBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <form
      className={`${searchBarStyle.searchBarContainer} ${open ? searchBarStyle.open : ""}`}
    >
      <input
        className={searchBarStyle.input}
        type="text"
        name=""
        id=""
        placeholder="Search"
      />
      <div
        className={searchBarStyle.searchBtn}
        onClick={() => setOpen((open) => !open)}
      >
        <SearchIcon />
      </div>
    </form>
  );
};

export default SearchBar;
