const CURRENCY = "₦";

const products = [
  {
    id: 1,
    name: "Kids water bottle",
    price: 12000,
    category: "Items",
    image: "goods1.jpg",
    description: "A reusable water bottle for kids, made from safe and durable materials.",
    sellerName: "Chidy Nma Ventures Enterprise",
    whatsapp: "2348095876060",
    phone: "+2348095876060",
    location: "Sapele Road, Benin City"
  },
  {
    id: 2,
    name: "Leather Crossbody Bag",
    price: 22500,
    category: "Fashion",
    image: "https://unsplash.com",
    description: "Handcrafted genuine leather bag with adjustable strap and brass hardware.",
    sellerName: "Chidy Nma Ventures Enterprise",
    whatsapp: "2348095876060",
    phone: "+2348095876060",
    location: "Sapele Road, Benin City"
  }
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const modalBackdrop = document.getElementById("modalBackdrop");

const categories = ["All", ...new Set(products.map(p => p.category))];
categories.forEach(cat => {
  if (cat !== "All") {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  }
});

function formatPrice(amount) {
  return CURRENCY + amount.toLocaleString();
}

function buildWhatsAppLink(product) {
  const text = `Hello ${product.sellerName}, I'm interested in "${product.name}" listed for ${formatPrice(product.price)}. Is it still available?`;
  return `https://wa.me/${product.whatsapp}?text=${encodeURIComponent(text)}`;
}


function renderProducts() {
  const term = searchInput.value.toLowerCase();
  const selectedCat = categoryFilter.value;

  const filtered = products.filter(p => {
    const matchesCat = selectedCat === "All" || p.category === selectedCat;
    const matchesText = p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term);
    return matchesCat && matchesText;
  });

  grid.innerHTML = filtered.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}" />
      <div class="card-body">
        <div class="badge">${p.category}</div>
        <div class="title">${p.name}</div>
        <div class="price">${formatPrice(p.price)}</div>
        <div class="desc">${p.description}</div>
        <div class="actions">
          <button class="btn btn-detail" onclick="openModal(${p.id})">Details</button>
          <a class="btn btn-wa" href="${buildWhatsAppLink(p)}" target="_blank" rel="noopener">Contact Seller</a>
        </div>
      </div>
    </div>
  `).join("");
}

function openModal(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  document.getElementById("modalImg").src = p.image;
  document.getElementById("modalCategory").textContent = p.category;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalPrice").textContent = formatPrice(p.price);
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("modalSeller").innerHTML = `
    <strong>Seller:</strong> ${p.sellerName}<br>
    <strong>Location:</strong> ${p.location}<br>
    <strong>Phone:</strong> ${p.phone}
  `;
  document.getElementById("modalWaBtn").href = buildWhatsAppLink(p);
  document.getElementById("modalCallBtn").href = `tel:${p.phone}`;
  modalBackdrop.style.display = "flex";
}

document.getElementById("closeModal").onclick = () => {
  modalBackdrop.style.display = "none";
};

modalBackdrop.onclick = (e) => {
  if (e.target === modalBackdrop) modalBackdrop.style.display = "none";
};

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);

renderProducts();
