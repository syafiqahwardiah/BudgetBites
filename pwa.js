(() => {
  function init() {
    const banner = document.createElement('div');
    banner.id = 'bb-connection'; banner.setAttribute('role','status');
    banner.textContent = 'You are offline. Cloud orders, cart updates and account actions require an internet connection.';
    document.body.append(banner);
    const sync = () => { banner.hidden = navigator.onLine; };
    window.addEventListener('online', sync); window.addEventListener('offline', sync); sync();
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    let requested = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (requested) location.reload(); });
    navigator.serviceWorker.register('./service-worker.js', {updateViaCache:'none'}).then(reg => {
      function offer() {
        if (!reg.waiting || !navigator.serviceWorker.controller || document.getElementById('bb-update')) return;
        const notice = document.createElement('div'); notice.id = 'bb-update'; notice.setAttribute('role','status');
        notice.textContent = 'A BudgetBites update is ready. Finish any checkout or unsaved edits before updating.';
        const button = document.createElement('button'); button.type='button'; button.textContent='Update and reload';
        button.onclick = () => { if (reg.waiting) { requested=true; button.disabled=true; reg.waiting.postMessage({type:'SKIP_WAITING'}); } else location.reload(); };
        notice.append(button); document.body.append(notice);
      }
      offer(); reg.addEventListener('updatefound', () => { const worker=reg.installing; if(worker) worker.addEventListener('statechange', offer); });
    }).catch(error => console.warn('Offline setup failed:',error));
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
