import { Announcement } from "../NoticeBoard/NoticeBoard";
const backendServer: string = import.meta.env.VITE_BACKEND_SERVER;
const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY: string = import.meta.env.VITE_SUPABASE_ANON_KEY;
import { createClient } from "@supabase/supabase-js";

export async function fetchNotices(): Promise<Announcement[]> {
  try {
    const response = await fetch(`${backendServer}/api/notice`);
    if (!response.ok) {
      return Promise.reject("서버 응답에 문제가 있습니다.");
    }

    const data = await response.json();
    if (Array.isArray(data)) {
      const result: Announcement[] = data.map((row) => {
        return {
          title:
            "title" in row && typeof row.title === "string" ? row.title : "",
          content:
            "content" in row && typeof row.content === "string"
              ? row.content
              : "",
          date: "date" in row && typeof row.date === "string" ? row.date : "",
          num: "num" in row && typeof row.num === "number" ? row.num : NaN,
          kind: "kind" in row && typeof row.kind === "string" ? row.kind : "",
          isPinned:
            "isPinned" in row && typeof row.isPinned === "number"
              ? row.isPinned === 1
              : false,
          fileName:
            "fileName" in row && typeof row.fileName === "string"
              ? row.fileName
              : undefined,
          fileUrl:
            "fileUrl" in row && typeof row.fileUrl === "string"
              ? row.fileUrl
              : undefined,
        };
      });
      return Promise.resolve(result);
    }
    return Promise.reject();
  } catch (error) {
    return Promise.reject(error);
  }
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
async function generateFileDownloadLink(file: File): Promise<string | null> {
  const originalName = file.name;
  const filePath = `notice/${Date.now()}/${originalName}`;
  const upload = await supabase.storage
    .from("notice-files")
    .upload(filePath, file);

  if (upload.error) {
    console.error("업로드 실패:", upload.error.message);
    return null;
  }

  const { data: publicUrlData } = supabase.storage
    .from("notice-files")
    .getPublicUrl(filePath);

  const fileUrl: string = publicUrlData.publicUrl;
  return fileUrl;
}

export async function saveNotice(notice: Announcement, file?: File) {
  try {
    let newNotice: Announcement = notice;
    if (file) {
      const originalName = file.name;
      const downloadLink = await generateFileDownloadLink(file);
      if (typeof downloadLink === "string" && originalName.length > 0) {
        newNotice = {
          ...newNotice,
          fileName: originalName,
          fileUrl: downloadLink,
        };
      }
    }

    console.log("newNotice", newNotice);

    const response = await fetch(`${backendServer}/api/notice`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newNotice),
    });

    const result = await response.json();

    if (result.success) {
      alert("성공적으로 저장되었습니다!");
    } else {
      alert("저장 실패: " + result.error);
    }
  } catch (error) {
    console.error("통신 에러:", error);
  }
}
