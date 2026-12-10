import { createSignal, For, onMount, Show } from 'solid-js';
import { Dialog, useDialog } from '@ark-ui/solid';
import { ViewModal } from '../../Components/ViewModal';
import { Portal } from 'solid-js/web';
import { t } from '../../i18n';
import { dataRoomContent, setDataRoomContent } from '../../GlobalState';
import { fetchDataRoom } from '../hooks/useDataRoom';
import { Announcement } from '../NoticeBoard/NoticeBoard';

export function DataRoom() {
  const ITEMS_PER_PAGE = 8;

  const [selectedPage, setSelectedPage] = createSignal<number>(0);

  onMount(async () => {
    const dataRoomDataBase = await fetchDataRoom();
    setDataRoomContent(dataRoomDataBase);
  });

  return (
    <section id="notice">
      <div class="notice-header-row">
        <div class="notice-header-left">
          <span class="eyebrow">{t('dataRoom.eyebrow')}</span>
          <h2 class="section-title">{t('dataRoom.title')}</h2>
          <p class="section-sub">{t('dataRoom.sub')}</p>
        </div>
        <button
          class="admin-btn"
          onClick={(e) => {
            e.preventDefault();
            window.open('https://premorobo-admin.netlify.app');
          }}
        >
          <svg viewBox="0 0 24 24">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          {t('dataRoom.admin')}
        </button>
      </div>

      <div class="notice-table-wrap">
        <table class="notice-table">
          <thead>
            <tr>
              <th>{t('board.no')}</th>
              <th>{t('board.category')}</th>
              <th>{t('board.title')}</th>
              <th>{t('board.date')}</th>
            </tr>
          </thead>
          <tbody id="notice-tbody">
            <Show
              when={dataRoomContent().length !== 0}
              fallback={
                <tr>
                  <td colSpan={4}>
                    <div class="notice-empty">{t('dataRoom.empty')}</div>
                  </td>
                </tr>
              }
            >
              <For
                each={Array.from(
                  { length: ITEMS_PER_PAGE },
                  (_, i) => selectedPage() * ITEMS_PER_PAGE + i
                )}
              >
                {(itemIndex) => {
                  if (
                    ![
                      ...dataRoomContent().filter(
                        (context) => context.isPinned === true
                      ),
                      ...dataRoomContent().filter(
                        (context) => context.isPinned === false
                      ),
                    ][itemIndex]
                  )
                    return;
                  else {
                    const pinTopAnnouncment = dataRoomContent().filter(
                      (context) => context.isPinned === true
                    );
                    const belowAnnouncment = dataRoomContent().filter(
                      (context) => context.isPinned === false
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
                            itemIndex < pinTopAnnouncmentLength ? 'pinned' : ''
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
                                <Dialog.Content
                                  style={{
                                    padding: '2.5rem',
                                    width: 'min(760px, 100%)',
                                    height: 'min(85vh, 820px)',
                                  }}
                                >
                                  <ViewModal
                                    title={list[itemIndex].title}
                                    description={list[itemIndex].content}
                                    kind={list[itemIndex].kind}
                                    date={list[itemIndex].date}
                                    fileUrl={list[itemIndex].fileUrl}
                                    fileName={list[itemIndex].fileName}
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
          </tbody>
        </table>
      </div>

      <Show when={dataRoomContent().length > 8}>
        <div class="notice-pagination" id="notice-pagination">
          <For
            each={Array.from(
              {
                length:
                  dataRoomContent().length % 8 === 0
                    ? Math.floor(dataRoomContent().length / 8)
                    : Math.floor(dataRoomContent().length / 8) + 1,
              },
              (_, i) => i
            )}
          >
            {(pageIndex) => {
              return (
                <button
                  type="button"
                  class={`page-btn${selectedPage() === pageIndex ? ' active' : ''}`}
                  onClick={() => setSelectedPage(pageIndex)}
                >
                  {pageIndex + 1}
                </button>
              );
            }}
          </For>
        </div>
      </Show>
    </section>
  );
}
