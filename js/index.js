document.addEventListener("DOMContentLoaded", () => {

  const slidesContainer = document.querySelector(".slides");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  let current = 0;
  let slides = [];

  // Get category from URL
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('category');

  fetch("../data/products.json")
    .then(res => res.json())
    .then(products => {

      /* ========== HERO SLIDES ========== */
      const heroProducts = products.slice(0, 3);
      heroProducts.forEach((p, index) => {
        const slide = document.createElement("div");
        slide.className = "slide";
        if (index === 0) slide.classList.add("active");

        slide.innerHTML = `
          <img src="https://picsum.photos/seed/${encodeURIComponent(p.category)}/1200/400">
          <div class="slide-text">
            <h2>${p.name}</h2>
            <p>${p.category}</p>
          </div>
        `;
        slidesContainer.appendChild(slide);
      });

      slides = document.querySelectorAll(".slide");
      prevBtn.addEventListener("click", prevSlide);
      nextBtn.addEventListener("click", nextSlide);
      setInterval(nextSlide, 2000);

      /* ========== FEATURED PRODUCTS / CATEGORY FILTER ========== */
      const featuredList = document.getElementById("featured-list");

      // Filter products if a category is selected
      const filteredProducts = category 
        ? products.filter(p => p.category === category) 
        : products.slice(0, 4); // default to first 4 if no category

      filteredProducts.forEach(p => {
        const img = `https://picsum.photos/seed/${encodeURIComponent(p.category)}/300/200`;
        featuredList.innerHTML += `
          <li onclick="location.href='product.html?id=${p.id}'">
            <img src="${img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>$${p.price.toFixed(2)}</p>
          </li>
        `;
      });
    });

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  function nextSlide() {
    if (!slides.length) return;
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  function prevSlide() {
    if (!slides.length) return;
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  }

});
