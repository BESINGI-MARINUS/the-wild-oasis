import type { SignupFormValues } from "../features/authentication/SignupForm";
import supabase from "./supabase";

export async function signup({
  fullName,
  email,
  password,
  avatar,
}: SignupFormValues) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: avatar || "",
      },
    },
  });

  if (error) throw new Error(error.message);

  return { data };
}

export async function login({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function getCurrentUser() {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return null;

  const { data, error } = await supabase.auth.getUser();
  if (error) throw new Error(error.message);

  return data?.user;
}

export async function Logout() {
  const { error } = await supabase.auth.signOut();

  if (error) throw new Error(error.message);
}

type UpdateCurrentUserArgs = {
  fullName?: string;
  password?: string;
  avatar?: File | null;
};

export async function updateCurrentUser({
  fullName,
  password,
  avatar,
}: UpdateCurrentUserArgs) {
  const userData: { password?: string; data?: { fullName: string } } = {};
  if (password) userData.password = password;
  if (fullName) userData.data = { fullName };

  // 1. Update current user data
  const { data, error } = await supabase.auth.updateUser(userData);
  if (error) throw new Error(error.message);
  if (!avatar) return data;

  // 2. Upload avatar to supabase
  const filename = `avatar-${data.user.id}-${Math.random()}`;
  const { error: storageError } = await supabase.storage
    .from("avatars")
    .upload(filename, avatar);
  if (storageError) throw new Error(storageError.message);

  // 3. Update user avatar
  const { data: updatedUser, error: updateError } =
    await supabase.auth.updateUser({
      data: {
        avatar: `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/avatars/${filename}`,
      },
    });
  if (updateError) throw new Error(updateError.message);

  return updatedUser;
}

// https://supabase.com/dashboard/project/ttdiyefqtwjsbqqbnqhi/storage/files/buckets/avatars?preview=IMG_20220422_221409_513_063534.jpg

// https://ttdiyefqtwjsbqqbnqhi.supabase.co/storage/v1/object/public/avatars/IMG_20220422_221409_513_063534.jpg
