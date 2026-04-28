export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null;
  try {
    return await navigator.serviceWorker.register('/sw.js');
  } catch (error) {
    console.error('Service worker registration failed', error);
    return null;
  }
}

export async function showCareAlert(): Promise<'sent' | 'denied' | 'unsupported'> {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    return 'unsupported';
  }

  const permission =
    Notification.permission === 'default'
      ? await Notification.requestPermission()
      : Notification.permission;

  if (permission !== 'granted') return 'denied';

  const registration = await navigator.serviceWorker.ready;
  if (registration.active) {
    registration.active.postMessage({
      type: 'SHOW_NOTIFICATION',
      payload: {
        title: 'High-risk patient update',
        body: 'Neel Rao needs a pulmonary consult review today.',
      },
    });
    return 'sent';
  }

  await registration.showNotification('High-risk patient update', {
    body: 'Neel Rao needs a pulmonary consult review today.',
    tag: 'clinicaops-care-alert',
  });
  return 'sent';
}
