import { createSignal, Show } from "solid-js";
import { PasswordModal } from "./PasswordModal";
import { Dialog } from "@ark-ui/solid";

export function NoticeBoard() {
  const [showPasswordModal, setShowPasswordModal] =
    createSignal<boolean>(false);

  const ADMIN_PASSWORD = "pmf2025!";
  const ITEMS_PER_PAGE = 8;

  return (
    <>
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
          <Dialog.Root>
            <Dialog.Trigger style={{ "border-width": "0px" }}>
              <button
                class="admin-btn "
                onClick={() => setShowPasswordModal(true)}
              >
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
                      onVerify={() => setShowPasswordModal(false)}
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
              <tr>
                <td colSpan={4}>
                  <div class="notice-empty">
                    <span class="notice-empty-icon">📋</span>
                    등록된 공지사항이 없습니다.
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="notice-pagination" id="notice-pagination"></div>
      </section>
    </>
  );
}
