import { Show } from 'solid-js';
import { IconFile } from '@tabler/icons-solidjs';

export function ViewModal(props: {
  title: string;
  description: string;
  kind: string;
  date: string;
  fileName?: string;
  fileUrl?: string;
}) {
  return (
    <div style={{ height: '100%' }}>
      {/*
        <button class="modal-close" onclick="closeViewModal()">
          ✕
        </button>
        */}
      <div class="view-meta" id="view-meta">
        {props.kind}
      </div>
      <div
        class="modal-title"
        id="view-title"
        style={{
          'margin-bottom': '16px',
        }}
      >
        {props.title}
      </div>
      <div
        class="view-date-info"
        style={{
          'margin-bottom': '16px',
        }}
        id="view-date-info"
      >
        {props.date}
      </div>

      <Show when={props.fileUrl && props.fileName}>
        <a
          href={`${props.fileUrl}?download=${props.fileName}`}
          download="true"
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = 'var(--gray-1)')
          }
          onMouseLeave={(e) => (e.currentTarget.style.background = '#fff')}
          style={{
            width: 'fit-content',
            'margin-top': '0.5rem',
            background: '#fff',
            'text-decoration': 'none',
            height: '2rem',
            padding: '1.5rem 1rem 1.5rem 0.5rem',
            transition: 'background ease-in-out 0.2s',
            'align-items': 'center',
            display: 'flex',
            color: 'var(--gray-4)',
            'border-width': '1px',
            'border-color': 'var(--gray-2)',
            'border-radius': '0.5rem',
            'border-style': 'solid',
            'margin-bottom': '1rem',
          }}
        >
          <IconFile />
          <span style={{ 'margin-left': '0.2rem' }}>{props.fileName}</span>
        </a>
      </Show>
      <div
        style={{
          padding: '1rem',
          'line-height': '1.9',
          'overflow-y': 'auto',
          'font-size': '16px',
          'white-space': 'pre-wrap',
          background: `var(--gray-1)`,
          'border-radius': '0.5rem',
          height: props.fileUrl ? `calc(100% - 12rem)` : `calc(100% - 10rem)`,
        }}
        id="view-body"
      >
        <text>{props.description}</text>
      </div>
    </div>
  );
}
