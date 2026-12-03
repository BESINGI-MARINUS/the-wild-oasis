import { useMutation } from "@tanstack/react-query";
import { signup as signUpApi } from "../../services/apiAuth";
import toast from "react-hot-toast";
import type { SignupFormValues } from "./SignupForm";

export function useSignUp() {
  const { mutate: signup, isPending: isSigningUp } = useMutation({
    mutationFn: ({ fullName, email, password }: SignupFormValues) =>
      signUpApi({ fullName, email, password }),
    onSuccess: () => {
      toast.success("Successfully signed up");
    },
    onError: () => toast.error("Error signing up. Please try again"),
  });

  return { signup, isSigningUp };
}
