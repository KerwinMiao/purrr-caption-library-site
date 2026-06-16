const STORAGE_KEY = "purrrCaptionLibraryV2";
const BACKUP_FILE_NAME = "purrr-caption-library-backup.json";
const BGM_DB_NAME = "purrrBgmLibraryV1";
const BGM_STORE_NAME = "bgmFiles";
const AUDIO_FILE_PATTERN = /\.(mp3|wav|m4a|aac|ogg|oga|flac|webm)$/i;

const captionCategories = [
  { id: "sad", label: "悲惨类" },
  { id: "healing", label: "治愈类" },
  { id: "funny", label: "搞笑类" },
  { id: "contrast", label: "反差类" },
  { id: "feeding", label: "投喂类" },
  { id: "rescue", label: "生病/救助类" },
  { id: "common", label: "常用" }
];

const emojiCategories = [
  { id: "sad", label: "可怜/哭哭" },
  { id: "heart", label: "爱心" },
  { id: "cat", label: "小猫" },
  { id: "funny", label: "搞笑反应" },
  { id: "sparkle", label: "闪光/可爱" },
  { id: "kaomoji", label: "常用颜文字" },
  { id: "common", label: "常用" }
];

const bgmCategories = [
  { id: "sad", label: "悲惨类" },
  { id: "healing", label: "治愈类" },
  { id: "funny", label: "搞笑类" },
  { id: "contrast", label: "反差类" },
  { id: "feeding", label: "投喂类" },
  { id: "rescue", label: "生病/救助类" },
  { id: "common", label: "常用" }
];

const defaultCaptionRows = {
  sad: [
    "She didn't ask for much, just a little food and kindness.",
    "Please don't scroll away. She has been waiting for someone to notice her.",
    "Dirty fur doesn't mean she deserves less love.",
    "He looked at the food like it was the first good thing that happened today.",
    "Some street cats are quiet because they have learned not to ask.",
    "This little face has been trying to survive one day at a time.",
    "A small meal can feel like a miracle when you live outside.",
    "She came closer so carefully, like kindness was still new to her."
  ],
  healing: [
    "A little food, a little patience, and the whole moment became soft.",
    "Not every rescue starts loudly. Sometimes it starts with trust.",
    "Today's tiny reminder: kindness still matters.",
    "He took one slow bite and the world felt gentler.",
    "Street cats do not need perfect moments. They need safe ones.",
    "The way she relaxed after eating made my heart quiet.",
    "Small paws, soft eyes, one peaceful minute.",
    "This is the kind of little moment that keeps us going."
  ],
  funny: [
    "Bro switched personalities the second food appeared.",
    "Before food: no emotion. After food: main character energy.",
    "The way he looked at me like I owed him rent.",
    "That little face said, \"finally, human.\"",
    "She heard the food bag and clocked in immediately.",
    "Zero trust, full appetite.",
    "The snack arrived and suddenly we were best friends.",
    "He was judging me and accepting dinner at the same time."
  ],
  contrast: [
    "Before food: stranger danger. After food: family dinner.",
    "The mood change was faster than my camera could focus.",
    "She went from cold stare to tiny sweetheart in two seconds.",
    "Same cat, completely different personality.",
    "The food reveal unlocked a softer face.",
    "At first he ignored us. Then the bowl appeared.",
    "From side-eye to snack mode.",
    "The before and after face tells the whole story."
  ],
  feeding: [
    "One bowl is never just one bowl for a hungry street cat.",
    "They came running as soon as they heard the food.",
    "Clean food, clean water, and a quiet place to eat.",
    "The tiniest ones always find the bowl first.",
    "Dinner time on the street is both sweet and heartbreaking.",
    "Every little face was waiting for their turn.",
    "This is what a simple feeding moment looks like outside.",
    "A small meal can change the whole mood."
  ],
  rescue: [
    "Eating was hard for him, so we gave him time.",
    "Sick street cats need patience, not fear.",
    "Please notice the ones who eat slowly too.",
    "He struggled with every bite, but he still tried.",
    "Rescue starts with seeing them clearly.",
    "This cat needs care, food, and a safer chance.",
    "We cannot fix everything in one moment, but we can start.",
    "The quietest cats are often the ones who need help most."
  ],
  common: [
    "Tiny cat, big feelings.",
    "Just another street cat moment that stayed with us.",
    "Please be kind to the cats living outside.",
    "A small act of kindness can mean everything.",
    "Save this for your daily cat heartache.",
    "This little one deserves a softer world.",
    "Street cats have the most honest eyes.",
    "Thank you for caring about them with us."
  ]
};

const defaultHashtags = {
  sad: "#straycat #catsoftiktok #streetcat #catlover #fyp",
  healing: "#straycat #catsoftiktok #bekindtoanimals #catlover #foryou",
  funny: "#funnycat #catsoftiktok #catreaction #catlover #fyp",
  contrast: "#catreaction #catsoftiktok #funnycat #streetcat #foryou",
  feeding: "#feedingstraycats #straycat #catsoftiktok #catfeeding #fyp",
  rescue: "#catrescue #straycat #animalrescue #streetcat #foryou",
  common: "#straycat #catsoftiktok #catlover #fyp #foryou"
};

