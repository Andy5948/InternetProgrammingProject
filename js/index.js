document.addEventListener("DOMContentLoaded", () => {

  /* ======= SELECTORS ======= */
  const slidesContainer = document.querySelector(".slides");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  const featuredList = document.getElementById("featured-list");
  const cartCount = document.getElementById('cart-count');

  let current = 0;
  let slides = [];
  let productsData = [];

  /* ======= CART FUNCTIONS ======= */
  function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
  }

  function updateCartCount() {
    if (cartCount) cartCount.textContent = getCart().length;
  }

  // Update badge on page load
  updateCartCount();

  /* ======= GET CATEGORY FROM URL ======= */
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('category');

  /* ======= FETCH PRODUCTS ======= */
  fetch("../data/products.json")
    .then(res => res.json())
    .then(products => {
      productsData = products;

      createHeroSlides(products);
      showFeaturedProducts(category);
    })
    .catch(err => console.error("Error loading products:", err));

  /* ======= HERO SLIDER ======= */
  function createHeroSlides(products) {
    const heroProducts = products.slice(0, 3);

    heroProducts.forEach((p, index) => {
      const slide = document.createElement("div");
      slide.className = "slide";
      if (index === 0) slide.classList.add("active");

      slide.innerHTML = `
        <img src="https://picsum.photos/seed/${encodeURIComponent(p.category)}/1200/400" alt="${p.name}">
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

    setInterval(nextSlide, 2000); // auto-slide every 3 seconds
  }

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

  /* ======= FEATURED PRODUCTS ======= */
  function showFeaturedProducts(categoryFilter) {
    featuredList.innerHTML = "";

    const filtered = categoryFilter && categoryFilter !== "All"
      ? productsData.filter(p => p.category === categoryFilter)
      : productsData.slice(0, 4); // default: first 4

    filtered.forEach(p => {
      const li = document.createElement("li");

      li.innerHTML = `
        <img src="https://picsum.photos/seed/${encodeURIComponent(p.category)}/300/200" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price.toFixed(2)}</p>
      `;

      // Navigate to product page on image/title click
      li.querySelector("img").addEventListener("click", () => {
        location.href = `product.html?id=${p.id}`;
      });
      li.querySelector("h3").addEventListener("click", () => {
        location.href = `product.html?id=${p.id}`;
      });

      featuredList.appendChild(li);
    });
  }

});
