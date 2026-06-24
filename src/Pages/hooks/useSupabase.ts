const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY: string = import.meta.env.VITE_SUPABASE_ANON_KEY;
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
export async function generateFileDownloadLink(
  file: File,
): Promise<string | null> {
  const fileExtension = file.name.split(".").pop();
  const uuid = crypto.randomUUID();
  const filePath = `dataRoom/${Date.now()}/${uuid}.${fileExtension}`;
  const upload = await supabase.storage
    .from("data-room")
    .upload(filePath, file);

  if (upload.error) {
    console.error("업로드 실패:", upload.error.message);
    return null;
  }

  const { data: publicUrlData } = supabase.storage
    .from("data-room")
    .getPublicUrl(filePath);

  const fileUrl: string = publicUrlData.publicUrl;
  return fileUrl;
}
