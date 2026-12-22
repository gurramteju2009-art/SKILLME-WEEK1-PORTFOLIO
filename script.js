console.log("script.js is running");

// Add a new object here to create a new card
const projects = [
    {
        title: "Personal Portfolio",
        description: "A responsive portfolio with a mobile menu and filterable project cards.",
        tags: ["HTML/CSS", "JavaScript"],
        link: "#home"
    },
    {
        title: "Calculator",
        description: "Simple calculator using JavaScript.",
        tags: ["JavaScript"],
        link: "#"
    },
    {
        title: "C++ Student Management",
        description: "A student management system built in C++.",
        tags: ["C++"],
        link: "#"
    }
];
const container = document.querySelector("#project-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav-links");

// Project cards
function renderProjects(filter = "All") {
    const matches = filter === "All"
        ? projects
        : projects.filter(project => project.tags.includes(filter));

    if (matches.length === 0) {
        container.innerHTML = `<p class="no-projects">No ${filter} projects yet. Coming soon!</p>`;
        return;
    }

    container.innerHTML = matches.map(project => `
        <article class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">
                ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
            </div>
            <a href="${project.link}" class="project-link">View Project →</a>
        </article>
    `).join("");
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        renderProjects(button.dataset.filter);
    });
});

// Mobile menu
function setMenu(isOpen) {
    nav.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = `<i class="fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}"></i>`;
}

menuToggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

renderProjects();
