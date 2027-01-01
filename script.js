// 1. Your projects: add a new { } block for each one
const projects = [
  {
    title: "Google Fit analysis",
    description: "Write what question you asked and what you found.",
    link: "https://github.com/Subhash-25670/MY_Google_fit_Analysis"
  },
  {
    title: "Excel project",
    description: "Write what data you used and what the result shows.",
    link: "https://github.com/Subhash-25670/Excel_project"
  }
];

// 2. Replace the cards written in HTML with cards from the list
const section = document.querySelector("#projects");
section.querySelectorAll("article").forEach(card => card.remove());

projects.forEach(project => {
  const card = document.createElement("article");
  const heading = document.createElement("h3");
  const link = document.createElement("a");
  const text = document.createElement("p");

  link.href = project.link;
  link.textContent = project.title;
  text.textContent = project.description;

  heading.append(link);
  card.append(heading, text);
  section.append(card);
});

// 3. Highlight the selected tab
const tabs = document.querySelectorAll("nav a");

function highlightTab() {
  const current = location.hash || "#about";
  tabs.forEach(tab => {
    tab.classList.toggle("active", tab.getAttribute("href") === current);
  });
}

window.addEventListener("hashchange", highlightTab);
highlightTab();
