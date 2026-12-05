import { ArrowRightEndOnRectangleIcon } from "@heroicons/react/24/outline";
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
