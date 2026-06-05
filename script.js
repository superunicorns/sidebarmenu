const sidebar = document.querySelector(".sidebar");
const sidebarToggleBtn = document.querySelectorAll(".sidebar-toggle");
const themeToggleBtn = document.getElementById('theme-toggle');
const searchForm = document.querySelector(".search-form");

// apply dark theme if saved or system prefers
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme:dark)").matches;
const shouldUseDarkTheme = savedTheme === "dark" || (!savedTheme && systemPrefersDark);

document.body.classList.toggle("dark-theme", shouldUseDarkTheme);

// toggle sidebar collapsed state on button click
sidebarToggleBtn.forEach(btn => {
  btn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
  })
});

// expand the sidebar when the search form is clicked
searchForm.addEventListener("click", () => {
  if(sidebar.classList.contains("collapsed")) {
    sidebar.classList.remove("collapsed");
    searchForm.querySelector("input").focus();
  }
});

// toggle between themes on theme button click
themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

if(window.innerWidth > 768) {
  sidebar.classList.add("collapsed");
}