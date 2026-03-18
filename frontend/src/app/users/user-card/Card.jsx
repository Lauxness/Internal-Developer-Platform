import DeleteIcon from "@/app/components/icons/delete";
import React from "react";
import styles from "./styles.module.css";

const Card = (props) => {
  return (
    <div className={styles.cardContainer} {...props}>
      <div className={styles.cardDetails}>
        <div className={styles.list}>
          <p>Email</p>
          <p>{props?.user?.email}</p>
        </div>
        <div className={styles.list}>
          <p>Full Name</p>
          <p>{props?.user?.fullName}</p>
        </div>
        <div className={styles.list}>
          <p>Date Created</p>
          <p>{props?.user?.createdAt}</p>
        </div>
      </div>
      <div className={styles.cardAction}>
        <DeleteIcon />
      </div>
    </div>
  );
};

export default Card;