const defaultEmojiRows = {
  sad: ["😢", "😭", "😿", "🥺", "🥹", "💔", "😥", "😓", "😫", "😭💦"],
  heart: ["❤️", "🩷", "💕", "💖", "💗", "💓", "💞"],
  cat: ["🐱", "🐈", "🐈‍⬛", "🐾", "😺", "😽", "ฅ^•ﻌ•^ฅ"],
  funny: ["👁️👄👁️", "🤨", "😭😂", "💀", "😭🙏", "😳"],
  sparkle: ["✨", "🥰", "🌟", "🫶", "🧸", "🎀"],
  kaomoji: ["(╥﹏╥)", "(｡•́︿•̀｡)", "(っ˘̩╭╮˘̩)っ", "(´；ω；)", "(ฅ´ωฅ)", "( ˃̣̣̥᷄⌓˂̣̣̥᷅ )"],
  common: ["🥺💔", "🐾❤️", "😭💦", "✨🐱", "=^._.^=", "🥣🐾"]
};

const els = {
  tabs: document.querySelectorAll(".tab-button"),
  panels: document.querySelectorAll(".workspace"),
  saveStatus: document.querySelector("#saveStatus"),
  saveDataBtn: document.querySelector("#saveDataBtn"),
  exportDataBtn: document.querySelector("#exportDataBtn"),
  importDataBtn: document.querySelector("#importDataBtn"),
  importFileInput: document.querySelector("#importFileInput"),
  shareDataBtn: document.querySelector("#shareDataBtn"),
  resetDataBtn: document.querySelector("#resetDataBtn"),
  addCaptionBtn: document.querySelector("#addCaptionBtn"),
  addEmojiBtn: document.querySelector("#addEmojiBtn"),
  addBgmBtn: document.querySelector("#addBgmBtn"),
  selectBgmBtn: document.querySelector("#selectBgmBtn"),
  bgmFileInput: document.querySelector("#bgmFileInput"),
  bgmDropZone: document.querySelector("#bgmDropZone"),
  captionSearch: document.querySelector("#captionSearch"),
  emojiSearch: document.querySelector("#emojiSearch"),
  bgmSearch: document.querySelector("#bgmSearch"),
  captionCategoryChips: document.querySelector("#captionCategoryChips"),
  emojiCategoryChips: document.querySelector("#emojiCategoryChips"),
  bgmCategoryChips: document.querySelector("#bgmCategoryChips"),
  captionStats: document.querySelector("#captionStats"),
  emojiStats: document.querySelector("#emojiStats"),
  bgmStats: document.querySelector("#bgmStats"),
  captionList: document.querySelector("#captionList"),
  emojiList: document.querySelector("#emojiList"),
  bgmList: document.querySelector("#bgmList"),
  modal: document.querySelector("#itemModal"),
  modalTitle: document.querySelector("#modalTitle"),
  itemForm: document.querySelector("#itemForm"),
  contentLabel: document.querySelector("#contentLabel"),
  itemContent: document.querySelector("#itemContent"),
  bgmFileField: document.querySelector("#bgmFileField"),
  itemBgmFile: document.querySelector("#itemBgmFile"),
  hashtagsField: document.querySelector("#hashtagsField"),
  itemHashtags: document.querySelector("#itemHashtags"),
  itemCategory: document.querySelector("#itemCategory"),
  itemFavorite: document.querySelector("#itemFavorite"),
  closeModalBtn: document.querySelector("#closeModalBtn"),
  cancelModalBtn: document.querySelector("#cancelModalBtn"),
  toast: document.querySelector("#toast")
};

let appData = loadAppData();
let modalMode = { type: "caption", id: null };
let bgmObjectUrls = [];
let bgmRenderToken = 0;

function createDefaultData() {
  const now = new Date().toISOString();
  const captionItems = Object.entries(defaultCaptionRows).flatMap(([category, rows]) =>
    rows.map((caption, index) => ({
      id: `caption-${category}-${index + 1}`,
      category,
      caption,
      hashtags: withExtraCommonTags(defaultHashtags[category], index),
      favorite: category === "common" || index < 2,
      createdAt: now,
      updatedAt: now
    }))
  );

  const emojiItems = Object.entries(defaultEmojiRows).flatMap(([category, rows]) =>
    rows.map((content, index) => ({
      id: `emoji-${category}-${index + 1}`,
      category,
      content,
      favorite: category === "common" || index < 2,
      createdAt: now,
      updatedAt: now
    }))
  );

  return {
    version: 3,
    captionCategories,
    emojiCategories,
    bgmCategories,
    captionItems,
    emojiItems,
    bgmItems: [],
    settings: {
      activeTab: "captions",
      selectedCaptionCategory: "all",
      selectedEmojiCategory: "all",
      selectedBgmCategory: "all",
      lastBackupTime: ""
    }
  };
}

function withExtraCommonTags(base, index) {
  const extras = ["#kittens", "#animalrescue", "#kittensoftiktok"];
  if (index % 3 === 0) return `${base} ${extras[index % extras.length]}`;
  return base;
}

