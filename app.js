const places = [
  {
    id: "damro",
    name: "وحدة دمرو الصحية",
    district: "سيدي سالم",
    hours: "24",
    lat: 31.2899,
    lng: 30.7587,
  },
  {
    id: "west-tira",
    name: "وحدة غرب تيرة الصحية",
    district: "الحامول",
    hours: "24",
    lat: 31.3602,
    lng: 31.0976,
  },
  {
    id: "ittihad",
    name: "وحدة الاتحاد الصحية",
    district: "سيدي غازي",
    hours: "24",
    lat: 31.2054,
    lng: 30.8736,
  },
  {
    id: "abbasiya",
    name: "وحدة العباسية الصحية",
    district: "الرياض",
    hours: "24",
    lat: 31.2891,
    lng: 30.9795,
  },
  {
    id: "qubrit",
    name: "وحدة قبريط الصحية",
    district: "فوة",
    hours: "24",
    lat: 31.1931,
    lng: 30.6168,
  },
  {
    id: "zahraa",
    name: "وحدة الزهراء الصحية",
    district: "بلطيم",
    hours: "24",
    lat: 31.5457,
    lng: 31.1058,
  },
  {
    id: "abu-ghoneima",
    name: "وحدة أبو غنيمة الصحية",
    district: "سيدي سالم",
    hours: "24",
    lat: 31.2475,
    lng: 30.7236,
  },
  {
    id: "hamoul",
    name: "وحدة الحامول الصحية",
    district: "الحامول",
    hours: "12",
    lat: 31.3119,
    lng: 31.1477,
  },
  {
    id: "zaafaran",
    name: "وحدة الزعفران الصحية",
    district: "الحامول",
    hours: "12",
    lat: 31.2864,
    lng: 31.0919,
  },
  {
    id: "abadiya",
    name: "وحدة الأبعادية الصحية",
    district: "الحامول",
    hours: "12",
    lat: 31.3376,
    lng: 31.1784,
  },
  {
    id: "magaz",
    name: "وحدة المجاز الصحية",
    district: "الحامول",
    hours: "12",
    lat: 31.2988,
    lng: 31.2079,
  },
  {
    id: "kafr-sharqi",
    name: "وحدة الكفر الشرقي الصحية",
    district: "الحامول",
    hours: "12",
    lat: 31.3231,
    lng: 31.1242,
  },
  {
    id: "riyad",
    name: "وحدة الرياض الصحية",
    district: "الرياض",
    hours: "12",
    lat: 31.2442,
    lng: 30.9581,
  },
  {
    id: "aaqoula",
    name: "وحدة العاقولة الصحية",
    district: "الرياض",
    hours: "12",
    lat: 31.2848,
    lng: 30.9682,
  },
  {
    id: "abu-ria",
    name: "وحدة أبو ريا الصحية",
    district: "الرياض",
    hours: "12",
    lat: 31.2649,
    lng: 30.9242,
  },
  {
    id: "raseef",
    name: "وحدة الرصيف الصحية",
    district: "الرياض",
    hours: "12",
    lat: 31.2297,
    lng: 30.9914,
  },
  {
    id: "sidi-ghazi",
    name: "وحدة سيدي غازي الصحية",
    district: "سيدي غازي",
    hours: "12",
    lat: 31.1977,
    lng: 30.9035,
  },
  {
    id: "khadmiya",
    name: "وحدة الخادمية الصحية",
    district: "سيدي غازي",
    hours: "12",
    lat: 31.2174,
    lng: 30.9101,
  },
  {
    id: "ramla",
    name: "وحدة الرملة الصحية",
    district: "سيدي غازي",
    hours: "12",
    lat: 31.1907,
    lng: 30.8694,
  },
  {
    id: "manshaat-sharqiya",
    name: "وحدة منشأة الشرقية الصحية",
    district: "سيدي غازي",
    hours: "12",
    lat: 31.1746,
    lng: 30.8861,
  },
  {
    id: "sidi-salem",
    name: "وحدة سيدي سالم الصحية",
    district: "سيدي سالم",
    hours: "12",
    lat: 31.2717,
    lng: 30.7868,
  },
  {
    id: "sad-khamis",
    name: "وحدة سد خميس الصحية",
    district: "سيدي سالم",
    hours: "12",
    lat: 31.3297,
    lng: 30.8112,
  },
  {
    id: "tida",
    name: "وحدة تيدا الصحية",
    district: "سيدي سالم",
    hours: "12",
    lat: 31.2818,
    lng: 30.7356,
  },
  {
    id: "qan",
    name: "وحدة القن الصحية",
    district: "سيدي سالم",
    hours: "12",
    lat: 31.2493,
    lng: 30.8197,
  },
  {
    id: "warq",
    name: "وحدة الورق الصحية",
    district: "سيدي سالم",
    hours: "12",
    lat: 31.3013,
    lng: 30.7318,
  },
  {
    id: "fuwa",
    name: "وحدة فوة الصحية",
    district: "فوة",
    hours: "12",
    lat: 31.2037,
    lng: 30.5488,
  },
  {
    id: "salamiyah",
    name: "وحدة السالمية الصحية",
    district: "فوة",
    hours: "12",
    lat: 31.2147,
    lng: 30.5841,
  },
  {
    id: "sindiyun",
    name: "وحدة سنديون الصحية",
    district: "فوة",
    hours: "12",
    lat: 31.1888,
    lng: 30.5915,
  },
  {
    id: "shamshira",
    name: "وحدة شمشيرة الصحية",
    district: "فوة",
    hours: "12",
    lat: 31.2392,
    lng: 30.5919,
  },
  {
    id: "baltim",
    name: "وحدة بلطيم الصحية",
    district: "بلطيم",
    hours: "12",
    lat: 31.5556,
    lng: 31.0907,
  },
  {
    id: "banayeen",
    name: "وحدة البنايين الصحية",
    district: "بلطيم",
    hours: "12",
    lat: 31.5197,
    lng: 31.0555,
  },
  {
    id: "sahel-qibli",
    name: "وحدة الساحل القبلي الصحية",
    district: "بلطيم",
    hours: "12",
    lat: 31.5409,
    lng: 31.0663,
  },
  {
    id: "hanafi",
    name: "وحدة الحنفي الصحية",
    district: "بلطيم",
    hours: "12",
    lat: 31.5748,
    lng: 31.1054,
  },
  {
    id: "narges",
    name: "وحدة النرجس الصحية",
    district: "بلطيم",
    hours: "12",
    lat: 31.5591,
    lng: 31.1272,
  },
  {
    id: "motobas",
    name: "وحدة مطوبس الصحية",
    district: "مطوبس",
    hours: "12",
    lat: 31.2944,
    lng: 30.5486,
  },
  {
    id: "kom-demis",
    name: "وحدة كوم دميس الصحية",
    district: "مطوبس",
    hours: "12",
    lat: 31.3234,
    lng: 30.5727,
  },
  {
    id: "komisyon-gharb",
    name: "وحدة كمسيون غرب - الدوايدة الصحية",
    district: "مطوبس",
    hours: "12",
    lat: 31.2991,
    lng: 30.4998,
  },
  {
    id: "sheikh-bisar",
    name: "وحدة الشيخ بيصار الصحية",
    district: "مطوبس",
    hours: "12",
    lat: 31.3334,
    lng: 30.5306,
  },
  {
    id: "borg-megheizel",
    name: "وحدة برج مغيزل الصحية",
    district: "مطوبس",
    hours: "12",
    lat: 31.4431,
    lng: 30.4874,
  },
  {
    id: "gezira-khadra",
    name: "وحدة الجزيرة الخضراء الصحية",
    district: "مطوبس",
    hours: "12",
    lat: 31.4319,
    lng: 30.6324,
  },
];

