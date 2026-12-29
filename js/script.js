(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const menuButton = $(".menu-toggle");
  const nav = $("#site-nav");
  const profilePhoto = $("#profile-photo");
  if (profilePhoto) {
    profilePhoto.addEventListener("error", () => {
      profilePhoto.hidden = true;
      const fallback = $("#photo-fallback");
      if (fallback) fallback.hidden = false;
    }, { once: true });
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      menuButton.setAttribute("aria-label", expanded ? "Abrir menu" : "Fechar menu");
      nav.classList.toggle("is-open", !expanded);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    }));
  }

  $("#current-year").textContent = new Date().getFullYear();

  const words = [
    "Infraestrutura",
    "Redes e Segurança",
    "Monitoramento",
    "Servidores",
    "Firewall",
    "Automação",
    "Backup e Continuidade"
  ];
  const wordTarget = $("#rotating-word");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (wordTarget && reducedMotion) {
    // Com animações reduzidas no sistema, troca a palavra sem o efeito
    // de digitação, para a linha não ficar parada numa área só.
    let index = 0;
    window.setInterval(() => {
      index = (index + 1) % words.length;
      wordTarget.textContent = words[index];
    }, 3000);
  } else if (wordTarget) {
    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = true;
    const tick = () => {
      const word = words[wordIndex];
      let delay;
      if (deleting) {
        charIndex -= 1;
        wordTarget.textContent = word.slice(0, charIndex);
        delay = 45;
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          delay = 350;
        }
      } else {
        const nextWord = words[wordIndex];
        charIndex += 1;
        wordTarget.textContent = nextWord.slice(0, charIndex);
        delay = 85;
        if (charIndex === nextWord.length) {
          deleting = true;
          delay = 2200;
        }
      }
      window.setTimeout(tick, delay);
    };
    window.setTimeout(tick, 2200);
  }

  async function loadGithubProfile() {
    const status = $("#github-status");
    const repoList = $("#repo-list");
    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [profileResponse, reposResponse] = await Promise.all([
        fetch("https://api.github.com/users/asafeponciano", { headers }),
        fetch("https://api.github.com/users/asafeponciano/repos?per_page=100&sort=updated", { headers })
      ]);
      if (!profileResponse.ok || !reposResponse.ok) {
        throw new Error(profileResponse.status === 403 || reposResponse.status === 403
          ? "Limite temporário da API do GitHub. Tente novamente mais tarde."
          : "Não foi possível carregar os dados públicos do GitHub.");
      }
      const [profile, repositories] = await Promise.all([profileResponse.json(), reposResponse.json()]);
      $("#github-name").textContent = profile.name || profile.login;
      $("#github-bio").textContent = profile.bio || "Biografia não informada no GitHub.";
      $("#github-avatar").src = profile.avatar_url;
      $("#repo-count").textContent = profile.public_repos ?? repositories.length;
      $("#followers-count").textContent = profile.followers ?? 0;
      $("#following-count").textContent = profile.following ?? 0;

      const visibleRepos = repositories.filter((repo) => !repo.fork).slice(0, 8);
      repoList.replaceChildren();
      if (!visibleRepos.length) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "Nenhum repositório público original encontrado.";
        repoList.append(empty);
      } else {
        visibleRepos.forEach((repo) => {
          const article = document.createElement("article");
          article.className = "repo-item";
          const link = document.createElement("a");
          link.href = repo.html_url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = repo.name;
          const description = document.createElement("p");
          description.textContent = repo.description || "Sem descrição informada.";
          const meta = document.createElement("div");
          meta.className = "repo-meta";
          meta.textContent = [repo.language || "Linguagem não informada", `★ ${repo.stargazers_count}`].join(" · ");
          article.append(link, description, meta);
          repoList.append(article);
        });
      }
      status.textContent = "Dados atualizados pela API pública.";
    } catch (error) {
      status.textContent = error.message;
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Os dados não estão disponíveis no momento. Acesse o perfil diretamente pelo GitHub.";
      repoList.replaceChildren(empty);
    }
  }
  loadGithubProfile();

  const form = $("#contact-form");
  const feedback = $("#form-feedback");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = [...form.querySelectorAll("input, textarea")];
      let valid = true;
      fields.forEach((field) => {
        const fieldValid = field.checkValidity();
        field.setAttribute("aria-invalid", String(!fieldValid));
        if (!fieldValid) valid = false;
      });
      if (!valid) {
        feedback.textContent = "Revise os campos destacados. Nenhuma mensagem foi enviada.";
        form.querySelector(":invalid")?.focus();
        return;
      }
      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const message = form.querySelector("#message").value.trim();
      const subject = encodeURIComponent(`Contato pelo portfólio — ${name}`);
      const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
      feedback.textContent = "Abrindo seu aplicativo de e-mail com a mensagem pronta. É só revisar e enviar.";
      window.location.href = `mailto:asafeponciano@gmail.com?subject=${subject}&body=${body}`;
    });
    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
    });
  }
})();