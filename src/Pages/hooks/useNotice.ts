import { Announcement } from "../NoticeBoard/NoticeBoard";
const backendServer: string = import.meta.env.VITE_BACKEND_SERVER;

export async function fetchNotices(): Promise<Announcement[]> {
  try {
    const response = await fetch(`${backendServer}/api/notice`);
    if (!response.ok) {
      return Promise.reject("서버 응답에 문제가 있습니다.");
    }

    const data = await response.json();
    console.log(data);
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
        };
      });
      return Promise.resolve(result);
    }
    return Promise.reject();
  } catch (error) {
    return Promise.reject(error);
  }
}

export async function saveNotice(notice: Announcement) {
  try {
    const response = await fetch(`${backendServer}/api/notice`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(notice),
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
