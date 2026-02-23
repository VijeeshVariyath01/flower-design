window.addEventListener('load', () => {
  document.body.classList.remove('container');
  // Try to play audio (may be blocked by autoplay policies)
  const audio = document.querySelector('audio.music');
  if (audio) {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => { /* Autoplay blocked; user can press play */ });
    }
  }
});
