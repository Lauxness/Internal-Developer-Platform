"use client";
import React, { useState } from "react";
import globalStyle from "@/app/globalStyle.module.css";
import TopHeader from "@/app/components/topHeader/TopHeader";
import styles from "./styles.module.css";
import variableStyles from "./variableStyles.module.css";
import AddVariableModal from "../variableModals/AddVariableModal/AddVariableModal";
import AddVolumeModal from "../variableModals/AddVolumes/AddVolumeModal";
import AddConfigMapModal from "../variableModals/AddConfigMap/AddConfigMapModal";
import LogsModal from "./LogsModal/logsModas";
import ProjectDetails from "./projectDetails";
import Settings from "./settings";
import useServicesForm from "@/app/hooks/useServicesForm";
import useIsMobile from "@/app/hooks/useIsMobile";
const AddServices = () => {
  const [triggerAddVariable, setTriggerAddVariable] = useState(false);
  const [triggerAddVolume, setTriggerAddVolume] = useState(false);
  const [triggerAddConfigMap, setTriggerAddConfigMap] = useState(false);
  const [isProjectDetails, setIsProjectDetails] = useState(true);
  const [triggerLogsModal, setTriggerLogsModal] = useState(false);
  const [isEnableIngress, setIsEnableIngress] = useState(false);
  const isMobile = useIsMobile();

  const {
    register,
    handleSubmit,
    errors,
    onSubmit,
    triggerAlert,
    disableScaling,
    disableReadiness,
    disableLiveness,
    setDisableScaling,
    setDisableReadiness,
    setDisableLiveness,
    setTriggerAlert,
    minPods,
    maxPods,
    readinessPath,
    readinessPort,
    livenessPort,
    livenessPath,
  } = useServicesForm();

  const sampleData = [
    { id: 1, key: "REQUEST_SERVICE_GRPC", value: "request-service:50053" },
    { id: 1, key: "REQUEST_SERVICE_GRPC", value: "request-service:50053" },
    { id: 1, key: "REQUEST_SERVICE_GRPC", value: "request-service:50053" },
    { id: 1, key: "REQUEST_SERVICE_GRPC", value: "request-service:50053" },
    { id: 1, key: "REQUEST_SERVICE_GRPC", value: "request-service:50053" },
    { id: 1, key: "REQUEST_SERVICE_GRPC", value: "request-service:50053" },
  ];
  return (
    <div className={globalStyle.section}>
      {triggerLogsModal && (
        <LogsModal setTriggerLogsModal={setTriggerLogsModal} />
      )}
      {triggerAddVariable && (
        <AddVariableModal setTriggerAddVariable={setTriggerAddVariable} />
      )}
      {triggerAddVolume && (
        <AddVolumeModal setTriggerAddVolume={setTriggerAddVolume} />
      )}
      {triggerAddConfigMap && (
        <AddConfigMapModal setTriggerAddConfigMap={setTriggerAddConfigMap} />
      )}
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader
            buttonText="Save"
            cancelButtonText="Cancel"
            state="view"
            topbarTitle="View Services"
            requiredButtons={["back", "title", "edit", "download"]}
            setTriggerLogsModal={setTriggerLogsModal}
          />
          <div className={styles.content}>
            <div className={styles.heading}>
              <div>
                <p
                  className={`${isProjectDetails ? styles.active : null}`}
                  onClick={() => setIsProjectDetails(true)}
                >
                  Project Details
                </p>
                <p
                  className={`${!isProjectDetails ? styles.active : null}`}
                  onClick={() => setIsProjectDetails(false)}
                >
                  Settings
                </p>
              </div>
            </div>
            <div className={styles.contentContainer}>
              <ProjectDetails
                className={`${styles.fieldsContainerCreateNew} ${!isMobile || (isProjectDetails && isMobile) ? styles.hasDisplay : styles.noDisplay}`}
                register={register}
                handleSubmit={handleSubmit}
                errors={errors}
                onSubmit={onSubmit}
                triggerAlert={triggerAlert}
                disableScaling={disableScaling}
                disableReadiness={disableReadiness}
                disableLiveness={disableLiveness}
                setDisableScaling={setDisableScaling}
                setDisableReadiness={setDisableReadiness}
                setDisableLiveness={setDisableLiveness}
                setTriggerAlert={setTriggerAlert}
                minPods={minPods}
                maxPods={maxPods}
                readinessPath={readinessPath}
                readinessPort={readinessPort}
                livenessPort={livenessPort}
                livenessPath={livenessPath}
                setIsEnableIngress={setIsEnableIngress}
                isEnableIngress={isEnableIngress}
              />
              <Settings
                className={`${variableStyles.variables} ${!isMobile || (!isProjectDetails && isMobile) ? variableStyles.hasDisplay : variableStyles.noDisplay}`}
                setTriggerAddConfigMap={setTriggerAddConfigMap}
                setTriggerAddVariable={setTriggerAddVariable}
                setTriggerAddVolume={setTriggerAddVolume}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddServices;
