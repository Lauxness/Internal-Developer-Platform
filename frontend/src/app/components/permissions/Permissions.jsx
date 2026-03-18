import ActionButton from "../actionButton/ActionButton";
import DeleteIcon from "../icons/delete";
import FileIcon from "../icons/file";
import editUserStyle from "./styles.module.css";
import React from "react";
import PlusIcon from "../icons/plus";

const Permissions = ({ sampleData = [] }) => {
  return (
    <>
      {/* Permissions */}
      <div className={editUserStyle.permissionsContainer}>
        <div className={editUserStyle.permissionsHeader}>
          <p>Permissions</p>
          <div className={editUserStyle.svgContainer}>
            {/* Button ni */}
            <button>
              <PlusIcon />
            </button>
          </div>
        </div>

        <div className={editUserStyle.wrapper}>
          {sampleData.length === 0 ? (
            // Default Message
            <div className={editUserStyle.permissionDefaultState}>
              <p>No permission added yet</p>
            </div>
          ) : (
            // Sampple Data(static)
            sampleData.map((perm, index) => {
              return (
                <div className={editUserStyle.permissions} key={index}>
                  <div className={editUserStyle.permissionsItem}>
                    <FileIcon />
                    <p>{perm.permission}</p>
                  </div>
                  <div className={editUserStyle.deleteBtn}>
                    <ActionButton icon={<DeleteIcon />} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
};

export default Permissions;
