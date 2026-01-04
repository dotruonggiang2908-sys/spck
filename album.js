// album.js

const API_KEY = "7a5c946f27mshf420f4da1642660p14d4e0jsn27872eb2c08c";
const API_HOST = "spotify23.p.rapidapi.com";
const albumListContainer = document.getElementById("album-list");
const searchInput = document.getElementById("search");

// Hàm fetch nhiều album theo từ khóa

async function fetchAlbums(query = "justin") {
  const API_URL = `https://${API_HOST}/search/?q=${encodeURIComponent(query)}&type=albums&limit=8`;

  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": API_KEY,
        "X-RapidAPI-Host": API_HOST,
      },
    });

    if (!response.ok) throw new Error("Không thể tải dữ liệu từ API");

    const data = await response.json();
    console.log("Dữ liệu nhận được:", data);

    // ✅ Cấu trúc đúng của Spotify
    const albums = (data.albums?.items || []).map(item => {
      const a = item.data;
      return {
        title: a.name,
        artist: a.artists.items.map(x => x.profile.name).join(", "),
        coverUrl: a.coverArt.sources[0].url
      };
    });

    if (albums.length === 0) throw new Error("Không có album nào");

    renderAlbums(albums);
  } catch (error) {
    console.error("Lỗi:", error);
    albumListContainer.innerHTML = "<p>Không thể tải album. Thử lại sau.</p>";
  }
}

function renderAlbums(albums) {
  albumListContainer.innerHTML = "";
  albums.forEach((album, index) => {
    const albumCard = document.createElement("div");
    albumCard.className = "album-card";
    albumCard.innerHTML = `
      <img src="${album.coverUrl}" alt="${album.title}">
      <h4>${album.title}</h4>
      <p>${album.artist}</p>
    `;
    albumListContainer.appendChild(albumCard);
  });

}

function playAlbum(album) {
  const playerTitle = document.getElementById("current-title");
  const artistName = document.querySelector(".artist");

  playerTitle.textContent = album.title;
  artistName.textContent = album.artist;
  alert(`🎵 Đang phát album: ${album.title} - ${album.artist}`);
}

// Gọi khi load trang
window.addEventListener("DOMContentLoaded", () => fetchAlbums());

// Cho phép tìm kiếm khi nhấn Enter
searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    fetchAlbums(searchInput.value.trim());
  }
});
