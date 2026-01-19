const githubUsername = "hhofund";
const reposContainer = document.getElementById("repos-container");
const reposLoading = document.getElementById("repos-loading");
const reposError = document.getElementById("repos-error");
const refreshBtn = document.getElementById("refresh-btn");

let allRepos = [];

let searchInput = document.createElement("input");
searchInput.type = "text";
searchInput.placeholder = "Search repositories...";
searchInput.className = "repos-search";

if (reposContainer && reposLoading && reposError && refreshBtn) { 
  reposContainer.before(searchInput);

  searchInput.addEventListener("input", function () {
    renderRepositories(filterRepositories(searchInput.value));
  });

  function fetchRepositories() {
    reposLoading.style.display = "block";
    reposError.innerHTML = "";
    reposContainer.innerHTML = "";
    searchInput.value = "";

    fetch("https://api.github.com/users/" + githubUsername + "/repos?sort=stars&direction=desc&per_page=20")
      .then(function(response) {
        return response.json();
      })
      .then(function(repos) {
        reposLoading.style.display = "none";
        allRepos = repos;
        renderRepositories(allRepos);
      })
      .catch(function() {
        reposLoading.style.display = "none";
        reposError.innerHTML = "Could not load repositories.";
      });
  }

  function filterRepositories(text) {
    let q = text.toLowerCase().trim();
    if (q === "") return allRepos;

    let result = [];
    for (let i = 0; i < allRepos.length; i++) {
      let name = allRepos[i].name.toLowerCase();
      let description = allRepos[i].description;
      let descLower = description ? description.toLowerCase() : "";
      
      if (name.includes(q) || descLower.includes(q)) {
        result.push(allRepos[i]);
      }
    }
    return result;
  }

  function renderRepositories(repos) {
    reposContainer.innerHTML = "";
    
    if (repos.length === 0) {
      reposContainer.innerHTML = "<p>NO REPOS FOUND.</p>";
      return;
    }

    for (let i = 0; i < repos.length; i++) {
      let repo = repos[i];
      let description = repo.description;
      if (description === null) {
        description = "NO DESCRIPTION AVAILABLE";
      }
      
      let repoCard = document.createElement("a");
      repoCard.href = repo.html_url;
      repoCard.target = "_blank";
      repoCard.className = "repo-card";
      
      let title = document.createElement("h3");
      title.textContent = repo.name;
      
      let desc = document.createElement("p");
      desc.textContent = description;
      
      let info = document.createElement("div");
      info.className = "repo-meta";
      
      if (repo.language) {
        let lang = document.createElement("span");
        lang.className = "language";
        lang.textContent = repo.language;
        info.appendChild(lang);
      }
      
      repoCard.appendChild(title);
      repoCard.appendChild(desc);
      repoCard.appendChild(info);
      
      reposContainer.appendChild(repoCard);
    }
  }

  refreshBtn.addEventListener("click", function() {
    fetchRepositories();
  });

  fetchRepositories();
}