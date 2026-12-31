const form = document.querySelector("[data-search-form]");
const input = document.querySelector("[data-search-input]");
const clearBtn = document.querySelector("[data-search-clear]");
const statusEl = document.querySelector("[data-search-status]");
const resultsEl = document.querySelector("[data-search-results]");

if (form && input && statusEl && resultsEl) {
  const indexUrl = form.dataset.indexUrl || "/index.json";
  const tagsBase = form.dataset.tagsBase || "/tags/";
  let indexData = null;
  let loadError = false;

  const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const appendHighlightedText = (parent, text, terms) => {
    if (!text) return;
    if (!terms.length) {
      parent.appendChild(document.createTextNode(text));
      return;
    }

    const pattern = terms.map(escapeRegExp).filter(Boolean).join("|");
    if (!pattern) {
      parent.appendChild(document.createTextNode(text));
      return;
    }

    const regex = new RegExp(`(${pattern})`, "giu");
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const mark = document.createElement("mark");
      mark.className = "search-highlight";
      mark.textContent = match[0];
      parent.appendChild(mark);
      lastIndex = regex.lastIndex;
      if (match[0].length === 0) break;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  };

  const renderEmpty = (message) => {
    resultsEl.textContent = "";
    const box = document.createElement("p");
    box.className = "empty-state";
    box.textContent = message;
    resultsEl.appendChild(box);
  };

  const renderResults = (rawQuery) => {
    const query = rawQuery.trim();
    const url = new URL(window.location.href);
    if (query) {
      url.searchParams.set("q", query);
    } else {
      url.searchParams.delete("q");
    }
    window.history.replaceState({}, "", url.toString());

    if (loadError) {
      statusEl.textContent = "Search index could not be loaded.";
      renderEmpty("Reload the page to try loading the search index again.");
      return;
    }

    if (!indexData) {
      statusEl.textContent = "Loading search index…";
      return;
    }

    if (!query) {
      statusEl.textContent = `${indexData.length} indexed posts. Type a keyword in English or বাংলা.`;
      resultsEl.textContent = "";
      return;
    }

    const terms = query
      .toLocaleLowerCase()
      .split(/\s+/u)
      .filter(Boolean);

    const scored = [];
    for (const item of indexData) {
      const titleLower = (item.title || "").toLocaleLowerCase();
      const summaryLower = (item.summary || "").toLocaleLowerCase();
      const tagsText = Array.isArray(item.tags) ? item.tags.join(" ") : "";
      const tagsLower = tagsText.toLocaleLowerCase();
      const contentLower = (item.content || "").toLocaleLowerCase();
      const haystack = `${titleLower} ${summaryLower} ${tagsLower} ${contentLower}`;

      if (!terms.every((term) => haystack.includes(term))) continue;

      let score = 0;
      for (const term of terms) {
        if (titleLower.includes(term)) score += 6;
        if (tagsLower.includes(term)) score += 4;
        if (summaryLower.includes(term)) score += 3;
        if (contentLower.includes(term)) score += 1;
      }
      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    statusEl.textContent =
      scored.length === 1
        ? `1 result for “${query}”.`
        : `${scored.length} results for “${query}”.`;

    resultsEl.textContent = "";
    if (!scored.length) {
      renderEmpty(`No posts matched “${query}”. Try a shorter keyword or browse Archives.`);
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const { item } of scored) {
      const card = document.createElement("article");
      card.className = "post-card";
      if (item.lang) card.setAttribute("lang", item.lang);

      if (item.thumbnail) {
        const thumbWrap = document.createElement("div");
        thumbWrap.className = "post-thumb";
        const img = document.createElement("img");
        img.src = item.thumbnail;
        img.alt = item.thumbnailAlt || item.title || "";
        img.loading = "lazy";
        img.decoding = "async";
        thumbWrap.appendChild(img);
        card.appendChild(thumbWrap);
      }

      const title = document.createElement("h2");
      title.className = "post-card-title";
      const link = document.createElement("a");
      link.className = "post-card-link";
      link.href = item.permalink;
      appendHighlightedText(link, item.title || "", terms);
      title.appendChild(link);
      card.appendChild(title);

      if (item.summary) {
        const summary = document.createElement("p");
        summary.className = "post-card-summary";
        appendHighlightedText(summary, item.summary, terms);
        card.appendChild(summary);
      }

      const footer = document.createElement("div");
      footer.className = "post-card-footer";

      const meta = document.createElement("div");
      meta.className = "meta-row";

      if (item.date) {
        const dateEl = document.createElement("time");
        dateEl.className = "meta-item";
        dateEl.textContent = item.date;
        meta.appendChild(dateEl);
      }

      if (item.readingTime) {
        const rtEl = document.createElement("span");
        rtEl.className = "meta-item";
        rtEl.textContent = `${item.readingTime} min read`;
        meta.appendChild(rtEl);
      }

      if (item.lang === "bn") {
        const langPill = document.createElement("span");
        langPill.className = "lang-pill";
        langPill.textContent = "বাংলা";
        meta.appendChild(langPill);
      }

      footer.appendChild(meta);

      if (Array.isArray(item.tags) && item.tags.length) {
        const tagList = document.createElement("ul");
        tagList.className = "tag-list";
        for (const tag of item.tags) {
          const li = document.createElement("li");
          const tagLink = document.createElement("a");
          tagLink.className = "tag-pill";
          tagLink.href = `${tagsBase}${encodeURIComponent(tag.toLocaleLowerCase().replace(/\s+/g, "-"))}/`;
          tagLink.textContent = `#${tag}`;
          li.appendChild(tagLink);
          tagList.appendChild(li);
        }
        footer.appendChild(tagList);
      }

      card.appendChild(footer);
      fragment.appendChild(card);
    }

    resultsEl.appendChild(fragment);
  };

  const loadIndex = async () => {
    try {
      const response = await fetch(indexUrl, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      indexData = await response.json();
    } catch {
      loadError = true;
    }
    renderResults(input.value);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderResults(input.value);
  });

  input.addEventListener("input", () => {
    renderResults(input.value);
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      renderResults("");
      input.focus();
    });
  }

  const initialQuery = new URLSearchParams(window.location.search).get("q") || "";
  if (initialQuery) {
    input.value = initialQuery;
  }

  loadIndex();
}
