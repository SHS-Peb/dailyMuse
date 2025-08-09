const { ipcRenderer } = require('electron');
const songForm = document.getElementById('songForm');
const songNameInput = document.getElementById('songName');
const songList = document.getElementById('songList');

async function loadSongs() {
  const songs = await ipcRenderer.invoke('load-songs');
  renderSongs(songs);
}

function renderSongs(songs) {
  songList.innerHTML = '';

  Object.entries(songs).forEach(([id, song]) => {
    const li = document.createElement('li');
    li.innerText = song.name;

    const delBtn = document.createElement('button');
    delBtn.className = 'deleteBtn';
    delBtn.innerHTML = `<img src="../assets/deleteBtn.PNG" alt="Delete">`;
    delBtn.onclick = () => {
      delete songs[id];
      ipcRenderer.send('save-songs', songs);
      renderSongs(songs);
    };

    li.appendChild(delBtn);
    songList.appendChild(li);
  });
}

songForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = songNameInput.value.trim();
  if (!name) return;

  const songs = await ipcRenderer.invoke('load-songs');
  const id = Date.now().toString();
  songs[id] = { name };

  ipcRenderer.send('save-songs', songs);
  songNameInput.value = '';
  renderSongs(songs);
});

loadSongs();
