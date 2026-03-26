import { useRouter } from "next/navigation";

export default function useNavigations(setTriggerDropDown) {
  const router = useRouter();

  const handleNav = (path) => {
    if (setTriggerDropDown) {
      setTriggerDropDown(false);
    }
    router.push(path);
  };

  return {
    navToHome: () => handleNav("/home"),
    navToAgents: () => handleNav("/agents"),
    navToCredentials: () => handleNav("/credentials"),
    navToProject: () => handleNav("/projects"),
    navToRoles: () => handleNav("/roles"),
    navToOrganization: () => handleNav("/organization"),
    navToUsers: () => handleNav("/users"),
  };
}
