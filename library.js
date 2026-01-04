// library.js

const API_KEY = "7a5c946f27mshf420f4da1642660p14d4e0jsn27872eb2c08c";
const API_HOST = "spotify23.p.rapidapi.com";

const libraryList = document.getElementById("library-list");
const searchInput = document.getElementById("search");

async function fetchLibrary(query = "taylor swift") {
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
    console.log("Dữ liệu library:", data);

    const albums = (data.albums?.items || []).map(item => {
      const a = item.data;
      return {
        title: a.name,
        artist: a.artists.items.map(x => x.profile.name).join(", "),
        coverUrl: a.coverArt.sources[0].url
      };
    });

    renderLibrary(albums);
  } catch (err) {
    console.error(err);
    libraryList.innerHTML = "<p>Không thể tải library. Thử lại sau.</p>";
  }
}

function renderLibrary(albums) {
  libraryList.innerHTML = "";
  albums.forEach((album, i) => {
    const card = document.createElement("div");
    card.className = "album-card";
    card.innerHTML = `
      <img src="${album.coverUrl}" alt="${album.title}">
      <h4>${album.title}</h4>
      <p>${album.artist}</p>

    `;
    libraryList.appendChild(card);
  });

}


window.addEventListener("DOMContentLoaded", () => fetchLibrary());

// Cho phép tìm kiếm
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    fetchLibrary(searchInput.value.trim());
  }
});
