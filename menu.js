/* =========================================================
   The Grand Vishala — Digital Menu
   menu.js  |  Builds the menu from menu-data.js and handles
   search, category filter and Veg / Non-Veg filter.
   ========================================================= */

(function () {
  "use strict";

  var data = window.GV_MENU;
  var grid = document.getElementById("menuGrid");
  if (!data || !grid) return;

  var searchInput = document.getElementById("menuSearch");
  var clearBtn = document.getElementById("searchClear");
  var categoryBox = document.getElementById("categoryFilters");
  var dietBox = document.getElementById("dietFilters");
  var countEl = document.getElementById("menuCount");
  var emptyEl = document.getElementById("menuEmpty");
  var resetBtn = document.getElementById("resetFilters");
  var sampleNote = document.getElementById("sampleNote");

  var DIETS = [
    { id: "all", label: "All" },
    { id: "veg", label: "Veg" },
    { id: "nonveg", label: "Non-Veg" }
  ];
  var DIET_LABEL = { veg: "Veg", nonveg: "Non-Veg" };

  var categoryLabel = {};
  data.categories.forEach(function (c) { categoryLabel[c.id] = c.label; });

  var state = { category: "all", diet: "all", query: "" };

  /* ---------- helpers ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function formatPrice(price) {
    if (typeof price === "number") return "\u20B9 " + price.toLocaleString("en-IN");
    return "\u20B9 --";
  }

  /* ---------- filter buttons ---------- */
  function buildChips(box, options, key) {
    options.forEach(function (opt) {
      var btn = el("button", "chip", opt.label);
      btn.type = "button";
      btn.dataset.value = opt.id;
      btn.addEventListener("click", function () {
        state[key] = opt.id;
        render();
      });
      box.appendChild(btn);
    });
  }

  function syncChips(box, value) {
    Array.prototype.forEach.call(box.children, function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.value === value));
    });
  }

  /* ---------- one dish card ---------- */
  function buildCard(item) {
    var card = el("article", "card dish");

    var media = el("div", "media");
    var photo = el("div", "photo photo-dish");
    photo.setAttribute("role", "img");
    photo.setAttribute("aria-label", item.name + " photo");
    if (item.image) {
      photo.style.setProperty("--dish-img", 'url("' + item.image + '")');
      photo.style.setProperty("--ph-label", "none");
    }
    media.appendChild(photo);
    if (item.sample) media.appendChild(el("span", "tag-sample", "Sample item"));
    card.appendChild(media);

    var body = el("div", "card-body");
    body.appendChild(el("p", "dish-cat", categoryLabel[item.category] || item.category));
    body.appendChild(el("h3", "", item.name));
    body.appendChild(el("p", "dish-desc", item.description));

    var foot = el("div", "dish-foot");
    var diet = el("span", "diet diet-" + item.diet);
    diet.appendChild(el("span", "diet-mark"));
    diet.appendChild(document.createTextNode(DIET_LABEL[item.diet] || ""));
    foot.appendChild(diet);
    foot.appendChild(el("span", "dish-price" + (typeof item.price === "number" ? "" : " is-placeholder"), formatPrice(item.price)));
    body.appendChild(foot);

    card.appendChild(body);
    return card;
  }

  /* ---------- filtering ---------- */
  function matches(item) {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.diet !== "all" && item.diet !== state.diet) return false;
    if (state.query) {
      var haystack = [item.name, item.description, categoryLabel[item.category], DIET_LABEL[item.diet]]
        .join(" ").toLowerCase();
      // every typed word must appear somewhere
      return state.query.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
    }
    return true;
  }

  function render() {
    var visible = data.items.filter(matches);

    grid.textContent = "";
    visible.forEach(function (item) { grid.appendChild(buildCard(item)); });

    emptyEl.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    countEl.textContent = visible.length === 0
      ? ""
      : "Showing " + visible.length + (visible.length === 1 ? " dish" : " dishes");

    syncChips(categoryBox, state.category);
    syncChips(dietBox, state.diet);
    clearBtn.hidden = searchInput.value === "";
    rememberCategory();
  }

  // Keep ?category= in the address bar so the view can be shared. Ignored if the browser blocks it.
  function rememberCategory() {
    try {
      var url = new URL(window.location.href);
      if (state.category === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", state.category);
      window.history.replaceState(null, "", url.toString());
    } catch (err) { /* not critical */ }
  }

  function resetAll() {
    state.category = "all";
    state.diet = "all";
    state.query = "";
    searchInput.value = "";
    render();
    searchInput.focus();
  }

  /* ---------- setup ---------- */
  buildChips(categoryBox, [{ id: "all", label: "All" }].concat(data.categories), "category");
  buildChips(dietBox, DIETS, "diet");

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value.trim().toLowerCase();
    render();
  });

  clearBtn.addEventListener("click", function () {
    searchInput.value = "";
    state.query = "";
    render();
    searchInput.focus();
  });

  resetBtn.addEventListener("click", resetAll);

  // Open on a category when linked from the Home page (menu.html?category=lunch)
  try {
    var wanted = new URL(window.location.href).searchParams.get("category");
    if (wanted && categoryLabel[wanted]) state.category = wanted;
  } catch (err) { /* ignore */ }

  sampleNote.hidden = !data.items.some(function (i) { return i.sample; });
  render();
})();
