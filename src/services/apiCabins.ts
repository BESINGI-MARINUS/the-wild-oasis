import type { CabinType } from "../utils/types";
import supabase from "./supabase";

export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.error("Error fetching cabins:", error);
    throw new Error("Error fetching cabins");
  }

  return data;
}

export async function createEditCabin({
  cabin,
  id,
}: {
  cabin: CabinType;
  id?: string;
}) {
  const imageFile = typeof cabin.image === "string" ? null : cabin.image;
  const imageName = imageFile
    ? `${Math.random()}-${imageFile.name.replaceAll("/", "")}`
    : undefined;
  const imageUrl =
    typeof cabin.image === "string"
      ? cabin.image
      : `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/cabin-images/${imageName}`;

  // 1. Create/Edit Cabin
  const cabinData = { ...cabin, image: imageUrl };
  const { data, error } = id
    ? await supabase.from("cabins").update(cabinData).eq("id", id).select()
    : await supabase.from("cabins").insert([cabinData]).select();

  if (error) throw new Error(`Error ${id ? "updating" : "creating"} cabin`);

  // 2. Upload image to supabase storage
  if (imageFile && imageName) {
    const { error: StorageError } = await supabase.storage
      .from("cabin-images")
      .upload(imageName, imageFile);

    // 3. Delete the cabin if the image upload fails
    if (StorageError) {
      console.log(StorageError);
      if (!id) await supabase.from("cabins").delete().eq("id", data[0].id);
      throw new Error("Error uploading image so cabin was not created");
    }
  }

  return data;
}

export async function deleteCabin(id: string) {
  const { data, error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.error("Error deleting cabin:", error);
    throw new Error("Error deleting cabin");
  }

  return data;
}
