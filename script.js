const products = [
  { name: "Nike Running Shoes", category: "shoes" },
  { name: "Adidas Sneakers", category: "shoes" },
  { name: "Polo T-Shirt", category: "shirts" },
  { name: "Formal Shirt", category: "shirts" },
  { name: "Bluetooth Speaker", category: "gadgets" },
  { name: "Smart Watch", category: "gadgets" },
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");

// Function to render products based on category
function displayProducts(category) {
  productList.innerHTML = ""; // Clear previous items

  const filtered = category === "all"
    ? products
    : products.filter(product => product.category === category);

  if (filtered.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }

  filtered.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `<h3>${product.name}</h3><p>Category: ${product.category}</p>`;
    productList.appendChild(div);
  });
}

// Initial load
displayProducts("all");

// On dropdown change
categoryFilter.addEventListener("change", (e) => {
  displayProducts(e.target.value);
});