function loadAppData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultData();
    return sanitizeData(JSON.parse(raw));
  } catch {
    return createDefaultData();
  }
}

function sanitizeData(data) {
  const fallback = createDefaultData();
  if (!data || typeof data !== "object") return fallback;
  return {
    version: 3,
    captionCategories: validateCategories(data.captionCategories, captionCategories),
    emojiCategories: validateCategories(data.emojiCategories, emojiCategories),
    bgmCategories: validateCategories(data.bgmCategories, bgmCategories),
    captionItems: Array.isArray(data.captionItems) ? data.captionItems.map(normalizeCaptionItem).filter(Boolean) : fallback.captionItems,
    emojiItems: Array.isArray(data.emojiItems) ? data.emojiItems.map(normalizeEmojiItem).filter(Boolean) : fallback.emojiItems,
    bgmItems: Array.isArray(data.bgmItems) ? data.bgmItems.map(normalizeBgmItem).filter(Boolean) : fallback.bgmItems,
    settings: {
      ...fallback.settings,
      ...(data.settings && typeof data.settings === "object" ? data.settings : {})
    }
  };
}

function validateCategories(value, fallback) {
  if (!Array.isArray(value)) return fallback;
  const clean = value.filter((item) => item && typeof item.id === "string" && typeof item.label === "string");
  return clean.length ? clean : fallback;
}

function normalizeCaptionItem(item) {
  if (!item || typeof item.caption !== "string") return null;
  return {
    id: typeof item.id === "string" ? item.id : makeId("caption"),
    category: typeof item.category === "string" ? item.category : "common",
    caption: item.caption,
    hashtags: typeof item.hashtags === "string" ? item.hashtags : "",
    favorite: Boolean(item.favorite),
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: item.updatedAt || new Date().toISOString()
  };
}

function normalizeEmojiItem(item) {
  if (!item || typeof item.content !== "string") return null;
  return {
    id: typeof item.id === "string" ? item.id : makeId("emoji"),
    category: typeof item.category === "string" ? item.category : "common",
    content: item.content,
    favorite: Boolean(item.favorite),
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: item.updatedAt || new Date().toISOString()
  };
}

function normalizeBgmItem(item) {
  if (!item || (typeof item.title !== "string" && typeof item.fileName !== "string")) return null;
  return {
    id: typeof item.id === "string" ? item.id : makeId("bgm"),
    category: typeof item.category === "string" ? item.category : "common",
    title: typeof item.title === "string" ? item.title : stripExtension(item.fileName),
    fileName: typeof item.fileName === "string" ? item.fileName : "",
    mimeType: typeof item.mimeType === "string" ? item.mimeType : "audio/mpeg",
    size: Number.isFinite(Number(item.size)) ? Number(item.size) : 0,
    favorite: Boolean(item.favorite),
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: item.updatedAt || new Date().toISOString()
  };
}

function saveData(message = "已自动保存", show = false) {
  appData.settings.lastBackupTime = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  setStatus(message);
  if (show) showToast(message);
}

function setStatus(message) {
  const time = new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  els.saveStatus.textContent = `${message} · ${time}`;
}

