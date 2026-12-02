import { useMutation } from "@tanstack/react-query";
import { Logout } from "../../services/apiAuth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useLogout() {
  const navigate = useNavigate();
  const { mutate: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: () => Logout(),
    onSuccess: () => {
      toast.success("Successfully logged out");
      navigate("/login", { replace: true });
    },
    onError: () => {
      toast.error("Error logging out. Please try again");
    },
  });

  return { logout, isLoggingOut };
}
