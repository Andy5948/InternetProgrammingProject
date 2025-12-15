document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("search-input");
  const dropdown = document.getElementById("search-dropdown");
  let products = [];

  fetch("../data/products.json")
    .then(res => res.json())
    .then(data => products = data);

  function showSuggestions(query) {
    dropdown.innerHTML = "";
    if (!query) {
      dropdown.style.display = "none";
      return;
    }

    const matches = products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

    matches.forEach(p => {
      const div = document.createElement("div");
      div.innerHTML = p.name.replace(
        new RegExp(query, "gi"),
        match => `<mark>${match}</mark>`
      );

      div.addEventListener("click", () => {
        window.location.href = `product.html?id=${p.id}`;
      });

      dropdown.appendChild(div);
    });

    dropdown.style.display = matches.length ? "block" : "none";
  }

  input.addEventListener("input", () => {
    const query = input.value.trim();
    showSuggestions(query);
  });

  document.addEventListener("click", e => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const firstMatch = products.find(p =>
        p.name.toLowerCase().includes(input.value.trim().toLowerCase())
      );
      if (firstMatch) window.location.href = `product.html?id=${firstMatch.id}`;
    }
  });
});
