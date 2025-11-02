function scrollToContact() {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  try {
    const res = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
    const data = await res.json();
    document.getElementById("response").innerText = data.message || "Message sent!";
    e.target.reset();
  } catch (err) {
    document.getElementById("response").innerText = "Could not send message; run the server.";
  }
});


function typeEffect(element, text, speed = 100, delay = 0, loop = false) {
  let i = 0;
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (loop) {
      setTimeout(() => {
        element.innerHTML = "";
        i = 0;
        type();
      }, 2000);
    }
  }
  setTimeout(type, delay);
}


const projects = [
  { title: "Chat AI", desc: "Interface with typing animation and auto-scroll." },
  { title: "E-Learning Platform", desc: "Bootstrap-based responsive UI with interactive elements." },
  { title: "E-commerce", desc: "Product listings, cart, and admin dashboard." },
  { title: "Travel Website", desc: "Animated hero, destination filters, and live review section." },
];

function loadProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  projects.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
    grid.appendChild(card);
    setTimeout(() => card.classList.add("show"), 200 * i);
  });
}


function revealOnScroll() {
  ["about", "projects", "contact"].forEach((id) => {
    const section = document.getElementById(id);
    const triggerBottom = window.innerHeight * 0.8;
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) section.classList.add("show");
    else section.classList.remove("show");
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


window.onload = () => {
  const logo = document.getElementById("logo");
  const intro = document.getElementById("intro");
  if (logo && intro) {
    typeEffect(logo, "Portfoliyo", 120, 200, true);
    typeEffect(intro, "Hello, I'm Divya Pandey", 100, 600, true);
  }
  loadProjects();
  revealOnScroll();
};

