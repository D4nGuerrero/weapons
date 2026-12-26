// Hides the loading screen when the weapon is on screen, or says so if it cannot load.
(() => {
  const screen = document.querySelector('.loading')
  const ready = () => document.querySelector('canvas.ready')

  const watch = new MutationObserver(() => {
    if (!ready()) return
    watch.disconnect()
    screen.classList.add('done')
  })
  watch.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] })

  const failed = () => {
    if (ready()) return
    screen.querySelector('i').hidden = true
    screen.querySelector('small').textContent = 'This weapon could not load.'
    const retry = screen.querySelector('button')
    retry.hidden = false
    retry.onclick = () => location.reload()
  }
  addEventListener('unhandledrejection', failed)
  // Capture, so a script file that fails to download is caught too.
  addEventListener('error', (e) => { if (!e.target.tagName || e.target.tagName === 'SCRIPT') failed() }, true)
})()
