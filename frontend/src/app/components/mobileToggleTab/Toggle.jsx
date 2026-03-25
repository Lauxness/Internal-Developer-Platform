import React from "react";
import styles from "./styles.module.css";
import MobileSearchBar from "@/app/components/mobileSearchBar/MobileSearchBar";
import useIsMobile from "@/app/hooks/useIsMobile";
import PlusIcon from "../icons/plus";

const Toggle = ({ tabs = [], activeTab, onChange }) => {
  const isMobile = useIsMobile();

  return (
    <div className={styles.toggleContainer}>
      <div className={styles.buttonToggles}>
        {tabs.map((tab) => (
          <button
            key={tab.value}
            className={`${styles.buttonStyle} ${activeTab === tab.value ? styles.active : ""}`}
            onClick={() => onChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isMobile && activeTab === "permissions" && (
        <div className={styles.container}>
          <div className={styles.searchBar}>
            <MobileSearchBar />
          </div>

          <button>
            <PlusIcon />
          </button>
        </div>
      )}
    </div>
  );
};

export default Toggle;
