const STORAGE_KEY = "qt-diary-entries-v1";

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadAllEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed;
  } catch {
    return {};
  }
}

function saveAllEntries(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (e) {
    alert("저장 중 오류가 발생했습니다. 브라우저 저장 공간을 확인해 주세요.");
    console.error(e);
  }
}

function getCurrentFormValues() {
  return {
    date: document.getElementById("datePicker").value || getTodayISO(),
    weather: document.getElementById("weatherSelect").value || "",
    qt: {
      title: document.getElementById("qtTitle").value,
      body: document.getElementById("qtBody").value,
      paragraphs: document.getElementById("qtParagraphs").value,
      meditation: document.getElementById("qtMeditation").value,
      prayer: document.getElementById("qtPrayer").value,
    },
    diary: {
      importantSchedule: document.getElementById("importantSchedule").value,
      todayDiary: document.getElementById("todayDiary").value,
      thanksPrayer: document.getElementById("thanksPrayer").value,
    },
  };
}

function setFormValues(entry) {
  document.getElementById("qtTitle").value = entry?.qt?.title || "";
  document.getElementById("qtBody").value = entry?.qt?.body || "";
  document.getElementById("qtParagraphs").value = entry?.qt?.paragraphs || "";
  document.getElementById("qtMeditation").value = entry?.qt?.meditation || "";
  document.getElementById("qtPrayer").value = entry?.qt?.prayer || "";

  document.getElementById("importantSchedule").value =
    entry?.diary?.importantSchedule || "";
  document.getElementById("todayDiary").value = entry?.diary?.todayDiary || "";
  document.getElementById("thanksPrayer").value = entry?.diary?.thanksPrayer || "";

  const displayDate = document.getElementById("displayDate");
  const displayWeather = document.getElementById("displayWeather");

  const date = entry?.date || document.getElementById("datePicker").value;
  if (date) {
    displayDate.textContent = date;
    displayDate.classList.add("filled");
  } else {
    displayDate.textContent = "날짜가 선택되지 않았습니다";
    displayDate.classList.remove("filled");
  }

  const weather = entry?.weather || document.getElementById("weatherSelect").value;
  if (weather) {
    displayWeather.textContent = weather;
    displayWeather.classList.add("filled");
  } else {
    displayWeather.textContent = "날씨 선택 없음";
    displayWeather.classList.remove("filled");
  }
}

function onDateOrWeatherChange() {
  const date = document.getElementById("datePicker").value;
  const weather = document.getElementById("weatherSelect").value;

  const displayDate = document.getElementById("displayDate");
  const displayWeather = document.getElementById("displayWeather");

  if (date) {
    displayDate.textContent = date;
    displayDate.classList.add("filled");
  } else {
    displayDate.textContent = "날짜가 선택되지 않았습니다";
    displayDate.classList.remove("filled");
  }

  if (weather) {
    displayWeather.textContent = weather;
    displayWeather.classList.add("filled");
  } else {
    displayWeather.textContent = "날씨 선택 없음";
    displayWeather.classList.remove("filled");
  }

  if (date) {
    const entries = loadAllEntries();
    const entry = entries[date];
    if (entry) {
      setFormValues(entry);
    } else {
      setFormValues({ date, weather });
    }
  }
}

function handleSave() {
  const values = getCurrentFormValues();
  const entries = loadAllEntries();
  entries[values.date] = values;
  saveAllEntries(entries);
  alert("저장되었습니다.");
}

function handleNewEntry() {
  document.getElementById("qtTitle").value = "";
  document.getElementById("qtBody").value = "";
  document.getElementById("qtParagraphs").value = "";
  document.getElementById("qtMeditation").value = "";
  document.getElementById("qtPrayer").value = "";
  document.getElementById("importantSchedule").value = "";
  document.getElementById("todayDiary").value = "";
  document.getElementById("thanksPrayer").value = "";
}

function handleExport() {
  const entries = loadAllEntries();
  const blob = new Blob([JSON.stringify(entries, null, 2)], {
    type: "application/json;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "qt-diary-backup.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function handleImport(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const text = String(e.target?.result || "");
      const data = JSON.parse(text);
      if (typeof data !== "object" || Array.isArray(data)) {
        alert("올바르지 않은 파일 형식입니다.");
        return;
      }
      saveAllEntries(data);
      alert("불러오기 완료! 날짜를 선택해서 내용을 확인해 보세요.");
      const currentDate = document.getElementById("datePicker").value;
      if (currentDate && data[currentDate]) {
        setFormValues(data[currentDate]);
      }
    } catch {
      alert("파일을 읽는 중 오류가 발생했습니다.");
    }
  };
  reader.readAsText(file, "utf-8");
}

function init() {
  const dateInput = document.getElementById("datePicker");
  const weatherSelect = document.getElementById("weatherSelect");
  const saveBtn = document.getElementById("saveBtn");
  const newEntryBtn = document.getElementById("newEntryBtn");
  const exportBtn = document.getElementById("exportBtn");
  const importInput = document.getElementById("importInput");

  const today = getTodayISO();
  dateInput.value = today;

  const entries = loadAllEntries();
  const entry = entries[today];
  if (entry) {
    setFormValues(entry);
    if (entry.weather) {
      weatherSelect.value = entry.weather;
    }
  } else {
    setFormValues({ date: today });
  }

  dateInput.addEventListener("change", onDateOrWeatherChange);
  weatherSelect.addEventListener("change", onDateOrWeatherChange);
  saveBtn.addEventListener("click", handleSave);
  newEntryBtn.addEventListener("click", handleNewEntry);
  exportBtn.addEventListener("click", handleExport);
  importInput.addEventListener("change", handleImport);
}

window.addEventListener("DOMContentLoaded", init);

