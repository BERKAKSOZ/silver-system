const form = document.getElementById("diaryForm");
const diaryList = document.getElementById("diaryList");
const kanarya = document.getElementById("kanarya");

let diaries = JSON.parse(localStorage.getItem("diaries")) || [];

// Günlüğü ekrana bas
function displayDiaries() {
  diaryList.innerHTML = "";
  diaries.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${entry.date}</strong> - ${entry.emoji}<br>
      ${entry.summary}
      <button class="delete" onclick="deleteDiary(${index})">🗑️</button>
    `;
    diaryList.appendChild(li);
  });
}

// Yeni günlük ekle
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const date = document.getElementById("date").value;
  const summary = document.getElementById("summary").value;
  const emoji = document.querySelector("input[name='emoji']:checked").value;

  diaries.push({ date, summary, emoji });
  localStorage.setItem("diaries", JSON.stringify(diaries));

  displayDiaries();
  form.reset();
});

// Silme işlemi
function deleteDiary(index) {
  diaries.splice(index, 1);
  localStorage.setItem("diaries", JSON.stringify(diaries));
  displayDiaries();
}

// 🟡🔵 Kanarya üçgen yolu animasyonu
let points = [
  { x: 50, y: 50 },
  { x: window.innerWidth - 100, y: 100 },
  { x: window.innerWidth / 2, y: window.innerHeight - 150 },
];

let current = 0;
function moveKanarya() {
  const next = points[current];
  kanarya.style.transform = `translate(${next.x}px, ${next.y}px)`;
  current = (current + 1) % points.length;
  setTimeout(moveKanarya, 4000); // 4 saniyede bir hareket
}

moveKanarya();
displayDiaries();
