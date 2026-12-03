document.querySelectorAll('[data-view-key]').forEach((post) => {
  const link = post.querySelector('.pub-title a');
  const label = post.querySelector('.view-count');
  const key = encodeURIComponent(post.dataset.viewKey);
  const api = 'https://countapi.mileshilliard.com/api/v1';
  let views = 0;

  async function updateCount(action) {
    try {
      const response = await fetch(`${api}/${action}/${key}`, {
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        keepalive: action === 'hit',
      });
      const data = await response.json();
      // CountAPI creates the counter on the first hit.
      const firstVisit = action === 'get' && response.status === 404 && data.error === 'Key not found';
      if (!firstVisit && (!response.ok || !Number.isSafeInteger(data.value) || data.value < 0)) return;

      views = Math.max(views, firstVisit ? 0 : data.value);
      label.textContent = `${views.toLocaleString()} ${views === 1 ? 'view' : 'views'}`;
      label.hidden = false;
    } catch {
      // The post link also works when the counter is unavailable.
    }
  }

  window.addEventListener('pageshow', () => updateCount('get'));
  link.addEventListener('click', () => updateCount('hit'));
  link.addEventListener('auxclick', (event) => {
    if (event.button === 1) updateCount('hit');
  });
});
