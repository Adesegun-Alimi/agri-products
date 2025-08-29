const productsContainer = document.getElementById("products");
const searchBar = document.getElementById("search-bar");
const categoryFilter = document.getElementById("category-filter");
let products = []; // loaded from JSON

function displayProducts(items) {
  productsContainer.innerHTML = "";
  if (items.length === 0) {
    productsContainer.innerHTML = "<p>No products found.</p>";
    return;
  }
  items.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="profit">Profitability: ${product.profitability}</p>
      <p><strong>Category:</strong> ${product.category}</p>
    `;

    productsContainer.appendChild(card);
  });
}

// Load products from JSON
fetch("product.json")
  .then(response => response.json())
  .then(data => {
    products = data;
    displayProducts(products);
  })
  .catch(error => console.error("Error loading products:", error));

// Apply filters
function applyFilters() {
  const query = searchBar.value.toLowerCase();
  const category = categoryFilter.value;

  let filtered = products.filter(p => 
    p.name.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
  );

  if (category !== "All") {
    filtered = filtered.filter(p => p.category === category);
  }

  displayProducts(filtered);
}

// Event listeners
searchBar.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
