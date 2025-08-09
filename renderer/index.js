const { ipcRenderer } = require('electron');

document.addEventListener('DOMContentLoaded', async () => {
  const songs = await ipcRenderer.invoke('load-songs');

  document.getElementById('shuffleBtn').addEventListener('click', () => {
    const allSongs = Object.values(songs).flat();
    const suggestion = document.getElementById('suggestion');

    if (allSongs.length === 0) {
      suggestion.innerText = 'No songs added yet!';
      return;
    }

    const random = allSongs[Math.floor(Math.random() * allSongs.length)];
    suggestion.innerText = random.name;
  });

  document.getElementById('cassetteBtn').addEventListener('click', () => {
    window.location.href = 'add.html';
  });

const minBtn = document.querySelector('.minBtn');
  if (minBtn) {
    minBtn.addEventListener('click', () => {
      ipcRenderer.send('window-minimize');
    });
  }

  const closeBtn = document.querySelector('.closeBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      ipcRenderer.send('window-close');
    });
  }
});
