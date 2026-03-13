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
          {/* Burger Button */}
          {/* <div className={styles.ellipsisBtn}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M8 12C8 13.1046 7.1046 14 6 14C4.8954 14 4 13.1046 4 12C4 10.8954 4.8954 10 6 10C7.1046 10 8 10.8954 8 12ZM14 12C14 13.1046 13.1046 14 12 14C10.8954 10 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12ZM20 12C20 13.1046 19.1046 14 18 14C16.8954 14 16 13.1046 16 12C16 10.8954 16.8954 10 18 10C19.1046 10 20 10.8954 20 12Z"
                fill="#858699"
                style={{ fillOpacity: 1 }}
              />
            </svg>
          </div> */}
        </div>

        {/* Dropdown */}
        {open && <ProfileDropdown />}
      </div>
    </>
  );
};

export default Profile;
