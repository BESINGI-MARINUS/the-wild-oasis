import { ArrowRightEndOnRectangleIcon } from "@heroicons/react/16/solid";
import ButtonIcon from "../../ui/ButtonIcon";
import { useLogout } from "./useLogout";

function Logout() {
  const { logout, isLoggingOut } = useLogout();

  return (
    <ButtonIcon onClick={logout} disabled={isLoggingOut}>
      <ArrowRightEndOnRectangleIcon />
    </ButtonIcon>
  );
}

export default Logout;
