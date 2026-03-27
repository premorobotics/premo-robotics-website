import { createSignal, For, Show } from "solid-js";
import { PasswordModal } from "./PasswordModal";
import { Dialog, useDialog } from "@ark-ui/solid";
import { WriteModal } from "./WriteModal";
import { ViewModal } from "./ViewModal";
import { Portal } from "solid-js/web";
import {
  setPinTopAnnouncement,
  pinTopAnnouncment,
  announcement,
  setAnnouncement,
} from "../../GlobalState";

export type Announcement = {
  num: number;
  title: string;
  description: string;
  kind: string;
  date: string;
};

export function NoticeBoard() {
  const [showPasswordModal, setShowPasswordModal] =
    createSignal<boolean>(false);
  const [showWriteModal, setShowWriteModal] = createSignal<boolean>(false);
  const [showAdminDialog, setShowAdminDialog] = createSignal<boolean>(false);

  const ITEMS_PER_PAGE = 8;

  const [selectedPage, setSelectedPage] = createSignal<number>(0);
  const [render, setRender] = createSignal<boolean>(true);

  return (
    <section id="notice">
      <div class="notice-header-row">
        <div class="notice-header-left">
          <p class="section-label ">Notice Board</p>
          <h2 class="section-title ">주주총회 공지사항</h2>
          <div class="divider "></div>
          <p class="section-sub ">
            주식회사 프리모 로보틱스의 주주총회 관련 공식 공지사항입니다.
          </p>
        </div>
        <Dialog.Root
          open={showAdminDialog()}
          onOpenChange={(e) => {
            setShowAdminDialog(e.open);
            if (e.open) {
              if (showWriteModal()) {
                setShowWriteModal(false);
              }
              setShowPasswordModal(true);
            }
          }}
        >
          <Dialog.Trigger style={{ "border-width": "0px" }}>
            <button class="admin-btn ">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              관리자 공지 등록
            </button>
          </Dialog.Trigger>
          <Dialog.Backdrop>
            <Dialog.Positioner>
              <Dialog.Content style={{ padding: "2rem" }}>
                <Show when={showPasswordModal()}>
                  <PasswordModal
                    onClose={() => setShowPasswordModal(false)}
                    onVerify={() => {
                      setShowPasswordModal(false);
                      setShowWriteModal(true);
                    }}
                  />
                </Show>
                <Show when={showWriteModal()}>
                  <WriteModal
                    onClose={() => {
                      setShowWriteModal(false);
                      setShowAdminDialog(false);
                    }}
                    onSubmit={(title, description, date, kind, isPinTop) => {
                      setRender(false);

                      if (isPinTop) {
                        setPinTopAnnouncement((prev) => [
                          {
                            num: prev.length + announcement().length + 1,
                            title: title,
                            description: description,
                            date: date,
                            kind: kind,
                          },
                          ...prev,
                        ]);
                      } else {
                        setAnnouncement((prev) => [
                          {
                            num: prev.length + pinTopAnnouncment().length + 1,
                            title: title,
                            description: description,
                            date: date,
                            kind: kind,
                          },
                          ...prev,
                        ]);
                      }
                      setShowWriteModal(false);
                      setShowAdminDialog(false);
                      setRender(true);
                    }}
                  />
                </Show>
              </Dialog.Content>
            </Dialog.Positioner>
          </Dialog.Backdrop>
        </Dialog.Root>
      </div>

      <div class="notice-table-wrap ">
        <table class="notice-table">
          <thead>
            <tr>
              <th>번호</th>
              <th>분류</th>
              <th>제목</th>
              <th>작성일</th>
            </tr>
          </thead>
          <tbody id="notice-tbody">
            <Show
              when={pinTopAnnouncment().length + announcement().length !== 0}
              fallback={
                <tr>
                  <td colSpan={4}>
                    <div class="notice-empty">등록된 공지사항이 없습니다.</div>
                  </td>
                </tr>
              }
            >
              <Show when={render()}>
                <For
                  each={Array.from(
                    { length: ITEMS_PER_PAGE },
                    (_, i) => selectedPage() * ITEMS_PER_PAGE + i,
                  )}
                >
                  {(itemIndex) => {
                    if (![...pinTopAnnouncment(), ...announcement()][itemIndex])
                      return;
                    else {
                      const pinTopAnnouncmentLength =
                        pinTopAnnouncment().length;
                      const viewModalDialog = useDialog();

                      return (
                        <>
                          <tr
                            onClick={() => {
                              viewModalDialog().setOpen(true);
                            }}
                            class={
                              itemIndex < pinTopAnnouncmentLength
                                ? "pinned"
                                : ""
                            }
                          >
                            <td>
                              {
                                [...pinTopAnnouncment(), ...announcement()][
                                  itemIndex
                                ].num
                              }
                            </td>
                            <td>
                              <span class="notice-cat-badge">
                                {
                                  [...pinTopAnnouncment(), ...announcement()][
                                    itemIndex
                                  ].kind
                                }
                              </span>
                            </td>
                            <td>
                              <div class="notice-title-cell">
                                <span class="notice-title-text">
                                  {
                                    [...pinTopAnnouncment(), ...announcement()][
                                      itemIndex
                                    ].title
                                  }
                                </span>
                              </div>
                            </td>
                            <td>
                              <span class="notice-date">
                                {
                                  [...pinTopAnnouncment(), ...announcement()][
                                    itemIndex
                                  ].date
                                }
                              </span>
                            </td>
                          </tr>
                          <Dialog.RootProvider value={viewModalDialog}>
                            <Portal>
                              <Dialog.Backdrop>
                                <Dialog.Positioner>
                                  <Dialog.Content style={{ padding: "2rem" }}>
                                    <ViewModal
                                      title={
                                        [
                                          ...pinTopAnnouncment(),
                                          ...announcement(),
                                        ][itemIndex].title
                                      }
                                      description={
                                        [
                                          ...pinTopAnnouncment(),
                                          ...announcement(),
                                        ][itemIndex].description
                                      }
                                      kind={
                                        [
                                          ...pinTopAnnouncment(),
                                          ...announcement(),
                                        ][itemIndex].kind
                                      }
                                      date={
                                        [
                                          ...pinTopAnnouncment(),
                                          ...announcement(),
                                        ][itemIndex].date
                                      }
                                    />
                                  </Dialog.Content>
                                </Dialog.Positioner>
                              </Dialog.Backdrop>
                            </Portal>
                          </Dialog.RootProvider>
                        </>
                      );
                    }
                  }}
                </For>
              </Show>
            </Show>
          </tbody>
        </table>
      </div>

      <div class="notice-pagination" id="notice-pagination"></div>
    </section>
  );
}