function makeId(prefix) {
  if (window.crypto && window.crypto.randomUUID) return `${prefix}-${window.crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function init() {
  bindEvents();
  renderAll();
  saveData("数据已就绪");
}

function bindEvents() {
  els.tabs.forEach((button) => {
    button.addEventListener("click", () => switchTab(button.dataset.tab));
  });

  els.saveDataBtn.addEventListener("click", () => saveData("已保存到本地", true));
  els.exportDataBtn.addEventListener("click", exportData);
  els.importDataBtn.addEventListener("click", () => els.importFileInput.click());
  els.importFileInput.addEventListener("change", importData);
  els.shareDataBtn.addEventListener("click", shareData);
  els.resetDataBtn.addEventListener("click", resetDefaults);

  els.addCaptionBtn.addEventListener("click", () => openItemModal("caption"));
  els.addEmojiBtn.addEventListener("click", () => openItemModal("emoji"));
  els.addBgmBtn.addEventListener("click", () => openItemModal("bgm"));
  els.selectBgmBtn.addEventListener("click", () => els.bgmFileInput.click());
  els.bgmFileInput.addEventListener("change", async (event) => {
    await handleBgmFiles(event.target.files);
    els.bgmFileInput.value = "";
  });

  bindBgmDropZone();

  els.captionSearch.addEventListener("input", renderCaptions);
  els.emojiSearch.addEventListener("input", renderEmoji);
  els.bgmSearch.addEventListener("input", renderBgm);

  els.captionList.addEventListener("click", handleCaptionAction);
  els.emojiList.addEventListener("click", handleEmojiAction);
  els.bgmList.addEventListener("click", handleBgmAction);
  els.bgmList.addEventListener("dragstart", handleBgmDragStart);

  els.closeModalBtn.addEventListener("click", closeModal);
  els.cancelModalBtn.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (event) => {
    if (event.target === els.modal) closeModal();
  });
  els.itemForm.addEventListener("submit", saveModalItem);
}

function bindBgmDropZone() {
  ["dragenter", "dragover"].forEach((eventName) => {
    els.bgmDropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      els.bgmDropZone.classList.add("drag-over");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    els.bgmDropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      if (eventName === "drop") handleBgmFiles(event.dataTransfer.files);
      els.bgmDropZone.classList.remove("drag-over");
    });
  });
}

function renderAll() {
  renderTabs();
  renderCategoryChips("caption");
  renderCategoryChips("emoji");
  renderCategoryChips("bgm");
  renderCaptions();
  renderEmoji();
  renderBgm();
}

function switchTab(tab) {
  appData.settings.activeTab = tab;
  saveData("已自动保存");
  renderTabs();
}

function renderTabs() {
  els.tabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === appData.settings.activeTab);
  });
  els.panels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === appData.settings.activeTab);
  });
}

function renderCategoryChips(type) {
  const config = getCategoryConfig(type);
  config.container.innerHTML = "";

  [{ id: "all", label: "全部" }, ...config.categories].forEach((category) => {
    const button = document.createElement("button");
    button.className = `chip-button${appData.settings[config.selectedKey] === category.id ? " active" : ""}`;
    button.type = "button";
    button.textContent = category.label;
    button.addEventListener("click", () => {
      appData.settings[config.selectedKey] = category.id;
      saveData("已自动保存");
      renderCategoryChips(type);
      config.render();
    });
    config.container.append(button);
  });
}

function getCategoryConfig(type) {
  const configMap = {
    caption: {
      container: els.captionCategoryChips,
      categories: appData.captionCategories,
      selectedKey: "selectedCaptionCategory",
      render: renderCaptions
    },
    emoji: {
      container: els.emojiCategoryChips,
      categories: appData.emojiCategories,
      selectedKey: "selectedEmojiCategory",
      render: renderEmoji
    },
    bgm: {
      container: els.bgmCategoryChips,
      categories: appData.bgmCategories,
      selectedKey: "selectedBgmCategory",
      render: renderBgm
    }
  };
  return configMap[type];
}

function getCategoryLabel(type, id) {
  const listMap = {
    caption: appData.captionCategories,
    emoji: appData.emojiCategories,
    bgm: appData.bgmCategories
  };
  return listMap[type].find((item) => item.id === id)?.label || "未分类";
}

function renderCaptions() {
  const items = filterCaptionItems();
  els.captionStats.textContent = `共 ${items.length} 条文案 · 常用会优先展示`;
  els.captionList.innerHTML = "";

  if (!items.length) {
    els.captionList.innerHTML = `<div class="empty-state">没有找到匹配的文案，可以换个关键词或新增一条。</div>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "caption-card";
    card.innerHTML = `
      <div class="card-topline">
        <div class="tag-stack">
          <span class="category-tag">${escapeHTML(getCategoryLabel("caption", item.category))}</span>
          ${item.favorite ? `<span class="favorite-tag">常用</span>` : ""}
        </div>
      </div>
      <p class="caption-text">${escapeHTML(item.caption)}</p>
      <p class="hashtags">${escapeHTML(item.hashtags)}</p>
      <div class="card-actions">
        <button class="copy-button" type="button" data-action="copy-caption" data-id="${item.id}">复制文案</button>
        <button class="copy-button" type="button" data-action="copy-tags" data-id="${item.id}">复制 Hashtags</button>
        <button class="copy-button" type="button" data-action="copy-all" data-id="${item.id}">复制完整内容</button>
        <button class="edit-button" type="button" data-action="toggle-favorite" data-id="${item.id}">${item.favorite ? "取消常用" : "标记常用"}</button>
        <button class="edit-button" type="button" data-action="edit" data-id="${item.id}">编辑</button>
        <button class="danger-button" type="button" data-action="delete" data-id="${item.id}">删除</button>
      </div>
    `;
    els.captionList.append(card);
  });
}

function filterCaptionItems() {
  const keyword = els.captionSearch.value.trim().toLowerCase();
  const category = appData.settings.selectedCaptionCategory;
  return appData.captionItems
    .filter((item) => category === "all" || item.category === category)
    .filter((item) => {
      if (!keyword) return true;
      const text = [
        item.caption,
        item.hashtags,
        getCategoryLabel("caption", item.category),
        item.favorite ? "常用" : ""
      ].join(" ").toLowerCase();
      return text.includes(keyword);
    })
    .sort(sortFavoriteThenUpdated);
}

