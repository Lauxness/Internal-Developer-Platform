import DeleteIcon from "@/app/components/icons/delete";
import React from "react";
import styles from "./styles.module.css";

const Card = (props) => {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardDetails}>
        <div className={styles.list}>
          <p>Organization Name</p>
          <p>ProjectMoonShot Inc.</p>
        </div>
        <div className={styles.list}>
          <p>Date Created</p>
          <p>2024-10-21 08:01:30.556 +0000 UTC</p>
        </div>
      </div>
      <div className={styles.cardAction}>
        <DeleteIcon />
      </div>
    </div>
  );
};

export default Card;
