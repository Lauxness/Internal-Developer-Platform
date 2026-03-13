import React, { useState } from "react";
import EllipsisIcon from "../../icons/ellipsis";
import ProfileDropdown from "./ProfileDropdown";
import styles from "./styles.module.css";
const Profile = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Profile Section */}
      <div className={styles.profileContainer} onClick={() => setOpen(!open)}>
        {/* Profile */}
        <div className={styles.profileBadge}>
          {/* Username and Role*/}
          <div className={styles.nameRole}>
            <p className={styles.userName}>JM Grills</p>
            <p className={styles.userRole}>Super Admin</p>
          </div>

          {/* User profile*/}
          <div className={styles.userImgContainer}>
            <div className={styles.userPic}></div>
            <EllipsisIcon />
          </div>
        </div>

        {/* Dropdown */}
        {open && <ProfileDropdown />}
      </div>
    </>
  );
};

export default Profile;
