'use client';

import { Toast } from '@base-ui/react/toast';
import type { ReactNode } from 'react';
import { useT } from '@/lib/i18n';

/** One manager for the whole app, so a toast can be shown from anywhere (a mutation's onError, a plain function). */
const manager = Toast.createToastManager();

interface Show {
  id?: string;
  title?: ReactNode;
  message: ReactNode;
  color?: string;
  autoClose?: number | false;
}

export const notifications = {
  show({ id, title, message, color, autoClose }: Show) {
    const type = color === 'red' ? 'error' : color === 'green' || color === 'teal' ? 'success' : color === 'yellow' || color === 'orange' ? 'warning' : 'info';
    if (id) manager.close(id);
    return manager.add({ id, title, description: message, type, timeout: autoClose === false ? 0 : (autoClose ?? (type === 'error' ? 8000 : 4000)) });
  },
  hide(id: string) {
    manager.close(id);
  },
};

function List() {
  const t = useT();
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport className="ui-Toast-viewport">
        {toasts.map((toast) => (
          <Toast.Root key={toast.id} toast={toast} className="ui-Notification-root" data-type={toast.type}>
            <Toast.Content className="ui-Notification-body">
              {toast.title ? <Toast.Title className="ui-Notification-title" /> : null}
              <Toast.Description className="ui-Notification-description">{typeof toast.description === 'string' ? t.server(toast.description) : toast.description}</Toast.Description>
            </Toast.Content>
            <Toast.Close className="ui-Notification-closeButton" aria-label={t('Close')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </Toast.Close>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export function Notifications({ children }: { children: ReactNode }) {
  return (
    <Toast.Provider toastManager={manager} limit={3}>
      {children}
      <List />
    </Toast.Provider>
  );
}
