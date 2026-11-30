
export const TASK_STATUSES = [
  {
    value: 'todo',
    label: '📋 К выполнению',
    colors: { bg: '#f1f5f9', border: '#cbd5e1', text: '#334155' },
  },
  {
    value: 'in_progress',
    label: '⚡ В работе',
    colors: { bg: '#eff6ff', border: '#93c5fd', text: '#1d4ed8' },
  },
  {
    value: 'review',
    label: '👀 На ревью',
    colors: { bg: '#fefce8', border: '#fde047', text: '#a16207' },
  },
  {
    value: 'done',
    label: '✅ Готово',
    colors: { bg: '#f0fdf4', border: '#86efac', text: '#15803d' },
  },
] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number]['value'];

export const TASK_STATUS_MAP = Object.fromEntries(
  TASK_STATUSES.map((status) => [status.value, status])
) as Record<TaskStatus, (typeof TASK_STATUSES)[number]>;
