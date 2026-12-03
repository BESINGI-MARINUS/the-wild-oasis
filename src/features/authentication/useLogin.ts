import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogin() {
  const navigate = useNavigate();
  const queryCLient = useQueryClient();
  const { mutate: login, isPending: isLoggingIn } = useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      await loginApi({ email, password });
    },
    onSuccess: (user) => {
      queryCLient.setQueryData(["user"], user);
      navigate("/", { replace: true });
    },
    onError: (error) => {
      console.log(error);
      toast.error("Invalid email or password");
    },
  });

  return { login, isLoggingIn };
}
