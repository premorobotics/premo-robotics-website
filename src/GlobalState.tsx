import { Announcement } from "./Pages/NoticeBoard/NoticeBoard";
import { createSignal } from "solid-js";
import { Pages } from "./Pages/Pages";

export const [pinTopAnnouncment, setPinTopAnnouncement] = createSignal<
  Announcement[]
>([]);
export const [announcement, setAnnouncement] = createSignal<Announcement[]>([]);

export const [page, setPage] = createSignal<Pages>("main");
