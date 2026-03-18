import { useRouter } from "next/navigation";
const useNavigations = () => {
  const router = useRouter();
  const navToHome = () => {
    router.push("/home");
  };
  const navToOrganization = () => {
    router.push("/organization");
  };
  const navToProject = () => {
    router.push("/projects");
  };
  const navToUsers = () => {
    router.push("/users");
  };
  const navToRoles = () => {
    router.push("/roles");
  };
  const navToCredentials = () => {
    router.push("/credentials");
  };
  const navToAgents = () => {
    router.push("/agents");
  };

  return {
    navToHome,
    navToAgents,
    navToCredentials,
    navToOrganization,
    navToProject,
    navToRoles,
    navToUsers,
  };
};
export default useNavigations;
