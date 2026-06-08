import { Announcement } from "./Pages/NoticeBoard/NoticeBoard";
import { createSignal } from "solid-js";
import { Pages } from "./Pages/Pages";

export const [pinTopAnnouncment, setPinTopAnnouncement] = createSignal<
  Announcement[]
>([
  {
    num: 1,
    title: "프리모 로보틱스 홈페이지 오픈",
    date: "2026.6.1",
    description: "프리모 로보틱스 홈페이지가 6월1일자로 공식 오픈되었습니다.",
    kind: "기타",
  },
]);
export const [announcement, setAnnouncement] = createSignal<Announcement[]>([]);

export const [page, setPage] = createSignal<Pages>("main");
