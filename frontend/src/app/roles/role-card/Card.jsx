import DeleteIcon from "@/app/components/icons/delete";
import React from "react";
import styles from "./styles.module.css";

const Card = (props) => {
  return (
    <div className={styles.cardContainer} {...props}>
      <div className={styles.cardDetails}>
        <div className={styles.list}>
          <p>Name</p>
          <p>{props?.role?.name}</p>
        </div>
        <div className={styles.list}>
          <p>Organization ID</p>
          <p>{props?.role?.orgId}</p>
        </div>
        <div className={styles.list}>
          <p>Permissions</p>
          <p>{props?.role?.permissions}</p>
        </div>
      </div>
      <div className={styles.cardAction}>
        <DeleteIcon />
      </div>
    </div>
  );
};

export default Card;
