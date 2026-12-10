import { Show } from 'solid-js';
import { IconDownload } from '@tabler/icons-solidjs';

export function ViewModal(props: {
  title: string;
  description: string;
  kind: string;
  date: string;
  fileName?: string;
  fileUrl?: string;
}) {
  return (
    <div class="view-modal">
      <div class="view-header">
        <div class="view-meta" id="view-meta">
          {props.kind}
        </div>
        <div class="modal-title" id="view-title">
          {props.title}
        </div>
        <div class="view-date-info" id="view-date-info">
          {props.date}
        </div>
      </div>

      <Show when={props.fileUrl && props.fileName}>
        <a
          class="view-file"
          href={`${props.fileUrl}?download=${props.fileName}`}
          download="true"
        >
          <IconDownload size={18} />
          <span>{props.fileName}</span>
        </a>
      </Show>

      <div class="view-body" id="view-body">
        {props.description}
      </div>
    </div>
  );
}
