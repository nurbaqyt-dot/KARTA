let map = L.map("map").setView([43.7311, 7.42], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

let marker;

async function getIPData() {
  try {
    const response = await fetch("./data.json");

    if (!response.ok) {
      throw new Error("Ошибка при загрузке файла");
    }

    const data = await response.json();

    updateUI(data);
  } catch (error) {
    console.error("Что-то пошло не так:", error);
  }
}

function updateUI(data) {
  document.getElementById("ip-display").innerText = data.ip;
  document.getElementById("location-display").innerText =
    `${data.location.city}, ${data.location.region} ${data.location.postalCode}`;
  document.getElementById("timezone-display").innerText =
    `UTC ${data.location.timezone}`;
  document.getElementById("isp-display").innerText = data.isp;

  map.setView([data.location.lat, data.location.lng], 13);

  if (marker) {
    map.removeLayer(marker);
  }

  marker = L.marker([data.location.lat, data.location.lng]).addTo(map);
}

getIPData();
