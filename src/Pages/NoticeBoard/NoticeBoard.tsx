import { createSignal, For, onMount, Show } from "solid-js";
import { PasswordModal } from "../../Components/PasswordModal";
import { Dialog, useDialog } from "@ark-ui/solid";
import { WriteModal } from "../../Components/WriteModal";
import { ViewModal } from "../../Components/ViewModal";
import { Portal } from "solid-js/web";
import { announcement, setAnnouncement } from "../../GlobalState";
import { fetchNotices, saveNotice } from "../hooks/useNotice";

export type Announcement = {
  num: number;
  title: string;
  content: string;
  kind: string;
  date: string;
  isPinned: boolean;
  fileName?: string;
  fileUrl?: string;
};

export function NoticeBoard() {
  const [showPasswordModal, setShowPasswordModal] =
    createSignal<boolean>(false);
  const [showWriteModal, setShowWriteModal] = createSignal<boolean>(false);
  const [showAdminDialog, setShowAdminDialog] = createSignal<boolean>(false);

  const ITEMS_PER_PAGE = 8;

  const [selectedPage, setSelectedPage] = createSignal<number>(0);
  const [render, setRender] = createSignal<boolean>(true);

  onMount(async () => {
    const noticeDataBase = await fetchNotices();
    setAnnouncement(noticeDataBase);
  });

  return (
    <section id="notice">
      <div class="notice-header-row">
        <div class="notice-header-left">
          <p class="section-label ">Notice Board</p>
          <h2 class="section-title ">공지사항</h2>
          <div class="divider "></div>
          <p class="section-sub ">주식회사 프리모 로보틱스의 공지사항입니다.</p>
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
                    modalTitle="공지사항 등록"
                    modalSub="프리모 로보틱스 공식 공지를 작성합니다."
                    kindOptions={[
                      "주주총회",
                      "임시주주총회",
                      "배당공지",
                      "공시",
                      "기타",
                    ]}
                    onClose={() => {
                      setShowWriteModal(false);
                      setShowAdminDialog(false);
                    }}
                    onSubmit={async (
                      title,
                      description,
                      date,
                      kind,
                      isPinTop,
                      file,
                    ) => {
                      setRender(false);
                      const newNotice: Announcement = {
                        num: announcement().length + 1,
                        title: title,
                        content: description,
                        date: date,
                        kind: kind,
                        isPinned: isPinTop,
                      };
                      await saveNotice(newNotice, file);
                      const notice = await fetchNotices();
                      setAnnouncement(notice);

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
              when={announcement().length !== 0}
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
                    if (
                      ![
                        ...announcement().filter(
                          (context) => context.isPinned === true,
                        ),
                        ...announcement().filter(
                          (context) => context.isPinned === false,
                        ),
                      ][itemIndex]
                    )
                      return;
                    else {
                      const pinTopAnnouncment = announcement().filter(
                        (context) => context.isPinned === true,
                      );
                      const belowAnnouncment = announcement().filter(
                        (context) => context.isPinned === false,
                      );
                      const pinTopAnnouncmentLength = pinTopAnnouncment.length;
                      const viewModalDialog = useDialog();

                      const list: Announcement[] = [
                        ...pinTopAnnouncment,
                        ...belowAnnouncment,
                      ];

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
                            <td>{list[itemIndex].num}</td>
                            <td>
                              <span class="notice-cat-badge">
                                {list[itemIndex].kind}
                              </span>
                            </td>
                            <td>
                              <div class="notice-title-cell">
                                <span class="notice-title-text">
                                  {list[itemIndex].title}
                                </span>
                              </div>
                            </td>
                            <td>
                              <span class="notice-date">
                                {list[itemIndex].date}
                              </span>
                            </td>
                          </tr>
                          <Dialog.RootProvider value={viewModalDialog}>
                            <Portal>
                              <Dialog.Backdrop>
                                <Dialog.Positioner>
                                  <Dialog.Content style={{ padding: "2rem" }}>
                                    <ViewModal
                                      title={list[itemIndex].title}
                                      description={list[itemIndex].content}
                                      kind={list[itemIndex].kind}
                                      date={list[itemIndex].date}
                                      fileName={list[itemIndex].fileName}
                                      fileUrl={list[itemIndex].fileUrl}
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
      <Show when={announcement().length > 8}>
        <div class="notice-pagination" id="notice-pagination">
          <For
            each={Array.from(
              {
                length:
                  announcement().length % 8 === 0
                    ? Math.floor(announcement().length / 8)
                    : Math.floor(announcement().length / 8) + 1,
              },
              (_, i) => i,
            )}
          >
            {(pageIndex) => {
              return (
                <div
                  onClick={() => setSelectedPage(pageIndex)}
                  style={{
                    cursor: "pointer",
                    width: "2rem",
                    height: "2rem",
                    display: "flex",
                    "align-items": "center",
                    "justify-content": "center",
                    "border-width": "1px",
                    "border-color": "var(--gray-2)",
                    "border-radius": "0.5rem",
                    "border-style": "solid",
                    background:
                      selectedPage() === pageIndex
                        ? "var(--gray-2)"
                        : "transparent",
                  }}
                >
                  <span>{pageIndex + 1}</span>
                </div>
              );
            }}
          </For>
        </div>
      </Show>
    </section>
  );
}
