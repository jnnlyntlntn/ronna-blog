/* Blog logic: renders the post list (with search + filter),
   the single post page, the home page preview, and the contact form. */
(function () {
  const sorted = [...POSTS].sort((a, b) => a.order - b.order);

  const readingTime = (html) => {
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  };
  const fmtDate = (d) =>
    new Date(d).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });

  function cardHTML(p) {
    return `
      <article class="card reveal">
        <span class="tag">${GROUP_LABEL[p.group]}</span>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="meta">${fmtDate(p.date)} · ${readingTime(p.content)} min read</div>
        <a class="read-more" href="post.html?id=${p.id}">Read post →</a>
      </article>`;
  }

  // ---- Posts page: search + filter ----
  const list = document.getElementById("post-list");
  if (list) {
    const search = document.getElementById("search");
    const chips = document.querySelectorAll(".chip");
    let filter = "all";

    const render = () => {
      const q = search.value.trim().toLowerCase();
      const shown = sorted.filter((p) =>
        (filter === "all" || p.group === filter) &&
        (p.title + " " + p.summary).toLowerCase().includes(q));
      list.innerHTML = shown.length
        ? shown.map(cardHTML).join("")
        : `<p class="empty">No posts match your search.</p>`;
      list.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    };

    search.addEventListener("input", render);
    chips.forEach((chip) => chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      filter = chip.dataset.filter;
      render();
    }));
    render();
  }

  // ---- Home page: latest posts preview ----
  const preview = document.getElementById("home-posts");
  if (preview) preview.innerHTML = sorted.slice(0, 4).map(cardHTML).join("");

  // ---- Single post page ----
  const postBox = document.getElementById("post");
  if (postBox) {
    const id = new URLSearchParams(location.search).get("id");
    const idx = sorted.findIndex((p) => p.id === id);
    if (idx === -1) {
      postBox.innerHTML = `<h1>Post not found</h1><p><a href="posts.html">Back to all posts</a></p>`;
    } else {
      const p = sorted[idx];
      document.title = `${p.title} | Journey Blog`;
      const prev = sorted[idx - 1], next = sorted[idx + 1];
      postBox.innerHTML = `
        <span class="tag card-tag" style="display:inline-block;background:var(--pink-100);color:var(--pink-600);padding:.2rem .8rem;border-radius:999px;font-size:.8rem;font-weight:600;margin-bottom:1rem">${GROUP_LABEL[p.group]}</span>
        <h1>${p.title}</h1>
        <div class="post-meta">${fmtDate(p.date)} · ${readingTime(p.content)} min read</div>
        ${p.content}
        <div class="post-nav">
          ${prev ? `<a class="btn btn-outline" href="post.html?id=${prev.id}">← ${prev.title}</a>` : "<span></span>"}
          ${next ? `<a class="btn" href="post.html?id=${next.id}">${next.title} →</a>` : ""}
        </div>`;

      // reading progress bar
      const bar = document.getElementById("reading-progress");
      window.addEventListener("scroll", () => {
        const h = document.documentElement;
        const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
        bar.style.width = pct + "%";
      });
    }
  }

  // ---- OJT hours progress bar (home page) ----
  const bar = document.getElementById("ojt-bar");
  if (bar) {
    const done = Number(bar.dataset.done);      // change data-done in index.html
    const total = Number(bar.dataset.total);
    const pct = Math.min(100, Math.round((done / total) * 100));
    document.getElementById("ojt-text").textContent = `${done} / ${total} hours (${pct}%)`;
    setTimeout(() => (bar.style.width = pct + "%"), 300);
  }

  // ---- Contact form (validation + opens email app) ----
  const form = document.getElementById("contact-form");
  if (form) {
    const EMAIL = "your-email@example.com"; // TODO: put your real email here
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      let ok = true;

      setErr("name", name ? "" : "Please enter your name."); if (!name) ok = false;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      setErr("email", emailOk ? "" : "Please enter a valid email."); if (!emailOk) ok = false;
      setErr("message", message.length >= 10 ? "" : "Message must be at least 10 characters."); if (message.length < 10) ok = false;
      if (!ok) return;

      const subject = encodeURIComponent(`Message from ${name} (Journey Blog)`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
      location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      document.getElementById("form-status").textContent = "Thank you! Your email app should open now 💌";
      form.reset();
    });
    function setErr(field, msg) { document.getElementById("err-" + field).textContent = msg; }
  }
})();
