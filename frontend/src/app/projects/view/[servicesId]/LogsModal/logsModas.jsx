import CloseIcon from "@/app/components/icons/close";
import React from "react";
import styles from "./styles.module.css";

const LogsModal = (props) => {
  return (
    <div className={styles.modalContainer}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.statusContainer}>
            <div>
              <p>Server Logs: gateway-api</p>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={6}
                  height={6}
                  viewBox="0 0 6 6"
                  fill="none"
                >
                  <circle
                    cx={3}
                    cy={3}
                    r={3}
                    fill="#98FA8D"
                    style={{
                      fill: "#98FA8D",
                      fillColor: "color(display-p3 0.5952 0.9819 0.5537)",
                      fillOpacity: 1,
                    }}
                  />
                </svg>
                <p>Connected</p>
              </div>
            </div>
          </div>
          <CloseIcon
            className={styles.close}
            onClick={() => props?.setTriggerLogsModal?.(false)}
          />
        </div>
        <div className={styles.logContentContainer}></div>
        <div className={styles.footer}>
          <div>
            <div className={styles.autoScroll}>
              <input type="checkbox" />
              <p>Auto Scroll</p>
            </div>
            <div className={styles.linesCount}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={18}
                height={18}
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M5.25 6L2.25 9L5.25 12M12.75 6L15.75 9L12.75 12M10.5 3L7.5 15"
                  stroke="white"
                  style={{ stroke: "white", strokeOpacity: 1 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p>124 Lines</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogsModal;
