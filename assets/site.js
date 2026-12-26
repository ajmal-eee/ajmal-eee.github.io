// Shared header, footer, dark mode, scroll effects and photo lightbox.
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  const pages = [
    ["index.html", "Home"],
    ["index.html#about", "About"],
    ["research.html", "Research"],
    ["projects.html", "Projects"],
    ["library.html", "EEE Library"],
  ];
  const here = location.pathname.split("/").pop() || "index.html";

  const header = document.createElement("header");
  header.className = "site";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html"><img src="assets/img/portrait.jpg" alt="">Ajmal Ahmed Shakib</a>
      <nav class="main" id="mainNav" aria-label="Main">
        ${pages.map(([href, label]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
      <button class="icon-btn" id="menuBtn" aria-label="Menu">☰</button>
      <button class="icon-btn" id="themeBtn" aria-label="Toggle dark mode">◐</button>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site";
  footer.innerHTML = `
    <div class="wrap">
      <div class="grid">
        <div>
          <h4>Ajmal Ahmed Shakib</h4>
          <p>Lecturer, Department of Electrical &amp; Electronic Engineering<br>Chittagong University of Engineering &amp; Technology (CUET)<br>Raozan, Chattogram-4349, Bangladesh</p>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="index.html#about">About</a><a href="research.html">Research</a><a href="projects.html">Projects</a><a href="library.html">EEE Library</a>
        </div>
        <div>
          <h4>Connect</h4>
          <a href="mailto:ajmal.ahmed1898@gmail.com">ajmal.ahmed1898@gmail.com</a>
          <a href="https://scholar.google.com/citations?user=5PDAMQUAAAAJ&amp;hl=en">Google Scholar</a>
          <a href="https://www.linkedin.com/in/ajmal-ahmed-shakib-0a03a8274">LinkedIn</a>
          <a href="https://www.youtube.com/@ajmalahmedshakib">YouTube</a>
        </div>
      </div>
      <div class="copy">© ${new Date().getFullYear()} Ajmal Ahmed Shakib. All rights reserved.</div>
    </div>`;
  document.body.append(footer);

  document.getElementById("themeBtn").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  };
  const nav = document.getElementById("mainNav");
  document.getElementById("menuBtn").onclick = () => nav.classList.toggle("open");
  nav.addEventListener("click", () => nav.classList.remove("open"));

  const onScroll = () => header.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Lightbox for gallery photos
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = "<div><img alt=''><p></p></div>";
  document.body.append(box);
  box.onclick = () => box.classList.remove("open");
  addEventListener("keydown", (e) => { if (e.key === "Escape") box.classList.remove("open"); });
  document.querySelectorAll(".gallery figure").forEach((fig) => {
    fig.onclick = () => {
      const img = fig.querySelector("img");
      box.querySelector("img").src = img.src;
      box.querySelector("p").textContent = fig.querySelector("figcaption")?.textContent || "";
      box.classList.add("open");
    };
  });
})();