let userLocation = null;
let currentFilter = "all";
let searchTerm = "";

const placesList = document.querySelector("#placesList");
const visibleCount = document.querySelector("#visibleCount");
const gpsBtn = document.querySelector("#gpsBtn");
const locationStatus = document.querySelector("#locationStatus");
const searchInput = document.querySelector("#searchInput");
const filterChips = document.querySelector("#filterChips");
const sheet = document.querySelector("#placeSheet");
const sheetBackdrop = document.querySelector("#sheetBackdrop");
const sheetBody = document.querySelector("#sheetBody");
const closeSheet = document.querySelector("#closeSheet");

function googleMapsSearchUrl(place) {
  const query = `${place.name} ${place.district} محافظة كفر الشيخ`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function googleMapsDirectionsUrl(place) {
  const destination = `${place.lat},${place.lng}`;
  const origin = userLocation ? `${userLocation.lat},${userLocation.lng}` : "";
  const params = new URLSearchParams({
    api: "1",
    destination,
    travelmode: "driving",
  });

  if (origin) params.set("origin", origin);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function googleMapsEmbedUrl(place) {
  const query = `${place.name} ${place.district} كفر الشيخ`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
}

function haversineKm(start, end) {
  const radius = 6371;
  const toRad = (value) => (value * Math.PI) / 180;
  const dLat = toRad(end.lat - start.lat);
  const dLng = toRad(end.lng - start.lng);
  const lat1 = toRad(start.lat);
  const lat2 = toRad(end.lat);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return radius * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function bearingDegrees(start, end) {
  const toRad = (value) => (value * Math.PI) / 180;
  const toDeg = (value) => (value * 180) / Math.PI;
  const lat1 = toRad(start.lat);
  const lat2 = toRad(end.lat);
  const dLng = toRad(end.lng - start.lng);
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function formatDistance(place) {
  if (!userLocation) return "حدد موقعك";
  const distance = haversineKm(userLocation, place);
  if (distance < 1) return `${Math.round(distance * 1000)} م`;
  return `${distance.toFixed(1)} كم`;
}

function setLocation(lat, lng, label) {
  userLocation = { lat: Number(lat), lng: Number(lng) };
  locationStatus.textContent = `تم تحديد موقعك: ${label} (${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}). الوحدات اترتبت من الأقرب للأبعد داخل كل تصنيف.`;
  renderPlaces();
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

function getFilteredPlaces() {
  const normalizedSearch = normalizeText(searchTerm);

  return places.filter((place) => {
    const matchesFilter = currentFilter === "all" || place.hours === currentFilter;
    const haystack = normalizeText(`${place.name} ${place.district}`);
    return matchesFilter && (!normalizedSearch || haystack.includes(normalizedSearch));
  });
}

function groupPlaces(filteredPlaces) {
  const groups = new Map();

  filteredPlaces.forEach((place) => {
    const key = place.hours === "24" ? "وحدات تعمل 24 ساعة" : `${place.district} - وحدات 12 ساعة`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(place);
  });

  if (userLocation) {
    groups.forEach((items) => {
      items.sort((a, b) => haversineKm(userLocation, a) - haversineKm(userLocation, b));
    });
  }

  return groups;
}

function renderPlaces() {
  const filteredPlaces = getFilteredPlaces();
  const groups = groupPlaces(filteredPlaces);
  placesList.innerHTML = "";
  visibleCount.textContent = filteredPlaces.length;

  if (!filteredPlaces.length) {
    placesList.innerHTML = '<p class="empty-state">مفيش نتائج مطابقة للبحث الحالي.</p>';
    return;
  }

  groups.forEach((groupPlacesList, title) => {
    const section = document.createElement("article");
    section.className = "group";

    const groupTitle = document.createElement("div");
    groupTitle.className = "group-title";
    groupTitle.innerHTML = `
      <div class="group-title-main">
        <h3>${title}</h3>
        <span>${groupPlacesList.length} وحدة</span>
      </div>
    `;

    if (userLocation) {
      const radarButton = document.createElement("button");
      radarButton.className = "radar-btn";
      radarButton.type = "button";
      radarButton.setAttribute("aria-label", `عرض رادار ${title}`);
      radarButton.textContent = "رادار";
      radarButton.addEventListener("click", () => openRadar(title, groupPlacesList));
      groupTitle.append(radarButton);
    }

    const cards = document.createElement("div");
    cards.className = "cards-grid";

    groupPlacesList.forEach((place) => {
      const card = document.createElement("button");
      card.className = "place-card";
      card.type = "button";
      card.dataset.placeId = place.id;
      card.innerHTML = `
        <div>
          <h4>${place.name}</h4>
          <div class="meta-row">
            <span class="badge">${place.district}</span>
            <span class="badge ${place.hours === "24" ? "hot" : ""}">${place.hours} ساعة</span>
            <span class="badge distance-pill">${formatDistance(place)}</span>
          </div>
        </div>
        <span class="arrow" aria-hidden="true">‹</span>
      `;
      card.addEventListener("click", () => openPlace(place.id));
      cards.append(card);
    });

    section.append(groupTitle, cards);
    placesList.append(section);
  });
}

function getRadarPoints(groupPlacesList) {
  const distances = groupPlacesList.map((place) => haversineKm(userLocation, place));
  const maxDistance = Math.max(...distances, 1);

  return groupPlacesList.map((place, index) => {
    const distance = distances[index];
    const bearing = bearingDegrees(userLocation, place);
    const radius = 10 + (distance / maxDistance) * 38;
    const angle = (bearing * Math.PI) / 180;
    const x = 50 + Math.sin(angle) * radius;
    const y = 50 - Math.cos(angle) * radius;

    return {
      place,
      distance,
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
    };
  });
}

function openRadar(title, groupPlacesList) {
  if (!userLocation) return;

  const radarPoints = getRadarPoints(groupPlacesList);
  const nearest = radarPoints[0];
  const farthest = radarPoints[radarPoints.length - 1];

  const linesMarkup = radarPoints
    .map(
      (point) => `
        <line
          x1="50"
          y1="50"
          x2="${point.x}"
          y2="${point.y}"
          vector-effect="non-scaling-stroke"
        />
      `,
    )
    .join("");

  const pointsMarkup = radarPoints
    .map(
      (point) => `
        <button
          class="radar-point"
          type="button"
          style="--x: ${point.x}%; --y: ${point.y}%"
          data-place-id="${point.place.id}"
          aria-label="${point.place.name} - ${formatDistance(point.place)}">
        </button>
      `,
    )
    .join("");

  const listMarkup = radarPoints
    .map(
      (point, index) => `
        <button class="radar-list-item" type="button" data-place-id="${point.place.id}">
          <strong>${index + 1}. ${point.place.name}</strong>
          <span>${formatDistance(point.place)}</span>
        </button>
      `,
    )
    .join("");

  sheetBody.innerHTML = `
    <div class="sheet-title">
      <h2>Radar - ${title}</h2>
      <p>أنت في المنتصف، وكل خط رايح لوحدة حسب اتجاهها ومسافتها التقريبية.</p>
    </div>

    <div class="radar-stage" aria-label="رادار المسافات">
      <div class="radar-rings" aria-hidden="true"></div>
      <svg class="radar-lines" viewBox="0 0 100 100" aria-hidden="true">
        ${linesMarkup}
      </svg>
      <div class="radar-center">
        <strong>أنت</strong>
      </div>
      ${pointsMarkup}
    </div>

    <div class="radar-stats">
      <div class="detail-box">
        <span>أقرب وحدة</span>
        <strong>${nearest.place.name} - ${formatDistance(nearest.place)}</strong>
      </div>
      <div class="detail-box">
        <span>أبعد وحدة</span>
        <strong>${farthest.place.name} - ${formatDistance(farthest.place)}</strong>
      </div>
    </div>

    <div class="radar-list">
      ${listMarkup}
    </div>

    <p class="note">
      الرادار تمثيل بصري تقريبي: اتجاه النقطة مبني على الإحداثيات، وبعدها عن المنتصف
      متناسب مع المسافة المحسوبة داخل نفس التصنيف.
    </p>
  `;

  sheetBody.querySelectorAll("[data-place-id]").forEach((item) => {
    item.addEventListener("click", () => openPlace(item.dataset.placeId));
  });

  sheet.hidden = false;
  sheetBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function openPlace(id) {
  const place = places.find((item) => item.id === id);
  if (!place) return;

  const distanceText = userLocation ? formatDistance(place) : "حدد موقعك الأول";
  const mapsUrl = googleMapsSearchUrl(place);
  const directionsUrl = googleMapsDirectionsUrl(place);

  sheetBody.innerHTML = `
    <div class="sheet-title">
      <h2>${place.name}</h2>
      <p>${place.district} - محافظة كفر الشيخ</p>
    </div>

    <div class="map-frame">
      <iframe
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        src="${googleMapsEmbedUrl(place)}"
        title="خريطة ${place.name}">
      </iframe>
    </div>

    <div class="detail-grid">
      <div class="detail-box">
        <span>ساعات العمل</span>
        <strong>${place.hours} ساعة</strong>
      </div>
      <div class="detail-box">
        <span>المسافة من موقعك</span>
        <strong>${distanceText}</strong>
      </div>
      <div class="detail-box">
        <span>خط العرض</span>
        <strong>${place.lat.toFixed(5)}</strong>
      </div>
      <div class="detail-box">
        <span>خط الطول</span>
        <strong>${place.lng.toFixed(5)}</strong>
      </div>
    </div>

    <div class="sheet-actions">
      <a class="map-link primary" href="${mapsUrl}" target="_blank" rel="noreferrer">
        فتح الموقع على Google Maps
      </a>
      <a class="map-link secondary" href="${directionsUrl}" target="_blank" rel="noreferrer">
        فتح المسار وحساب المسافة في Google Maps
      </a>
    </div>

    <p class="note">
      المسافة داخل الصفحة تقريبية بخط مستقيم اعتمادا على الإحداثيات. زر المسار يفتح
      Google Maps لحساب الطريق الفعلي حسب موقعك الحالي.
    </p>
  `;

  sheet.hidden = false;
  sheetBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function hidePlaceSheet() {
  sheet.hidden = true;
  sheetBackdrop.hidden = true;
  document.body.style.overflow = "";
}

gpsBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationStatus.textContent = "المتصفح الحالي لا يدعم GPS.";
    return;
  }

  locationStatus.textContent = "جاري تحديد موقعك...";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      setLocation(position.coords.latitude, position.coords.longitude, "GPS");
    },
    () => {
      locationStatus.textContent = "تعذر الوصول إلى GPS. تأكد من السماح للموقع من المتصفح ثم جرّب مرة تانية.";
    },
    {
      enableHighAccuracy: true,
      timeout: 12000,
      maximumAge: 60000,
    },
  );
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderPlaces();
});

filterChips.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;

  currentFilter = chip.dataset.filter;
  document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
  chip.classList.add("active");
  renderPlaces();
});

closeSheet.addEventListener("click", hidePlaceSheet);
sheetBackdrop.addEventListener("click", hidePlaceSheet);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hidePlaceSheet();
});

renderPlaces();
