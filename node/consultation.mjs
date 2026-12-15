import { pathToFileURL } from "node:url";

// Construct a new object per request. No recipient records or API keys belong in a draft.
export function consultation() {
  return {
    format: 'messagio.form.v1',
    form: {
      name: '상담 신청',
      fields: [
        {
          key: 'method',
          label: '상담 방법',
          type: 'select',
          options: ['방문', '전화'],
          required: true,
          maps_to: 'none',
        },
        {
          key: 'callback',
          label: '연락받을 전화번호',
          type: 'phone',
          required: true,
          maps_to: 'none',
          page_break: true,
          show_if: { key: 'method', value: '전화' },
        },
      ],
      style: {
        accent: '#155E55',
        accent_text: '#FFFFFF',
        thanks_title: '신청을 받았어요.',
        thanks_message: '선택한 상담 방법에 따라 안내해 드릴게요.',
      },
    },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(JSON.stringify(consultation(), null, 2));
