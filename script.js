document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".page-section");
  const navLinks = document.querySelectorAll(".nav-link[data-target]");

  function showSection(id) {
    sections.forEach((sec) => sec.classList.add("hidden"));
    const target = document.getElementById(id);
    if (target) target.classList.remove("hidden");
  }

  // Show intro first
  showSection("intro");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showSection(link.dataset.target);
    });
  });

  // Perfume Finder (#quiz-form)
  const quizForm = document.getElementById("quiz-form");
  const resultBox = document.getElementById("recommendation-result");
  const productSelect = document.getElementById("product");
  const orderSizeSelect = document.getElementById("size");

  const perfumePrices = {
    "Royal Amber": { "30 ml": 200, "50 ml": 250 },
    "Suvran": { "30 ml": 200, "50 ml": 250 },
    "Wahag": { "30 ml": 200, "50 ml": 250 },
    "Rudy Mist": { "30 ml": 200, "50 ml": 250 },
    "Flores": { "30 ml": 200, "50 ml": 250 },
    "Velvet Spark": { "30 ml": 200, "50 ml": 250 },
    "Sukkar": { "30 ml": 150, "50 ml": 200 }
  };

  const recommendations = {
    man: {
      Amber: {
        name: "Royal Amber",
        img: "royal amber men.jpg",
        notesImg: "royal.jpg",
        desc: "Amber and warm scent profile."
      },
      Woody: {
        name: "Suvran",
        img: "suvran men.jpeg",
        notesImg: "suvran.jpg",
        desc: "Warmer, richer, and woody with deep character."
      },
      Sugary: {
        name: "Wahag",
        img: "wahag men.jpg",
        notesImg: "wahag.jpg",
        desc: "Woody and deep with a smooth, inviting character."
      },
      Floral: {
        name: "Wahag",
        img: "wahag men.jpg",
        notesImg: "wahag.jpg",
        desc: "Deep and balanced scent for everyday wear."
      },
      Fruity: {
        name: "Wahag",
        img: "wahag men.jpg",
        notesImg: "wahag.jpg",
        desc: "Rich and woody blend with a bold touch."
      }
    },
    woman: {
      Amber: {
        name: "Velvet Spark",
        img: "velvet spark women.jpg",
        notesImg: "velvet.jpg",
        desc: "Fruity and floral blend with a warm, velvety finish."
      },
      Woody: {
        name: "Sukkar",
        img: "sukkar women.jpg",
        notesImg: "sukkar.jpg",
        desc: "Sweet and comforting scent."
      },
      Sugary: {
        name: "Sukkar",
        img: "sukkar women.jpg",
        notesImg: "sukkar.jpg",
        desc: "Most sweet, soft, and comforting."
      },
      Floral: {
        name: "Flores",
        img: "flores women.jpg",
        notesImg: "flores.jpg",
        desc: "Leaning floral, soft, and feminine."
      },
      Fruity: {
        name: "Rudy Mist",
        img: "rudy mist women.jpg",
        notesImg: "rudy mist.jpg",
        desc: "More fruity and refreshing."
      }
    }
  };

  function getPrice(productName, size) {
    return perfumePrices[productName]?.[size] ?? 200;
  }

  if (quizForm) {
    quizForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const gender = document.getElementById("gender").value;
      const fav = document.getElementById("fav").value;
      const size = document.getElementById("quiz-size").value;

      const chosen =
        recommendations[gender]?.[fav] || recommendations.man.Amber;
      const price = getPrice(chosen.name, size);

      resultBox.innerHTML = `
        <div>
          <h3>We recommend: ${chosen.name}</h3>
          <p class="rec-selection">
            <strong>Your Choices:</strong> ${gender} | ${fav} | ${size}
          </p>
          <p class="rec-price">Price: ${price} L.E</p>
          <div class="recommendation-media">
            <div class="rec-box">
              <img class="img" src="${chosen.img}" alt="${chosen.name}" />
              <p class="rec-label">${chosen.name}</p>
            </div>
            <div class="rec-box">
              <img class="img" src="${chosen.notesImg}" alt="${chosen.name} Notes" />
              <p class="rec-label">Notes</p>
            </div>
          </div>
          <p class="rec-desc">${chosen.desc}</p>
          <button type="button" id="order-rec-btn">
            Order ${chosen.name} (${size}) - ${price} L.E
          </button>
        </div>
      `;

      document.getElementById("order-rec-btn").addEventListener("click", () => {
        if (productSelect) productSelect.value = chosen.name;
        if (orderSizeSelect) orderSizeSelect.value = size;
        showSection("Order");
      });
    });
  }

  // Order Form (#order-form)
  const orderForm = document.getElementById("order-form");
  const storeWhatsAppNumber = "201202907649";

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name")?.value.trim() || "Not specified";
      const email = document.getElementById("email")?.value.trim() || "Not specified";
      const phone = document.getElementById("phone")?.value.trim() || "Not specified";
      const address = document.getElementById("address")?.value.trim() || "Not specified";
      const size = orderSizeSelect?.value || "Not specified";
      const paymentWay = document.getElementById("way of paid")?.value || "Not specified";
      const product = productSelect?.value || "Not specified";
      const qty = parseInt(document.getElementById("quantity")?.value || "1", 10) || 1;

      const unitPrice = getPrice(product, size);
      const totalPrice = unitPrice * qty;

      const message =
        `New AURVÉN Order:\n` +
        `------------------\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n` +
        `Address: ${address}\n` +
        `Product: ${product}\n` +
        `Size: ${size}\n` +
        `Quantity: ${qty}\n` +
        `Payment: ${paymentWay}\n` +
        `Total Price: ${totalPrice} L.E`;

      const whatsappUrl = `https://wa.me/${storeWhatsAppNumber}?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      orderForm.reset();
    });
  }
});