let characters = [];

// ===== ЗАГРУЗКА JSON =====
fetch("data/characters.json")
  .then(response => response.json())
  .then(data => {
    characters = data;
    render(characters);
  })
  .catch(error => {
    console.error("Ошибка загрузки JSON:", error);
  });

// ===== ЭЛЕМЕНТЫ =====
const container = document.getElementById("characters");
const searchInput = document.getElementById("search");
const filterSelect = document.getElementById("filter");

// ===== ОТРИСОВКА =====
function render(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>Ничего не найдено</p>";
    return;
  }

  list.forEach(char => {
    const article = document.createElement("article");

    article.innerHTML = `
      <img src="${char.image}" alt="${char.name}">
      <h3>${char.name}</h3>
      <p>${char.description}</p>
      <small>${char.type}</small>
    `;

    container.appendChild(article);
  });
}

// ===== ПОИСК + ФИЛЬТР =====
function update() {
  const searchText = searchInput.value.toLowerCase();
  const filterValue = filterSelect.value;

  const filtered = characters.filter(char => {
    const matchesName = char.name.toLowerCase().includes(searchText);
    const matchesType =
      filterValue === "all" || char.type === filterValue;

    return matchesName && matchesType;
  });

  render(filtered);
}

// ===== СОБЫТИЯ =====
searchInput.addEventListener("input", update);
filterSelect.addEventListener("change", update);