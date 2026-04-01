// ================= IMAGE SLIDER =================
const images = [
  "assets/images/prod/scent2.png",
  "assets/images/prod/orng.png", 
  "assets/images/prod/orng-prod.png",
  "assets/images/prod/flower-prod.png",
];

let current = 0;
const mainImg = document.getElementById("mainImg");

function showImg(i) {
  if (i < 0) i = images.length - 1;
  if (i >= images.length) i = 0;

  current = i;
  mainImg.src = images[current];
  
  // Dots highlight ONLY
  document.querySelectorAll(".dots span").forEach((dot, idx) => {
    dot.style.background = idx === current ? "#032E15" : "gray";
  });
}

function nextImg() { showImg(current + 1); }
function prevImg() { showImg(current - 1); }
function setImg(i) { showImg(i); }

// ================= SEARCH + MOBILE MENU =================
document.querySelector('.search img').onclick = () => {
  const input = document.createElement('input');
  input.placeholder = 'Search...';
  input.onkeypress = e => {
    if (e.key === 'Enter') {
      alert('Searching: ' + input.value);
      input.remove(); // Reset to icon
    }
  };
  document.querySelector('.right').append(input);
  input.focus();
};


// ================= ACCORDION =================
function toggleCard(header) {
  const card = header.parentElement;
  const isActive = card.classList.contains("active");

  document.querySelectorAll(".accordion .card").forEach(c => {
    c.classList.remove("active");
    c.querySelector("span").textContent = "+";
  });

  if (!isActive) {
    card.classList.add("active");
    header.querySelector("span").textContent = "−";
  }
}


// ================= SUBSCRIPTION TOGGLE =================
function togglePlan(plan) {
  // Hide all content
  document.querySelectorAll('.plan-content').forEach(content => {
    content.classList.remove('active');
  });
  
  // Show selected content
  if (plan === 'single') {
    document.getElementById('singleContent').classList.add('active');
  } else {
    document.getElementById('doubleContent').classList.add('active');
  }
  
  updateCartLink();
}


// ================= CART LINK =================
let selectedFragrance = "f1";

function selectFragrance(f) {
  selectedFragrance = f;
  updateCartLink();
}

function updateCartLink() {
  const plan = document.querySelector('input[name="plan"]:checked');
  const cartBtn = document.getElementById("cartBtn");

  if (!plan) return;

  const planVal = plan.parentElement.innerText.includes("Double") ? "double" : "single";
  cartBtn.href = `#${selectedFragrance}-${planVal}`;
}


// ================= FRAGRANCE CLICK HANDLER =================
document.addEventListener("click", (e) => {
  if (e.target.matches(".fragrance img")) {
    // Remove all active states
    document.querySelectorAll(".fragrance img").forEach(img => img.classList.remove("active"));
    
    // Add active to clicked
    e.target.classList.add("active");
    
    const fragrances = ["f1", "f2", "f3"];
    const index = Array.from(e.target.parentElement.children).indexOf(e.target);
    selectFragrance(fragrances[index]);
  }
});


// ================= BUTTON ACTIONS =================
document.querySelectorAll(".shop-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelector(".product-section").scrollIntoView({ behavior: "smooth" });
  };
});

document.querySelector(".cta").onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.getElementById("cartBtn").onclick = (e) => {
  e.preventDefault();
  const plan = document.querySelector('input[name="plan"]:checked');
  let price = plan?.parentElement.innerText.includes("169") ? 169.99 : 99.99;
  alert(`Added to cart successfully! Total: $${price}`);
};

// Newsletter form
document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  const email = e.target.querySelector("input").value;
  alert(/@gmail\.com$/.test(email) ? "Subscribed!" : "Enter Valid Gmail address");
  e.target.reset();  // This clears input - remove input.value = ""
};


// ================= STATS =================
const counters = document.querySelectorAll(".count");
let started = false;

window.addEventListener("scroll", () => {
  const section = document.querySelector(".stats");
  const top = section.getBoundingClientRect().top;

  if (top < window.innerHeight && !started) {
    counters.forEach(counter => {
      let target = +counter.dataset.target;
      let count = 0;

      const update = () => {
        if (count < target) {
          count++;
          counter.innerText = count + "%";
          setTimeout(update, 15);
        }
      };
      update();
    });
    started = true;
  }
});

// set default selected fragrance
document.querySelectorAll(".fragrance img")[0].classList.add("active");
selectFragrance("f1");

document.querySelector(".menu-btn").onclick = () => {
  document.querySelector(".nav").classList.toggle("active");
};