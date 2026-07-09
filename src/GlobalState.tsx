import { Announcement } from './Pages/NoticeBoard/NoticeBoard';
import { createSignal } from 'solid-js';
import { Pages } from './Pages/Pages';

export const [announcement, setAnnouncement] = createSignal<Announcement[]>([]);
export const [dataRoomContent, setDataRoomContent] = createSignal<
  Announcement[]
>([]);

export const [page, setPage] = createSignal<Pages>('main');
