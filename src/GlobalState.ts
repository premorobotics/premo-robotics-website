import { Announcement } from "./Pages/NoticeBoard/NoticeBoard";
import { createSignal } from "solid-js";

export const [pinTopAnnouncment, setPinTopAnnouncement] = createSignal<
  Announcement[]
>([]);
export const [announcement, setAnnouncement] = createSignal<Announcement[]>([]);
