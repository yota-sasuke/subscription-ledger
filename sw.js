// 通知を受け取って出す係。新しい iPhone は、届いた内容のまま自分で通知を出すので、ここでは何もしない。
self.addEventListener("push", (e) => {
  if (e.notification) return;
  const { title, body, navigate } = e.data.json().notification;
  e.waitUntil(self.registration.showNotification(title, { body, lang: "ja", icon: "icon-192.png", data: navigate }));
});

// 開いている画面があればそこで、無ければ新しく開く
self.addEventListener("notificationclick", (e) => {
  const url = e.notification.data;
  if (!url) return;
  e.notification.close();
  e.waitUntil((async () => {
    const [open] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (!open) return self.clients.openWindow(url);
    await open.focus();
    open.postMessage({ open: url });
  })());
});
