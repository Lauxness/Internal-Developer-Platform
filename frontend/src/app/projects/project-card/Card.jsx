import DeleteIcon from "@/app/components/icons/delete";
import React from "react";
import styles from "./styles.module.css";

const Card = () => {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardDetails}>
        <div className={styles.list}>
          <p>Name</p>
          <p>DOKS One Cooperative Bank Backend Develop</p>
        </div>
        <div className={styles.list}>
          <p>CPU Used/Limit</p>
          <p>
            <span className={styles.used}>13500</span> /{" "}
            <span className={styles.limit}>20000</span>
          </p>
        </div>
        <div className={styles.list}>
          <p>Memory Used/Limit</p>
          <p>
            <span className={styles.used}>13500</span> /{" "}
            <span className={styles.limit}>20000</span>
          </p>
        </div>
        <div className={styles.list}>
          <p>Storage Used/Limit</p>
          <p>
            <span className={styles.used}>10000</span> /{" "}
            <span className={styles.limit}>1000000</span>
          </p>
        </div>
        <div className={styles.list}>
          <p>Date Created</p>
          <p>2025-11-07 01:43:18.313 +0000 UTC</p>
        </div>
      </div>
      <div className={styles.cardAction}>
        <DeleteIcon />
      </div>
    </div>
  );
};

export default Card;