function renderEmoji() {
  const items = filterEmojiItems();
  els.emojiStats.textContent = `共 ${items.length} 个 Emoji / 颜文字 · 点击内容即可复制`;
  els.emojiList.innerHTML = "";

  if (!items.length) {
    els.emojiList.innerHTML = `<div class="empty-state">没有找到匹配的 Emoji 或颜文字，可以新增一个。</div>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "emoji-card";
    const isKaomoji = item.content.length > 4;
    card.innerHTML = `
      <button class="emoji-copy${isKaomoji ? " kaomoji" : ""}" type="button" data-action="copy" data-id="${item.id}">${escapeHTML(item.content)}</button>
      <div class="tag-stack">
        <span class="category-tag">${escapeHTML(getCategoryLabel("emoji", item.category))}</span>
        ${item.favorite ? `<span class="favorite-tag">常用</span>` : ""}
      </div>
      <div class="card-actions">
        <button class="edit-button" type="button" data-action="toggle-favorite" data-id="${item.id}">${item.favorite ? "取消常用" : "标记常用"}</button>
        <button class="edit-button" type="button" data-action="edit" data-id="${item.id}">编辑</button>
        <button class="danger-button" type="button" data-action="delete" data-id="${item.id}">删除</button>
      </div>
    `;
    els.emojiList.append(card);
  });
}

function filterEmojiItems() {
  const keyword = els.emojiSearch.value.trim().toLowerCase();
  const category = appData.settings.selectedEmojiCategory;
  return appData.emojiItems
    .filter((item) => category === "all" || item.category === category)
    .filter((item) => {
      if (!keyword) return true;
      const text = [
        item.content,
        getCategoryLabel("emoji", item.category),
        item.favorite ? "常用" : ""
      ].join(" ").toLowerCase();
      return text.includes(keyword);
    })
    .sort(sortFavoriteThenUpdated);
}

async function renderBgm() {
  const token = ++bgmRenderToken;
  const items = filterBgmItems();
  cleanupBgmObjectUrls();
  els.bgmStats.textContent = `共 ${items.length} 个 BGM · 音频保存在当前浏览器本地`;
  els.bgmList.innerHTML = "";

  if (!items.length) {
    els.bgmList.innerHTML = `<div class="empty-state">还没有匹配的 BGM。可以把音频拖进上方区域，或点击「新增 BGM」。</div>`;
    return;
  }

  const cards = [];
  for (const item of items) {
    const blob = await getBgmBlob(item.id).catch(() => null);
    if (token !== bgmRenderToken) return;
    const card = document.createElement("article");
    card.className = "bgm-card";
    card.dataset.id = item.id;
    card.dataset.fileName = getBgmDownloadName(item);
    card.dataset.mimeType = item.mimeType || "audio/mpeg";
    card.dataset.title = item.title;

    let audioMarkup = `<div class="missing-audio">当前浏览器里没有找到这个音频文件。可以重新上传音频，或导入包含 BGM 文件的新备份。</div>`;
    if (blob) {
      const url = URL.createObjectURL(blob);
      bgmObjectUrls.push(url);
      card.draggable = true;
      card.dataset.downloadUrl = url;
      audioMarkup = `<audio controls preload="metadata" src="${url}"></audio>`;
    }

    card.innerHTML = `
      <div class="card-topline">
        <div class="tag-stack">
          <span class="category-tag">${escapeHTML(getCategoryLabel("bgm", item.category))}</span>
          ${item.favorite ? `<span class="favorite-tag">常用</span>` : ""}
        </div>
      </div>
      <div>
        <p class="bgm-title">${escapeHTML(item.title || stripExtension(item.fileName) || "未命名 BGM")}</p>
        <p class="bgm-meta">${escapeHTML(item.fileName || "未命名文件")} · ${formatBytes(item.size)}</p>
      </div>
      ${audioMarkup}
      <div class="card-actions">
        <button class="copy-button" type="button" data-action="download" data-id="${item.id}" ${blob ? "" : "disabled"}>下载音频</button>
        <button class="copy-button" type="button" data-action="copy-name" data-id="${item.id}">复制名称</button>
        <button class="edit-button" type="button" data-action="toggle-favorite" data-id="${item.id}">${item.favorite ? "取消常用" : "标记常用"}</button>
        <button class="edit-button" type="button" data-action="edit" data-id="${item.id}">编辑</button>
        <button class="danger-button" type="button" data-action="delete" data-id="${item.id}">删除</button>
      </div>
    `;
    cards.push(card);
  }

  if (token !== bgmRenderToken) return;
  els.bgmList.replaceChildren(...cards);
}

function filterBgmItems() {
  const keyword = els.bgmSearch.value.trim().toLowerCase();
  const category = appData.settings.selectedBgmCategory;
  return appData.bgmItems
    .filter((item) => category === "all" || item.category === category)
    .filter((item) => {
      if (!keyword) return true;
      const text = [
        item.title,
        item.fileName,
        getCategoryLabel("bgm", item.category),
        item.favorite ? "常用" : ""
      ].join(" ").toLowerCase();
      return text.includes(keyword);
    })
    .sort(sortFavoriteThenUpdated);
}

function sortFavoriteThenUpdated(a, b) {
  if (a.favorite !== b.favorite) return a.favorite ? -1 : 1;
  return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
}

function handleCaptionAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = appData.captionItems.find((caption) => caption.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "copy-caption") copyText(item.caption);
  if (button.dataset.action === "copy-tags") copyText(item.hashtags);
  if (button.dataset.action === "copy-all") copyText(`${item.caption}\n\n${item.hashtags}`);
  if (button.dataset.action === "toggle-favorite") {
    item.favorite = !item.favorite;
    item.updatedAt = new Date().toISOString();
    saveData("已自动保存", true);
    renderCaptions();
  }
  if (button.dataset.action === "edit") openItemModal("caption", item.id);
  if (button.dataset.action === "delete") deleteItem("caption", item.id);
}

function handleEmojiAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = appData.emojiItems.find((emoji) => emoji.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "copy") copyText(item.content);
  if (button.dataset.action === "toggle-favorite") {
    item.favorite = !item.favorite;
    item.updatedAt = new Date().toISOString();
    saveData("已自动保存", true);
    renderEmoji();
  }
  if (button.dataset.action === "edit") openItemModal("emoji", item.id);
  if (button.dataset.action === "delete") deleteItem("emoji", item.id);
}

async function handleBgmAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = appData.bgmItems.find((bgm) => bgm.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "download") await downloadBgm(item);
  if (button.dataset.action === "copy-name") copyText(item.title || stripExtension(item.fileName));
  if (button.dataset.action === "toggle-favorite") {
    item.favorite = !item.favorite;
    item.updatedAt = new Date().toISOString();
    saveData("已自动保存", true);
    renderBgm();
  }
  if (button.dataset.action === "edit") openItemModal("bgm", item.id);
  if (button.dataset.action === "delete") deleteItem("bgm", item.id);
}

function handleBgmDragStart(event) {
  const card = event.target.closest(".bgm-card[draggable='true']");
  if (!card || !card.dataset.downloadUrl) return;
  const fileName = card.dataset.fileName || "purrr-bgm.mp3";
  const mimeType = card.dataset.mimeType || "audio/mpeg";
  event.dataTransfer.effectAllowed = "copy";
  event.dataTransfer.setData("DownloadURL", `${mimeType}:${fileName}:${card.dataset.downloadUrl}`);
  event.dataTransfer.setData("text/uri-list", card.dataset.downloadUrl);
  event.dataTransfer.setData("text/plain", card.dataset.title || fileName);
}

function openItemModal(type, id = null) {
  modalMode = { type, id };
  const list = getItemsByType(type);
  const item = id ? list.find((entry) => entry.id === id) : null;
  const isCaption = type === "caption";
  const isEmoji = type === "emoji";
  const isBgm = type === "bgm";

  els.modalTitle.textContent = getModalTitle(type, Boolean(id));
  els.contentLabel.textContent = isCaption ? "英文 TikTok Caption" : isEmoji ? "Emoji / 颜文字" : "BGM 名称";
  els.hashtagsField.classList.toggle("hidden", !isCaption);
  els.bgmFileField.classList.toggle("hidden", !isBgm);
  els.itemContent.rows = isCaption ? 5 : isEmoji ? 3 : 2;
  els.itemContent.placeholder = isCaption ? "输入英文 caption..." : isEmoji ? "输入 emoji、组合或颜文字..." : "输入 BGM 名称，留空则使用文件名...";
  els.itemContent.value = item ? getItemMainText(type, item) : "";
  els.itemHashtags.value = item && isCaption ? item.hashtags : "";
  els.itemFavorite.checked = item ? item.favorite : false;
  els.itemBgmFile.value = "";

  renderModalCategories(type, item?.category);
  els.modal.classList.remove("hidden");
  els.itemContent.focus();
}

function getModalTitle(type, isEditing) {
  const labels = {
    caption: "文案",
    emoji: "Emoji",
    bgm: "BGM"
  };
  return `${isEditing ? "编辑" : "新增"}${labels[type]}`;
}

function getItemsByType(type) {
  if (type === "caption") return appData.captionItems;
  if (type === "emoji") return appData.emojiItems;
  return appData.bgmItems;
}

function getItemMainText(type, item) {
  if (type === "caption") return item.caption;
  if (type === "emoji") return item.content;
  return item.title || stripExtension(item.fileName);
}

function renderModalCategories(type, selected) {
  const categoryMap = {
    caption: appData.captionCategories,
    emoji: appData.emojiCategories,
    bgm: appData.bgmCategories
  };
  const categories = categoryMap[type];
  els.itemCategory.innerHTML = categories.map((category) => {
    const isSelected = (selected || categories[0].id) === category.id;
    return `<option value="${escapeHTML(category.id)}"${isSelected ? " selected" : ""}>${escapeHTML(category.label)}</option>`;
  }).join("");
}

function closeModal() {
  els.modal.classList.add("hidden");
  els.itemForm.reset();
  els.bgmFileField.classList.add("hidden");
  els.hashtagsField.classList.remove("hidden");
  modalMode = { type: "caption", id: null };
}

async function saveModalItem(event) {
  event.preventDefault();
  if (modalMode.type === "bgm") {
    await saveBgmModalItem();
    return;
  }

  const now = new Date().toISOString();
  const isCaption = modalMode.type === "caption";
  const list = isCaption ? appData.captionItems : appData.emojiItems;
  const content = els.itemContent.value.trim();

  if (!content) {
    showToast("请先填写内容");
    return;
  }

  if (modalMode.id) {
    const item = list.find((entry) => entry.id === modalMode.id);
    if (!item) return;
    if (isCaption) {
      item.caption = content;
      item.hashtags = els.itemHashtags.value.trim();
    } else {
      item.content = content;
    }
    item.category = els.itemCategory.value;
    item.favorite = els.itemFavorite.checked;
    item.updatedAt = now;
  } else {
    list.unshift(isCaption ? {
      id: makeId("caption"),
      category: els.itemCategory.value,
      caption: content,
      hashtags: els.itemHashtags.value.trim(),
      favorite: els.itemFavorite.checked,
      createdAt: now,
      updatedAt: now
    } : {
      id: makeId("emoji"),
      category: els.itemCategory.value,
      content,
      favorite: els.itemFavorite.checked,
      createdAt: now,
      updatedAt: now
    });
  }

  saveData("已自动保存", true);
  closeModal();
  isCaption ? renderCaptions() : renderEmoji();
}

async function saveBgmModalItem() {
  const now = new Date().toISOString();
  const file = els.itemBgmFile.files?.[0];
  const titleFromInput = els.itemContent.value.trim();

  if (file && !isAudioFile(file)) {
    showToast("请选择音频文件");
    return;
  }

  if (!modalMode.id && !file && !titleFromInput) {
    showToast("请先选择音频文件");
    return;
  }

  const existing = modalMode.id ? appData.bgmItems.find((entry) => entry.id === modalMode.id) : null;
  const item = existing || {
    id: makeId("bgm"),
    createdAt: now
  };

  if (file) {
    try {
      await putBgmBlob(item.id, file);
    } catch {
      showToast("BGM 保存失败，可能是浏览器存储空间不足");
      return;
    }
    item.fileName = file.name;
    item.mimeType = file.type || guessAudioMime(file.name);
    item.size = file.size;
  }

  item.title = titleFromInput || stripExtension(item.fileName) || "未命名 BGM";
  item.category = els.itemCategory.value;
  item.favorite = els.itemFavorite.checked;
  item.updatedAt = now;

  if (!existing) appData.bgmItems.unshift(item);
  saveData("已自动保存", true);
  closeModal();
  renderBgm();
}

async function deleteItem(type, id) {
  const messageMap = {
    caption: "确定删除这条文案吗？",
    emoji: "确定删除这个 Emoji / 颜文字吗？",
    bgm: "确定删除这个 BGM 吗？"
  };
  if (!confirm(messageMap[type])) return;

  if (type === "caption") {
    appData.captionItems = appData.captionItems.filter((item) => item.id !== id);
    renderCaptions();
  } else if (type === "emoji") {
    appData.emojiItems = appData.emojiItems.filter((item) => item.id !== id);
    renderEmoji();
  } else {
    appData.bgmItems = appData.bgmItems.filter((item) => item.id !== id);
    await deleteBgmBlob(id).catch(() => {});
    renderBgm();
  }
  saveData("已自动保存", true);
}

async function handleBgmFiles(fileList) {
  const files = Array.from(fileList || []).filter(isAudioFile);
  if (!files.length) {
    showToast("没有识别到音频文件");
    return;
  }

  const now = new Date().toISOString();
  const selectedCategory = appData.settings.selectedBgmCategory;
  const category = selectedCategory && selectedCategory !== "all" ? selectedCategory : "common";

  try {
    for (const file of files) {
      const id = makeId("bgm");
      await putBgmBlob(id, file);
      appData.bgmItems.unshift({
        id,
        category,
        title: stripExtension(file.name),
        fileName: file.name,
        mimeType: file.type || guessAudioMime(file.name),
        size: file.size,
        favorite: category === "common",
        createdAt: now,
        updatedAt: now
      });
    }
    saveData(`已添加 ${files.length} 个 BGM`, true);
    renderBgm();
  } catch {
    showToast("BGM 保存失败，可能是浏览器存储空间不足");
  }
}

async function downloadBgm(item) {
  const blob = await getBgmBlob(item.id).catch(() => null);
  if (!blob) {
    showToast("当前浏览器里没有这个音频文件");
    return;
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = getBgmDownloadName(item);
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
  showToast("已开始下载音频");
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopy(text);
    }
    showToast("已复制");
  } catch {
    fallbackCopy(text);
    showToast("已复制");
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function exportData() {
  saveData("导出前已保存");
  const exportPayload = await buildExportPayload();
  const json = JSON.stringify(exportPayload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = BACKUP_FILE_NAME;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("已导出数据");
}

async function buildExportPayload() {
  const payload = JSON.parse(JSON.stringify(appData));
  payload.exportedAt = new Date().toISOString();
  payload.bgmFiles = {};

  for (const item of payload.bgmItems || []) {
    const blob = await getBgmBlob(item.id).catch(() => null);
    if (blob) payload.bgmFiles[item.id] = await blobToDataURL(blob);
  }

  return payload;
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      if (!isValidImport(parsed)) {
        showToast("导入失败：文件格式不正确");
        return;
      }
      if (!confirm("导入后将覆盖当前本地数据，是否继续？")) return;
      appData = sanitizeData(parsed);
      await restoreBgmFiles(parsed);
      saveData("导入成功，已保存", true);
      renderAll();
    } catch {
      showToast("导入失败：JSON 无法解析");
    } finally {
      els.importFileInput.value = "";
    }
  };
  reader.readAsText(file);
}

function isValidImport(data) {
  return Boolean(
    data &&
    typeof data === "object" &&
    Array.isArray(data.captionItems) &&
    Array.isArray(data.emojiItems)
  );
}

async function restoreBgmFiles(parsed) {
  await clearBgmBlobs().catch(() => {});
  const files = parsed && typeof parsed.bgmFiles === "object" && parsed.bgmFiles ? parsed.bgmFiles : {};
  for (const item of appData.bgmItems) {
    const dataUrl = files[item.id];
    if (typeof dataUrl === "string" && dataUrl.startsWith("data:")) {
      await putBgmBlob(item.id, dataURLToBlob(dataUrl)).catch(() => {});
    }
  }
}

async function shareData() {
  saveData("分享前已保存");
  const exportPayload = await buildExportPayload();
  const json = JSON.stringify(exportPayload, null, 2);
  const fileBlob = new Blob([json], { type: "application/json" });
  const shareFile = new File([fileBlob], BACKUP_FILE_NAME, { type: "application/json" });

  if (navigator.share && navigator.canShare && navigator.canShare({ files: [shareFile] })) {
    try {
      await navigator.share({
        title: "Purrr 文案素材库备份",
        files: [shareFile]
      });
      showToast("已打开分享");
      return;
    } catch {
      // 取消分享时继续走复制 fallback，避免用户以为数据丢了。
    }
  }

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Purrr 文案素材库备份",
        text: json
      });
      showToast("已打开分享");
      return;
    } catch {
      // 取消分享时继续走复制 fallback。
    }
  }

  await copyText(json);
  showToast("已复制分享数据");
}

async function resetDefaults() {
  const first = confirm("恢复默认数据会覆盖当前本地文案、Emoji 和 BGM，是否继续？");
  if (!first) return;
  const second = confirm("请再次确认：当前自定义内容会被默认数据替换。");
  if (!second) return;
  appData = createDefaultData();
  await clearBgmBlobs().catch(() => {});
  saveData("已恢复默认数据", true);
  renderAll();
}

function openBgmDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("当前浏览器不支持本地音频保存"));
      return;
    }

    const request = indexedDB.open(BGM_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(BGM_STORE_NAME)) {
        db.createObjectStore(BGM_STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("BGM 数据库打开失败"));
  });
}

async function withBgmStore(mode, action) {
  const db = await openBgmDB();
  return new Promise((resolve, reject) => {
    let result;
    const transaction = db.transaction(BGM_STORE_NAME, mode);
    const store = transaction.objectStore(BGM_STORE_NAME);
    const request = action(store);

    if (request) {
      request.onsuccess = () => {
        result = request.result;
      };
      request.onerror = () => reject(request.error || new Error("BGM 数据操作失败"));
    }

    transaction.oncomplete = () => {
      db.close();
      resolve(result);
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error || new Error("BGM 数据操作失败"));
    };
    transaction.onabort = () => {
      db.close();
      reject(transaction.error || new Error("BGM 数据操作中断"));
    };
  });
}

function putBgmBlob(id, blob) {
  return withBgmStore("readwrite", (store) => store.put({ id, blob }));
}

async function getBgmBlob(id) {
  const record = await withBgmStore("readonly", (store) => store.get(id));
  return record?.blob || null;
}

function deleteBgmBlob(id) {
  return withBgmStore("readwrite", (store) => store.delete(id));
}

function clearBgmBlobs() {
  return withBgmStore("readwrite", (store) => store.clear());
}

function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function dataURLToBlob(dataUrl) {
  const [header, body] = dataUrl.split(",");
  const mimeMatch = header.match(/^data:(.*?);base64$/);
  const mimeType = mimeMatch?.[1] || "audio/mpeg";
  const binary = atob(body || "");
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: mimeType });
}

function isAudioFile(file) {
  return Boolean(file && (file.type.startsWith("audio/") || AUDIO_FILE_PATTERN.test(file.name)));
}

function guessAudioMime(fileName = "") {
  const extension = fileName.split(".").pop()?.toLowerCase();
  const mimeMap = {
    mp3: "audio/mpeg",
    wav: "audio/wav",
    m4a: "audio/mp4",
    aac: "audio/aac",
    ogg: "audio/ogg",
    oga: "audio/ogg",
    flac: "audio/flac",
    webm: "audio/webm"
  };
  return mimeMap[extension] || "audio/mpeg";
}

function stripExtension(fileName = "") {
  return String(fileName).replace(/\.[^/.]+$/, "");
}

function getBgmDownloadName(item) {
  if (item.fileName) return item.fileName;
  const baseName = item.title || "purrr-bgm";
  const extension = (item.mimeType || "").includes("wav") ? "wav" : "mp3";
  return `${baseName}.${extension}`;
}

function formatBytes(bytes) {
  const value = Number(bytes);
  if (!value) return "大小未知";
  const units = ["B", "KB", "MB", "GB"];
  let size = value;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }
  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function cleanupBgmObjectUrls() {
  bgmObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  bgmObjectUrls = [];
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 1400);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

init();
