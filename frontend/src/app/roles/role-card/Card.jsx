import DeleteIcon from "@/app/components/icons/delete";
import React from "react";

const Card = (props) => {
  return (
    <div className={styles.cardContainer} {...props}>
      <div className={styles.cardDetails}>
        <div className={styles.list}>
          <p>Name</p>
          <p>{props?.user?.email}</p>
        </div>
        <div className={styles.list}>
          <p>Organization ID</p>
          <p>{props?.user?.fullName}</p>
        </div>
        <div className={styles.list}>
          <p>Permissions</p>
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
