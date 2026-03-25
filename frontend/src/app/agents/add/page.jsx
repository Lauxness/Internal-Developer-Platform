"use client";
import React, { useState } from "react";
import TextField from "@/app/components/fields/textfield";
import TopHeader from "@/app/components/topHeader/TopHeader";
import TopToolTip from "@/app/components/topToolTip/TopToolTip";
import globalStyle from "../../globalStyle.module.css";
import createAgentStyle from "./styles.module.css";
import Prompts from "@/app/components/prompts/Prompts";
import useAgentForm from "@/app/hooks/useAgentForm";
import Alert from "@/app/components/alerts/Alert";
import Checkbox from "@/app/components/customCheckbox/Checkbox";
import useIsMobile from "@/app/hooks/useIsMobile";

const AddAgentPage = () => {
  const [useVpn, setUseVpn] = useState(false);
  const [enableLoki, setEnableLoki] = useState(false);
  const isMobile = useIsMobile();
  const {
    register,
    handleSubmit,
    errors,
    onSubmit,
    triggerAlert,
    setTriggerAlert,
  } = useAgentForm();

  return (
    <div className={globalStyle.section}>
      {triggerAlert && (
        <Alert
          setTriggerAlert={setTriggerAlert}
          onClick={() => setEditState(true)}
          title="Create New Agent"
        />
      )}
      <div className={globalStyle.mainContainer}>
        <div className={globalStyle.container}>
          <TopHeader
            buttonText="Save"
            cancelButtonText="Cancel"
            topbarTitle="Create New Agent"
            state="add"
            requiredButtons={["title", "save"]}
          />
          {isMobile ? "" : <TopToolTip />}
          {/* Create agent Container */}
          <form
            className={createAgentStyle.formContainer}
            id="form"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className={createAgentStyle.createAgentContainer}>
              <div className={createAgentStyle.inputMainContainer}>
                {/* AGENT FORM */}
                <div className={createAgentStyle.headerContainer}>
                  <div className={createAgentStyle.headerTxt}>
                    {isMobile ? "" : <p>Agent Details</p>}
                  </div>
                </div>
                <div className={createAgentStyle.inputContainer}>
                  <div className={createAgentStyle.labelContainer}>
                    <p>Agent Name</p>
                    <p className={createAgentStyle.required}>*</p>
                  </div>
                  <TextField
                    placeHolder="Enter agent name"
                    {...register("agentName", { required: true })}
                    hasError={!!errors.agentName}
                  />
                  <Prompts show={false} />
                </div>
                <div className={createAgentStyle.inputContainer}>
                  <div className={createAgentStyle.labelContainer}>
                    <p>Kubernetes API Proxy Name</p>
                    <p className={createAgentStyle.required}>*</p>
                  </div>
                  <TextField
                    placeHolder="Enter proxy name"
                    {...register("proxyName", { required: true })}
                    hasError={!!errors.proxyName}
                  />
                  <Prompts show={false} />
                </div>
                <Checkbox
                  checked={useVpn}
                  onChange={(e) => setUseVpn(e.target.checked)}
                  label="Use Tailscale VPN"
                  description={
                    <>
                      Enable Tailscale for secure private networking. When
                      enabled, <br />
                      the endpoint will be automatically resolved from
                      Tailscale.
                    </>
                  }
                />
                {useVpn ? (
                  <>
                    <div className={createAgentStyle.inputContainer}>
                      <div className={createAgentStyle.labelContainer}>
                        <p>Tailscale Device Prefix</p>
                        <p className={createAgentStyle.required}>*</p>
                      </div>
                      <TextField
                        placeHolder="doks-onecbdev-agent"
                        {...register("agentEndpoint", { required: true })}
                        hasError={!!errors.agentEndpoint}
                      />
                      <Prompts show={false} />
                    </div>

                    <div className={createAgentStyle.inputContainer}>
                      <div className={createAgentStyle.labelContainer}>
                        <p>Tailscale Port</p>
                        <p className={createAgentStyle.required}>*</p>
                      </div>
                      <TextField
                        placeHolder="6969"
                        {...register("agentEndpoint", { required: true })}
                        hasError={!!errors.agentEndpoint}
                      />
                      <Prompts show={false} />
                    </div>
                  </>
                ) : (
                  <div className={createAgentStyle.agentInputContainer}>
                    <div className={createAgentStyle.labelContainer}>
                      <p>Agent Endpoint</p>
                      <p className={createAgentStyle.required}>*</p>
                    </div>
                    <TextField
                      placeHolder="e.g., http://agent-01.example.com:8080"
                      {...register("agentEndpoint", { required: true })}
                      hasError={!!errors.agentEndpoint}
                    />
                    <Prompts show={false} />
                  </div>
                )}
              </div>

              <div className={createAgentStyle.lokiContainer}>
                {/* Header */}
                <div className={createAgentStyle.headerContainer}>
                  <div className={createAgentStyle.headerTxt}>
                    <p>Loki Integration (Optional)</p>
                  </div>
                </div>
                <Checkbox
                  checked={enableLoki}
                  onChange={(e) => setEnableLoki(e.target.checked)}
                  label="Enable Loki Logging"
                  description="Configure Loki for centralized logging and log streaming."
                />

                {enableLoki && (
                  <>
                    <div className={createAgentStyle.inputContainer}>
                      <div className={createAgentStyle.labelContainer}>
                        <p>Loki Endpoint</p>
                        {/* <p className={createAgentStyle.required}>*</p> */}
                      </div>
                      <TextField
                        placeHolder="https://loki.project-moonshot.com/"
                        {...register("endpoint", { required: true })}
                        hasError={!!errors.endpoint}
                      />
                      <Prompts show={false} />
                    </div>
                    <div className={createAgentStyle.inputContainer}>
                      <div className={createAgentStyle.labelContainer}>
                        <p>Tenant Name</p>
                        {/* <p className={createAgentStyle.required}>*</p> */}
                      </div>
                      <TextField
                        placeHolder="doks-dev"
                        {...register("tenantName", { required: true })}
                        hasError={!!errors.tenantName}
                      />
                      <Prompts show={false} />
                    </div>
                    <div className={createAgentStyle.inputContainer}>
                      <div className={createAgentStyle.labelContainer}>
                        <p>Password</p>
                        {/* <p className={createAgentStyle.required}>*</p> */}
                      </div>
                      <TextField
                        placeHolder="Enter Password"
                        {...register("password", { required: true })}
                        hasError={!!errors.password}
                      />
                      <Prompts show={false} />
                    </div>
                  </>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddAgentPage;
