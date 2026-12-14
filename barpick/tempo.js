const previews = document.querySelectorAll('.ab11 audio')
for (const player of previews) {
  player.addEventListener('play', () => {
    for (const other of previews) if (other !== player) { other.pause(); other.currentTime = 0 }
  })
}
