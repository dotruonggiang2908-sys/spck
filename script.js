// script.js – tải danh sách bài hát và phát nhạc preview

const API_KEY = "7a5c946f27mshf420f4da1642660p14d4e0jsn27872eb2c08c";

const songGrid = document.querySelector(".song-grid");
const audio = new Audio();
const currentTitle = document.getElementById("current-title");
const currentArtist = document.querySelector(".artist");
const currentCover = document.querySelector(".player-left img");

async function loadSongs(query = "pop") {
  try {
    const res = await fetch(
      `https://spotify23.p.rapidapi.com/search/?q=${encodeURIComponent(query)}&type=tracks&limit=12`,
      {
        method: "GET",
        headers: {
          "x-rapidapi-key": API_KEY,
          "x-rapidapi-host": "spotify23.p.rapidapi.com",
        },
      }
    );

    if (!res.ok) {
      throw new Error(`API trả về lỗi ${res.status}: ${res.statusText}`);
    }

    const data = await res.json();

    if (!data.tracks || !data.tracks.items) {
      throw new Error("Không nhận được dữ liệu bài hát từ API!");
    }

    const tracks = data.tracks.items;
    songGrid.innerHTML = "";

    tracks.forEach((item) => {
      const track = item.data;
      const preview = track.preview_url;
      const artist = track.artists.items[0].profile.name;
      const cover = track.albumOfTrack.coverArt.sources[0].url;
      const title = track.name;

      const song = document.createElement("article");
      song.classList.add("song-item");
      song.innerHTML = `
        <img src="${cover}" alt="album">
        <h4>${title}</h4>
        <p>${artist}</p>
      `;

      song.addEventListener("click", () => {
        if (!preview) {
          alert("Bài hát này không có bản preview!");
          return;
        }
        audio.src = preview;
        audio.play();
        currentTitle.textContent = title;
        currentArtist.textContent = artist;
        currentCover.src = cover;
      });

      songGrid.appendChild(song);
    });
  } catch (err) {
    console.error("⚠️ Lỗi khi tải bài hát:", err);
    songGrid.innerHTML = `<p style="color:#bbb">Không thể tải bài hát.<br>${err.message}</p>`;
  }
}

document.getElementById("search").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const query = e.target.value.trim();
    if (query) loadSongs(query);
  }
});

loadSongs();
