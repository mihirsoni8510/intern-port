import { createClient } from "@/utils/auth-helpers/client";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function uploadFile(file: File) {
  // const supabase = await createClient();
  const supabase = createClientComponentClient();

  const { data: userData, error: userError } = await supabase.auth.getUser();

  console.log(userData, "uf");
  const user = userData.user;

  if (userError) {
    console.error("Error fetching user:", userError);
  }

  if (!user) {
    throw new Error("User not authenticated");
  }

  const fileName = `${user.id}/${file.name}`;
  const { data, error: uploadError } = await supabase.storage
    .from("document")
    .upload(fileName, file);

  if (uploadError) {
    return {
      url: null,
      error: {
        bucketError: uploadError,
      },
    };
  }

  const path = data?.path;
  const { data: PublicUrl } = supabase.storage
    .from("document")
    .getPublicUrl(path as string);

  if (PublicUrl?.publicUrl) {
    return {
      url: PublicUrl.publicUrl,
      error: null,
    };
  } else {
    return {
      url: null,
      error: {
        bucketError: null,
        PublicUrlError: new Error("Failed to retrieve public URL"),
      },
    };
  }
}
