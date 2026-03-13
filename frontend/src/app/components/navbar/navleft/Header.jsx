import React, { useState } from "react";
import HeaderDropdown from "./HeaderDropdown";
import styles from "./styles.module.css";

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Organization Header */}
      <div className={styles.organizationContainer}>
        <div className={styles.orgContainer}>
          {/* Logo */}
          <div className={styles.orgLogo}></div>
          <div className={styles.orgName}>
            <p>Organization</p>
            <div className={styles.dropdownContainer}>
              {/* Dropdown Menu*/}
              {open && <HeaderDropdown />}

              {/* Toggle Button */}
              <div
                className={styles.dropdownBtn}
                onClick={() => setOpen(!open)}
              >
                <p>Project Moonshot Inc.</p>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M1.03906 3.51953L6.00031 8.48083L10.9616 3.51953"
                      stroke="#969AF9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
