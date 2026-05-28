type ToastType = 'success' | 'error' | 'warning' | 'info'

interface Notification {
  id: string
  type: ToastType
  title: string
  message: string
  duration?: number
}

type NotificationHandler = (notification: Notification) => void

let notifyHandler: NotificationHandler | null = null

export function setNotificationHandler(handler: NotificationHandler): void {
  notifyHandler = handler
}

export function notify(
  type: ToastType,
  title: string,
  message: string,
  duration = 5000,
): void {
  if (notifyHandler) {
    notifyHandler({ id: crypto.randomUUID(), type, title, message, duration })
  }
}

export function notifySuccess(title: string, message: string): void {
  notify('success', title, message)
}

export function notifyError(title: string, message: string): void {
  notify('error', title, message)
}

export function notifyWarning(title: string, message: string): void {
  notify('warning', title, message)
}

export function notifyInfo(title: string, message: string): void {
  notify('info', title, message)
}
