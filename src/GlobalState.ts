import { Announcement } from "./Pages/NoticeBoard/NoticeBoard";
import { createSignal } from "solid-js";
import { Pages } from "./App";

export const [pinTopAnnouncment, setPinTopAnnouncement] = createSignal<
  Announcement[]
>([]);
export const [announcement, setAnnouncement] = createSignal<Announcement[]>([]);

export const [page, setPage] = createSignal<Pages>(Pages.Main);
