const navButtons = document.querySelectorAll(".nav");
const views = document.querySelectorAll(".view");
const authScreen = document.querySelector("#authScreen");
const appShell = document.querySelector("#appShell");
const authForm = document.querySelector("#authForm");
const authTabs = document.querySelectorAll(".auth-tab");
const authSubmit = document.querySelector("#authSubmit");
const authError = document.querySelector("#authError");
const authHint = document.querySelector("#authHint");
const messagesDock = document.querySelector("#messagesDock");
const messagesDrawer = document.querySelector("#messages");
const closeMessagesButton = document.querySelector("#closeMessagesButton");
const roomsDock = document.querySelector("#roomsDock");
const roomsDrawer = document.querySelector("#rooms");
const closeRoomsButton = document.querySelector("#closeRoomsButton");
const realNameFields = document.querySelector("#realNameFields");
const firstNameInput = document.querySelector("#firstNameInput");
const lastNameInput = document.querySelector("#lastNameInput");
const displayNameInput = document.querySelector("#displayNameInput");
const displayNameLabel = document.querySelector("#displayNameLabel");
const phoneInput = document.querySelector("#phoneInput");
const passwordInput = document.querySelector("#passwordInput");
const statusSeedInput = document.querySelector("#statusSeedInput");
const statusSeedLabel = document.querySelector("#statusSeedLabel");
const statusSeedText = document.querySelector("#statusSeedText");
const signOutButton = document.querySelector("#signOutButton");
const personTiles = document.querySelectorAll(".person-tile");
const statusForm = document.querySelector("#statusForm");
const statusInput = document.querySelector("#statusInput");
const moodSelect = document.querySelector("#moodSelect");
const liveContext = document.querySelector("#liveContext");
const homeGreeting = document.querySelector("#homeGreeting");
const selfAvatar = document.querySelector("#selfAvatar");
const selfName = document.querySelector("#selfName");
const selfMood = document.querySelector("#selfMood");
const feedList = document.querySelector("#feedList");
const feedCount = document.querySelector("#feedCount");
const feedComposerInput = document.querySelector("#feedComposerInput");
const feedUploadInput = document.querySelector("#feedUploadInput");
const feedUploadName = document.querySelector("#feedUploadName");
const feedPostButton = document.querySelector("#feedPostButton");
const postEditor = document.querySelector("#postEditor");
const postEditorText = document.querySelector("#postEditorText");
const saveEditPostButton = document.querySelector("#saveEditPostButton");
const cancelEditPostButton = document.querySelector("#cancelEditPostButton");
const deletePostButton = document.querySelector("#deletePostButton");
const roomTabs = document.querySelectorAll(".room-tab");
const roomEnvironment = document.querySelector("#roomEnvironment");
const roomsTitle = document.querySelector("#roomsTitle");
const roomName = document.querySelector("#roomName");
const roomDescription = document.querySelector("#roomDescription");
const roomKicker = document.querySelector("#roomKicker");
const roomSong = document.querySelector("#roomSong");
const songSelect = document.querySelector("#songSelect");
const railSong = document.querySelector("#railSong");
const railArtist = document.querySelector("#railArtist");
const profilePhoto = document.querySelector("#profilePhoto");
const profilePhotoEmpty = document.querySelector("#profilePhotoEmpty");
const profilePage = document.querySelector(".profile-page");
const profileBackButton = document.querySelector("#profileBackButton");
const profileSongPicker = document.querySelector("#profileSongPicker");
const profileSongTitle = document.querySelector("#profileSongTitle");
const profileSongArtist = document.querySelector("#profileSongArtist");
const profileMiniCover = document.querySelector("#profileMiniCover");
const profileKicker = document.querySelector("#profileKicker");
const profileTitle = document.querySelector("#profileTitle");
const profileHandle = document.querySelector("#profileHandle");
const profileStatus = document.querySelector("#profileStatus");
const profileStats = document.querySelector("#profileStats");
const profileAbout = document.querySelector("#profileAbout");
const profileVerifiedBadge = document.querySelector("#profileVerifiedBadge");
const profileActionButton = document.querySelector("#profileActionButton");
const profileAboutPanel = document.querySelector("#profileAboutPanel");
const momentsGrid = document.querySelector("#momentsGrid");
const profileLinks = document.querySelectorAll("[data-profile-user]");
const profileTabButtons = document.querySelectorAll("[data-profile-tab]");
const aestheticButtons = document.querySelectorAll(".aesthetic-card");
const activeAestheticLabel = document.querySelector("#activeAestheticLabel");
const selfInitials = document.querySelectorAll("[data-self-initial]");
const selfNames = document.querySelectorAll("[data-self-name]");
const selfStates = document.querySelectorAll("[data-self-state]");

const ACCOUNT_STORAGE_KEY = "presencePrototypeAccounts";
const SESSION_STORAGE_KEY = "presencePrototypeSession";
const AESTHETIC_STORAGE_KEY = "presencePrototypeAesthetic";
const ACCOUNT_AESTHETICS_STORAGE_KEY = "presencePrototypeAccountAesthetics";
const memoryStorage = {
  [ACCOUNT_STORAGE_KEY]: "[]",
  [SESSION_STORAGE_KEY]: "",
  [AESTHETIC_STORAGE_KEY]: "midnight",
  [ACCOUNT_AESTHETICS_STORAGE_KEY]: "{}"
};
const DEFAULT_TEST_ACCOUNT = {
  contact: "alex@example.com",
  contacts: ["alex@example.com", "5550141999"],
  phone: "5550141999",
  password: "password",
  firstName: "Alex",
  lastName: "Cohen",
  legalName: "Alex Cohen",
  name: "alex",
  displayName: "alex",
  status: "wandering",
  statusText: "testing Presence from the hallway",
  profilePhoto: "",
  aesthetic: "midnight",
  moments: [
    {
      text: "created a stable local test account",
      time: "always here"
    }
  ]
};
let authMode = "signup";
let weatherText = "checking weather";
let weatherPlace = "Brooklyn";
let currentDisplayName = "elliot";
let currentProfileUser = "self";
let selectedFeedUpload = null;
let editingPostId = "";

const people = {
  ava: {
    name: "ava",
    publicName: "ava poole",
    handle: "avapoole",
    status: "deep in Ethel Cain mode",
    statusLines: ["in the city tonight", "it’s a good night to be alive"],
    mood: "in headphones",
    song: "Crushed Velvet",
    artist: "Ethel Cain",
    about: "film student. coffee addict. i love old cabs and long walks home.",
    stats: ["127 posts", "312 followers", "286 following"],
    theme: ["#342d50", "#d9859d", "#1b2637", "#7fa6d8"],
    photoClass: "ava",
    color: "rgba(217, 133, 157, .16)",
    moments: [
      ["just watched the perfect days. i’m still thinking about it", "2h ago"],
      ["the rain makes everything feel softer", "yesterday"]
    ]
  },
  ruby: {
    name: "ruby",
    publicName: "ruby vale",
    handle: "rubyvale",
    status: "trying not to spiral",
    statusLines: ["trying not to spiral", "but the playlist is helping"],
    mood: "quiet",
    song: "Pink Moon",
    artist: "Nick Drake",
    about: "writes notes app poems. always awake when everyone else is not.",
    stats: ["84 posts", "206 followers", "144 following"],
    theme: ["#24354e", "#7fa6d8", "#a786d9", "#d9859d"],
    photoClass: "ruby",
    color: "rgba(127, 166, 216, .16)",
    moments: [
      ["anyone awake", "11:40 PM"],
      ["left a 9 second voice note", "yesterday"]
    ]
  },
  miles: {
    name: "miles",
    publicName: "miles rivera",
    handle: "milesrivera",
    status: "come save me from retail",
    statusLines: ["sent a photo wall", "clocking out mentally"],
    mood: "social",
    song: "Supercut",
    artist: "Lorde",
    about: "coffee after 8pm. takes blurry pictures of signs and friends.",
    stats: ["96 posts", "188 followers", "201 following"],
    theme: ["#244231", "#7bc79e", "#101a2b", "#f0b66f"],
    photoClass: "miles",
    color: "rgba(123, 199, 158, .14)",
    moments: [
      ["me too actually brooklyn is so quiet rn", "11:41 PM"],
      ["uploaded the mall photo wall", "today"]
    ]
  },
  josh: {
    name: "josh",
    publicName: "josh bell",
    handle: "joshbell",
    status: "Brooklyn feels weird tonight",
    statusLines: ["Brooklyn feels weird tonight", "back soon"],
    mood: "awake",
    song: "Bags",
    artist: "Clairo",
    about: "night walks, corner store runs, half-finished playlists.",
    stats: ["52 posts", "119 followers", "98 following"],
    theme: ["#553e25", "#f0b66f", "#2c2230", "#7fa6d8"],
    photoClass: "josh",
    color: "rgba(240, 182, 111, .14)",
    moments: [
      ["out with your friends, be back late", "1h ago"],
      ["changed his status to night drive", "last night"]
    ]
  },
  sienna: {
    name: "sienna",
    publicName: "sienna blue",
    handle: "siennablue",
    status: "low battery, good playlist",
    statusLines: ["low battery", "good playlist"],
    mood: "recharging",
    song: "Pink Moon",
    artist: "Nick Drake",
    about: "soft chaos. keeps every photo. probably listening from bed.",
    stats: ["111 posts", "240 followers", "219 following"],
    theme: ["#342d50", "#a786d9", "#d9859d", "#f0b66f"],
    photoClass: "sienna",
    color: "rgba(167, 134, 217, .14)",
    moments: [
      ["mazzy star again, naturally", "10:48 PM"],
      ["saved three photos to late night", "today"]
    ]
  }
};

const rooms = {
  late: {
    name: "Late Night",
    kicker: "room open since 10:44 PM",
    description: "No plans, no pressure, just good company in the quiet hours.",
    song: "Crushed Velvet",
    tint: "linear-gradient(135deg, #151b28, #2c2230)"
  },
  shore: {
    name: "North Shore Girls",
    kicker: "summer archive active",
    description: "Image walls, old beach photos, and the same five stories told better each time.",
    song: "Bags",
    tint: "linear-gradient(135deg, #142333, #243f4b)"
  },
  smokers: {
    name: "The Smokers Outside",
    kicker: "3 people active",
    description: "A standing room for sidewalk updates, half-jokes, and leaving the party for air.",
    song: "Supercut",
    tint: "linear-gradient(135deg, #251d20, #453520)"
  }
};

function normalizeContact(value) {
  const trimmedValue = value.trim().toLowerCase();
  if (trimmedValue.includes("@")) {
    return trimmedValue;
  }
  return trimmedValue.replace(/\D/g, "");
}

function readStoredValue(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return memoryStorage[key] || null;
  }
}

function writeStoredValue(key, value) {
  memoryStorage[key] = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    // file:// or privacy-restricted contexts can block storage.
  }
}

function removeStoredValue(key) {
  memoryStorage[key] = "";
  try {
    localStorage.removeItem(key);
  } catch {
    // The in-memory fallback is enough for the current prototype session.
  }
}

function getAccounts() {
  try {
    return JSON.parse(readStoredValue(ACCOUNT_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts) {
  writeStoredValue(ACCOUNT_STORAGE_KEY, JSON.stringify(accounts));
}

function getAccountAestheticMap() {
  try {
    return JSON.parse(readStoredValue(ACCOUNT_AESTHETICS_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveAccountAesthetic(contact, aesthetic) {
  if (!contact) {
    return;
  }

  writeStoredValue(ACCOUNT_AESTHETICS_STORAGE_KEY, JSON.stringify({
    ...getAccountAestheticMap(),
    [normalizeContact(contact)]: aesthetic
  }));
}

function getSavedAccountAesthetic(account) {
  const aestheticMap = getAccountAestheticMap();
  const contacts = [account.contact, account.phone, ...(account.contacts || [])].filter(Boolean);
  const savedContact = contacts.find((contact) => aestheticMap[normalizeContact(contact)]);
  return savedContact ? aestheticMap[normalizeContact(savedContact)] : "";
}

function accountMatchesContact(account, contact) {
  if (!contact) {
    return false;
  }

  return [account.contact, account.phone, ...(account.contacts || [])]
    .filter(Boolean)
    .some((accountContact) => normalizeContact(accountContact) === contact);
}

function ensureDefaultTestAccount() {
  const accounts = getAccounts();
  const hasDefaultAccount = accounts.some((account) => (
    accountMatchesContact(account, DEFAULT_TEST_ACCOUNT.contact)
    || accountMatchesContact(account, DEFAULT_TEST_ACCOUNT.phone)
  ));

  if (!hasDefaultAccount) {
    saveAccounts([DEFAULT_TEST_ACCOUNT, ...accounts]);
  }
}

function setSession(contact) {
  writeStoredValue(SESSION_STORAGE_KEY, contact);
}

function clearSession() {
  removeStoredValue(SESSION_STORAGE_KEY);
}

function getCurrentAccount() {
  const sessionContact = readStoredValue(SESSION_STORAGE_KEY);
  return getAccounts().find((account) => accountMatchesContact(account, sessionContact)) || null;
}

function getAccountContact(account) {
  return account.contact || account.phone;
}

function updateCurrentAccount(updater) {
  const account = getCurrentAccount();
  if (!account) {
    return null;
  }

  const accountContact = getAccountContact(account);
  let updatedAccount = account;
  const accounts = getAccounts().map((storedAccount) => {
    if (getAccountContact(storedAccount) !== accountContact) {
      return storedAccount;
    }
    updatedAccount = updater(storedAccount);
    return updatedAccount;
  });
  saveAccounts(accounts);
  return updatedAccount;
}

function getInitial(name) {
  return (name.trim()[0] || "p").toLowerCase();
}

function getAestheticName(aesthetic) {
  return aesthetic === "2014" ? "2014" : "Midnight Apartment";
}

function applyAesthetic(aesthetic = "midnight") {
  const normalizedAesthetic = aesthetic === "2014" ? "2014" : "midnight";
  document.body.dataset.aesthetic = normalizedAesthetic;
  writeStoredValue(AESTHETIC_STORAGE_KEY, normalizedAesthetic);
  aestheticButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.aesthetic === normalizedAesthetic);
  });
  activeAestheticLabel.textContent = `Current: ${getAestheticName(normalizedAesthetic)}`;
}

function formatMomentTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function formatFeedTimestamp(date = new Date()) {
  return `${date.toLocaleDateString([], { month: "short", day: "numeric" })}, ${formatMomentTime(date)}`;
}

function formatLiveDate(date = new Date()) {
  return date.toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
}

function weatherCodeToText(code) {
  if ([0].includes(code)) return "clear";
  if ([1, 2].includes(code)) return "partly cloudy";
  if ([3].includes(code)) return "cloudy";
  if ([45, 48].includes(code)) return "foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "rain";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snow";
  if ([95, 96, 99].includes(code)) return "stormy";
  return "weather";
}

function updateLiveContext() {
  liveContext.textContent = `${formatLiveDate()} · ${formatMomentTime()} · ${weatherText} in ${weatherPlace}`;
  updateHomeGreeting();
}

function updateHomeGreeting() {
  const hour = new Date().getHours();
  const daypart = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  homeGreeting.textContent = `good ${daypart}, ${currentDisplayName}`;
}

async function loadWeather() {
  const latitude = 40.6782;
  const longitude = -73.9442;

  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=fahrenheit`);
    if (!response.ok) {
      throw new Error("Weather request failed");
    }

    const data = await response.json();
    const current = data.current;
    weatherText = `${weatherCodeToText(current.weather_code)}, ${Math.round(current.temperature_2m)}°F`;
    weatherPlace = "Brooklyn";
  } catch {
    weatherText = "weather unavailable";
    weatherPlace = "Brooklyn";
  }

  updateLiveContext();
}

function getProfileDisplayName(profile) {
  return profile.publicName || profile.name;
}

function getProfileHandle(profile) {
  return profile.handle || getProfileDisplayName(profile).toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function normalizeAccountPublicPosts(account) {
  if (!account?.publicPosts?.length) {
    return account;
  }

  const accountName = account.displayName || account.name || account.firstName || "you";
  let changed = false;
  const publicPosts = account.publicPosts.map((post, index) => {
    const inferredOwner = post.owner || (post.source === "repost" || (post.author && post.author !== accountName) ? "repost" : "self");
    const normalized = {
      ...post,
      id: post.id || `${inferredOwner}-${Date.now()}-${index}`,
      owner: inferredOwner,
      source: post.source || (inferredOwner === "repost" ? "repost" : "authored")
    };

    if (!post.id || !post.owner || !post.source) {
      changed = true;
    }

    return normalized;
  });

  if (!changed) {
    return account;
  }

  const normalizedAccount = { ...account, publicPosts };
  const accountContact = getAccountContact(account);
  saveAccounts(getAccounts().map((storedAccount) => (
    getAccountContact(storedAccount) === accountContact ? normalizedAccount : storedAccount
  )));
  return normalizedAccount;
}

function getProfilePosts(profile) {
  const displayName = getProfileDisplayName(profile);
  const posts = [
    {
      age: "May 20, 9:42 PM",
      text: "everything feels like\nit’s happening\nall at once.",
      type: "photo",
      imageClass: "window-photo",
      likes: 243
    },
    {
      age: "May 17, 11:08 PM",
      text: "some nights just\nfeel like this",
      type: "photo",
      imageClass: "city-rain-photo",
      likes: 376
    },
    {
      age: "May 15, 12:24 AM",
      text: "songs that stay",
      type: "songs",
      likes: 189
    },
    {
      age: "May 14, 8:16 AM",
      text: "mornings like these",
      type: "photo",
      imageClass: "morning-window-photo",
      likes: 201
    }
  ];

  if (currentProfileUser === "self") {
    const account = getCurrentAccount();
    const storedPosts = (account?.publicPosts || []).map((post) => ({
      ...post,
      author: post.author || displayName,
      age: post.age || "now"
    }));
    const storedPostIds = new Set(storedPosts.map((post) => post.id).filter(Boolean));
    const hiddenSamplePostIds = new Set(account?.hiddenSamplePostIds || []);
    const authoredPosts = posts.map((post, index) => ({
      ...post,
      id: `sample-${index}`,
      owner: "self",
      source: "sample",
      author: displayName
    })).filter((post) => !storedPostIds.has(post.id) && !hiddenSamplePostIds.has(post.id));
    return [...storedPosts, ...authoredPosts];
  }

  return posts.map((post) => ({
    ...post,
    author: displayName
  }));
}

function renderPostActionButtons(post) {
  const editMarkup = post.owner === "self" && post.id
    ? `<button class="edit-post-button" type="button" data-edit-post="${escapeHtml(post.id)}">edit</button>`
    : "";
  const repostMarkup = post.source === "repost" || post.owner === "repost"
    ? `<button class="is-reposted" type="button" data-repost-button data-repost-id="${escapeHtml(post.id || "")}" aria-pressed="true">un-repost</button>`
    : `<button type="button" data-repost-button aria-pressed="false">⇄</button>`;

  return `<span class="post-secondary-actions">${editMarkup}${repostMarkup}</span>`;
}

function renderProfilePostCards(posts, profile) {
  momentsGrid.innerHTML = "";
  momentsGrid.className = "moments-list profile-public-grid";

  if (!posts.length) {
    momentsGrid.innerHTML = `<article class="empty-moment">Nothing public here yet.</article>`;
    return;
  }

  posts.forEach((post) => {
    const article = document.createElement("article");
    article.className = `profile-public-post ${post.type || "text"}-profile-post`;
    if (post.id) {
      article.dataset.postId = post.id;
    }
    const uploadMarkup = renderUploadedMedia(post, "profile");
    const imageMarkup = !uploadMarkup && post.type === "photo"
      ? `<div class="profile-post-photo ${post.imageClass || "window-photo"}"></div>`
      : "";
    const songMarkup = !uploadMarkup && post.type === "songs"
      ? `<div class="profile-song-list">
          <div><span class="song-cover cover-one"></span><strong>Pink Moon</strong><em>Nick Drake</em><button type="button" aria-label="Play Pink Moon">▶</button></div>
          <div><span class="song-cover cover-two"></span><strong>Holocene</strong><em>Bon Iver</em><button type="button" aria-label="Play Holocene">▶</button></div>
          <div><span class="song-cover cover-three"></span><strong>Cherry Wine</strong><em>Hozier</em><button type="button" aria-label="Play Cherry Wine">▶</button></div>
        </div>`
      : "";
    article.innerHTML = `
      <header>
        <span class="avatar ${escapeHtml(profile.photoClass)}">${escapeHtml(getInitial(profile.name))}</span>
        <div>
          <strong>${escapeHtml(post.author || getProfileDisplayName(profile))}</strong>
          <time>${escapeHtml(post.age)}</time>
        </div>
      </header>
      <p>${escapeHtml(post.text).replace(/\n/g, "<br>")}</p>
      ${uploadMarkup}
      ${imageMarkup}
      ${songMarkup}
      <footer><button type="button" data-like-button>♡ ${escapeHtml(String(post.likes || 0))}</button>${renderPostActionButtons(post)}</footer>
    `;
    momentsGrid.append(article);
  });
}

function renderMoments(account) {
  if (currentProfileUser === "self") {
    renderProfileSection("posts");
  }
}

function renderProfileBoards(profile) {
  const boards = [
    ["rainy windows", "42 saves", "window-photo"],
    ["late drives", "31 saves", "city-rain-photo"],
    ["songs that stay", "18 saves", "playlist-board"],
    ["soft mornings", "24 saves", "morning-window-photo"]
  ];

  profileAboutPanel.hidden = true;
  momentsGrid.className = "moments-list profile-board-grid";

  if (currentProfileUser === "self") {
    momentsGrid.innerHTML = `
      <button class="profile-board-card create-board-card" type="button">
        <span class="create-board-plus">＋</span>
        <strong>Create new board</strong>
        <span>Save posts, uploads, songs, and moments into a collection.</span>
      </button>
    `;
    return;
  }

  momentsGrid.innerHTML = boards.map(([title, count, photoClass], index) => `
    <button class="profile-board-card" type="button" data-board-index="${index}">
      <div class="profile-board-cover ${escapeHtml(photoClass)}"></div>
      <strong>${escapeHtml(title)}</strong>
      <span>${escapeHtml(count)} by ${escapeHtml(profile.name)}</span>
    </button>
  `).join("");
}

function renderBoardDetail(boardIndex) {
  const profile = getProfileData(currentProfileUser);
  if (!profile) {
    return;
  }

  const boards = [
    ["rainy windows", "42 saves", "window-photo"],
    ["late drives", "31 saves", "city-rain-photo"],
    ["songs that stay", "18 saves", "playlist-board"],
    ["soft mornings", "24 saves", "morning-window-photo"]
  ];
  const [title, count, photoClass] = boards[boardIndex] || boards[0];
  const posts = getProfilePosts(profile).slice(0, 4);
  renderProfilePostCards(posts, profile);
  momentsGrid.classList.add("board-detail-grid");
  momentsGrid.insertAdjacentHTML("afterbegin", `
    <article class="board-detail-hero">
      <button type="button" class="board-back-button" data-board-back>‹ boards</button>
      <div class="profile-board-cover ${escapeHtml(photoClass)}"></div>
      <div>
        <p class="kicker">board</p>
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(count)} · by ${escapeHtml(profile.name)}</p>
      </div>
    </article>
  `);
}

function renderProfileSection(section = "posts") {
  const profile = getProfileData(currentProfileUser);
  if (!profile) {
    return;
  }

  profileTabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.profileTab === section);
  });

  if (section === "boards") {
    renderProfileBoards(profile);
    return;
  }

  if (section === "about") {
    momentsGrid.innerHTML = "";
    momentsGrid.className = "moments-list profile-public-grid";
    profileAboutPanel.hidden = false;
    return;
  }

  profileAboutPanel.hidden = true;
  renderProfilePostCards(getProfilePosts(profile), profile);
}

function getSelfProfileData(account = getCurrentAccount()) {
  const displayName = account?.displayName || account?.name || account?.firstName || "you";
  const statusText = account?.statusText || "in bed watching rain hit the window";
  const status = account?.status || "wandering";
  const [song, artist] = [
    account?.profileSong || "Bags",
    account?.profileArtist || "Clairo"
  ];

  return {
    name: displayName,
    publicName: account?.legalName || `${account?.firstName || displayName} ${account?.lastName || ""}`.trim(),
    handle: displayName.toLowerCase().replace(/[^a-z0-9]+/g, ""),
    status,
    statusLines: [statusText, `${status}, open to talk`],
    song,
    artist,
    about: "your room, visible to mutuals. real identity underneath, display name on top.",
    stats: ["4 posts", "18 followers", "21 following"],
    theme: ["#2b4057", "#c18f5e", "#151b28", "#7fa6d8"],
    photoClass: "you",
    profilePhoto: account?.profilePhoto || "",
    verified: `${getAccountContact(account || DEFAULT_TEST_ACCOUNT).includes("@") ? "email" : "phone"} verified`,
    moments: account?.moments || []
  };
}

function getProfileData(userId) {
  return userId === "self" ? getSelfProfileData() : people[userId];
}

function renderProfile(userId = "self") {
  currentProfileUser = userId;
  const profile = getProfileData(userId);
  if (!profile) {
    return;
  }

  const isSelf = userId === "self";
  profileKicker.textContent = isSelf ? "your public profile" : "public profile";
  profileTitle.textContent = getProfileDisplayName(profile);
  profileHandle.textContent = `@${getProfileHandle(profile)}`;
  profileStatus.innerHTML = profile.statusLines.map(escapeHtml).join("<br>");
  profileStats.innerHTML = profile.stats.map((stat) => {
    const [value, ...label] = stat.split(" ");
    return `<div><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label.join(" "))}</span></div>`;
  }).join("");
  profileAbout.textContent = profile.about;
  profileSongTitle.textContent = profile.song;
  profileSongArtist.textContent = profile.artist;
  profileMiniCover.style.setProperty("--cover-a", profile.theme[0]);
  profileMiniCover.style.setProperty("--cover-b", profile.theme[1]);
  profileVerifiedBadge.textContent = "★";
  profileVerifiedBadge.title = isSelf ? profile.verified : "verified mutual";
  const isFollowingFeed = Boolean(getCurrentAccount()?.followedFeeds?.includes(userId));
  profileActionButton.textContent = isSelf ? "your feed" : (isFollowingFeed ? "following feed" : "follow feed");
  profileActionButton.classList.toggle("is-following", isFollowingFeed);

  profileSongPicker.hidden = true;
  profileAboutPanel.hidden = true;

  if (isSelf) {
    const selfProfile = getSelfProfileData();
    if (selfProfile.profilePhoto) {
      profilePhoto.src = selfProfile.profilePhoto;
      profilePhoto.hidden = false;
      profilePhotoEmpty.hidden = true;
    } else {
      profilePhoto.removeAttribute("src");
      profilePhoto.hidden = true;
      profilePhotoEmpty.className = "profile-photo-empty";
      profilePhotoEmpty.innerHTML = `<span data-self-initial>${escapeHtml(getInitial(selfProfile.name))}</span>`;
      profilePhotoEmpty.hidden = false;
    }
    renderProfileSection("posts");
    return;
  }

  profilePhoto.removeAttribute("src");
  profilePhoto.hidden = true;
  profilePhotoEmpty.className = `profile-photo-empty friend-photo ${profile.photoClass}`;
  profilePhotoEmpty.innerHTML = `<span class="avatar ${profile.photoClass}">${escapeHtml(getInitial(profile.name))}</span>`;
  profilePhotoEmpty.hidden = false;
  renderProfileSection("posts");
}

function addMoment(text) {
  const updatedAccount = updateCurrentAccount((account) => ({
    ...account,
    moments: [
      { text, time: formatMomentTime() },
      ...(account.moments || [])
    ].slice(0, 18)
  }));

  if (updatedAccount) {
    renderMoments(updatedAccount);
    if (currentProfileUser === "self") {
      renderProfile("self");
    }
  }
}

function applyAccount(account) {
  account = normalizeAccountPublicPosts(account);
  const firstStatus = account.status || "wandering";
  const displayName = account.displayName || account.name || account.firstName;
  const initial = getInitial(displayName);
  const statusText = account.statusText || "in bed watching rain hit the window";

  currentDisplayName = displayName;
  updateHomeGreeting();
  applyAesthetic(getSavedAccountAesthetic(account) || account.aesthetic || readStoredValue(AESTHETIC_STORAGE_KEY) || "midnight");
  selfName.textContent = displayName;
  selfAvatar.textContent = initial;
  selfMood.textContent = `${firstStatus}, open to talk`;
  statusInput.value = statusText;

  if (account.profilePhoto) {
    profilePhoto.src = account.profilePhoto;
    profilePhoto.hidden = false;
    profilePhotoEmpty.hidden = true;
  } else {
    profilePhoto.removeAttribute("src");
    profilePhoto.hidden = true;
    profilePhotoEmpty.hidden = false;
  }
  if (account.profileSong && account.profileArtist) {
    railSong.textContent = account.profileSong;
    railArtist.textContent = account.profileArtist;
    songSelect.value = `${account.profileSong}|${account.profileArtist}`;
  }

  selfInitials.forEach((node) => {
    node.textContent = initial;
  });
  selfNames.forEach((node) => {
    node.textContent = displayName;
  });
  selfStates.forEach((node) => {
    node.textContent = firstStatus;
  });
  if (currentProfileUser === "self") {
    renderProfile("self");
  }
}

function unlockApp(account) {
  applyAccount(account);
  authScreen.hidden = true;
  appShell.classList.remove("is-locked");
}

function lockApp() {
  authScreen.hidden = false;
  appShell.classList.add("is-locked");
}

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  authTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.authMode === mode);
  });
  realNameFields.hidden = !isSignup;
  displayNameLabel.hidden = !isSignup;
  firstNameInput.required = isSignup;
  lastNameInput.required = isSignup;
  statusSeedText.textContent = isSignup ? "First status" : "Current status";
  statusSeedInput.placeholder = isSignup ? "awake but barely" : "back from work, quiet tonight";
  authSubmit.textContent = isSignup ? "Create account" : "Log in";
  authHint.hidden = isSignup;
  authError.textContent = "";
}

function bootAuth() {
  const account = getCurrentAccount();
  if (account) {
    unlockApp(account);
    return;
  }

  lockApp();
}

function showView(viewId) {
  setMessagesOpen(false);
  setRoomsOpen(false);

  navButtons.forEach((button) => {
    const isFriendProfile = viewId === "profile" && currentProfileUser !== "self";
    const isActive = button.dataset.view === viewId && !isFriendProfile;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  views.forEach((view) => {
    view.classList.toggle("active-view", view.id === viewId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setMessagesOpen(isOpen) {
  if (isOpen) {
    setRoomsOpen(false);
  }
  document.body.classList.toggle("messages-open", isOpen);
  messagesDock.setAttribute("aria-expanded", String(isOpen));
  messagesDrawer.setAttribute("aria-hidden", String(!isOpen));
}

function toggleMessagesDrawer() {
  setMessagesOpen(!document.body.classList.contains("messages-open"));
}

function setRoomsOpen(isOpen) {
  if (isOpen) {
    setMessagesOpen(false);
  }
  document.body.classList.toggle("rooms-open", isOpen);
  roomsDock.setAttribute("aria-expanded", String(isOpen));
  roomsDrawer.setAttribute("aria-hidden", String(!isOpen));
}

function toggleRoomsDrawer() {
  setRoomsOpen(!document.body.classList.contains("rooms-open"));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#039;"
    };
    return replacements[character];
  });
}

function updateFeedCount() {
  pruneExpiredFeedItems();
  const visibleItems = feedList.querySelectorAll("[data-feed]").length;
  feedCount.textContent = String(visibleItems);
}

function pruneExpiredFeedItems() {
  const oneDay = 24 * 60 * 60 * 1000;
  const now = Date.now();
  feedList.querySelectorAll("[data-created-at]").forEach((item) => {
    const createdAt = Number(item.dataset.createdAt);
    if (createdAt && now - createdAt > oneDay) {
      item.remove();
    }
  });
}

function parseLikeCount(text) {
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function formatPostTimestamp(date = new Date()) {
  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function handleLikeClick(button) {
  const currentCount = parseLikeCount(button.textContent);
  const isLiked = button.classList.toggle("is-liked");
  button.textContent = `${isLiked ? "♥" : "♡"} ${isLiked ? currentCount + 1 : Math.max(0, currentCount - 1)}`;
  button.setAttribute("aria-pressed", String(isLiked));
}

function getCardPostData(card) {
  const author = card.querySelector(".feed-author-name strong, header strong")?.textContent?.trim() || "someone";
  const text = card.querySelector(":scope > p")?.innerText?.trim() || "reposted something";
  const photo = card.querySelector(".profile-post-photo, .feed-photo");
  const imageClass = photo ? [...photo.classList].find((className) => !["profile-post-photo", "feed-photo"].includes(className)) : "";
  const uploadMedia = card.querySelector(".feed-upload-media, .profile-upload-media");
  const type = uploadMedia?.dataset.mediaKind || (card.querySelector(".profile-song-list, .feed-album, .feed-playlist") ? "songs" : (photo ? "photo" : "text"));

  return {
    author,
    text,
    type,
    mediaUrl: uploadMedia?.getAttribute("src") || "",
    mediaName: uploadMedia?.dataset.mediaName || "",
    imageClass,
    age: formatPostTimestamp(),
    likes: 0
  };
}

function renderUploadedMedia(post, variant = "feed") {
  if (!post.mediaUrl) {
    return "";
  }

  const className = variant === "profile" ? "profile-upload-media" : "feed-upload-media";
  const mediaName = escapeHtml(post.mediaName || "uploaded media");

  if (post.type === "image") {
    return `<img class="${className}" data-media-kind="image" data-media-name="${mediaName}" src="${post.mediaUrl}" alt="${mediaName}" />`;
  }

  if (post.type === "video") {
    return `<video class="${className}" data-media-kind="video" data-media-name="${mediaName}" src="${post.mediaUrl}" controls></video>`;
  }

  if (post.type === "audio") {
    return `<div class="feed-audio-card"><strong>${mediaName}</strong><audio class="${className}" data-media-kind="audio" data-media-name="${mediaName}" src="${post.mediaUrl}" controls></audio></div>`;
  }

  return "";
}

function handleRepostClick(button) {
  const card = button.closest(".public-post, .profile-public-post");
  if (!card) {
    return;
  }

  if (button.classList.contains("is-reposted")) {
    handleUnrepostClick(button);
    return;
  }

  const post = {
    ...getCardPostData(card),
    id: `repost-${Date.now()}`,
    owner: "repost",
    source: "repost"
  };
  const updatedAccount = updateCurrentAccount((account) => ({
    ...account,
    publicPosts: [
      post,
      ...(account.publicPosts || [])
    ].slice(0, 24),
    moments: [
      { text: `reposted ${post.author}'s feed post`, time: formatMomentTime() },
      ...(account.moments || [])
    ].slice(0, 18)
  }));

  button.classList.add("is-reposted");
  button.textContent = "un-repost";
  button.dataset.repostId = post.id;
  button.setAttribute("aria-pressed", "true");

  if (updatedAccount && currentProfileUser === "self") {
    renderProfileSection("posts");
  }
}

function handleUnrepostClick(button) {
  const card = button.closest(".public-post, .profile-public-post");
  const postId = button.dataset.repostId || card?.dataset.postId;

  if (!postId) {
    return;
  }

  const updatedAccount = updateCurrentAccount((account) => ({
    ...account,
    publicPosts: (account.publicPosts || []).filter((post) => post.id !== postId)
  }));

  delete button.dataset.repostId;
  button.classList.remove("is-reposted");
  button.textContent = "⇄";
  button.setAttribute("aria-pressed", "false");

  if (card?.dataset.postId === postId && (card.classList.contains("profile-public-post") || card.dataset.followedUser === "self")) {
    card.remove();
  }

  if (updatedAccount && currentProfileUser === "self") {
    renderProfileSection("posts");
  }
}

function createInternalFeedPost(profile, post) {
  const article = document.createElement("article");
  article.className = `public-post ${post.type === "photo" ? "photo-post" : post.type === "songs" ? "music-post" : "text-post"}`;
  article.dataset.followedUser = profile.name;
  if (post.id) {
    article.dataset.postId = post.id;
  }
  const uploadedMarkup = renderUploadedMedia(post, "feed");
  const mediaMarkup = uploadedMarkup || (post.type === "photo"
    ? `<div class="feed-photo ${escapeHtml(post.imageClass || "city-rain-photo")}"></div>`
    : post.type === "songs"
      ? `<div class="feed-album"><span class="album-thumb"></span><div><strong>${escapeHtml(profile.song)}</strong><span>${escapeHtml(profile.artist)}</span></div><button type="button" aria-label="Play">▶</button></div>`
      : "");

  article.innerHTML = `
    <header>
      <button class="feed-author-avatar" type="button" data-profile-user="${escapeHtml(profile.name)}" aria-label="Open ${escapeHtml(profile.name)} profile"><span class="avatar ${escapeHtml(profile.photoClass)}">${escapeHtml(getInitial(profile.name))}</span></button>
      <button class="feed-author-name" type="button" data-profile-user="${escapeHtml(profile.name)}"><strong>${escapeHtml(post.author || profile.name)}</strong><time>${escapeHtml(post.age || "now")}</time></button>
    </header>
    <p>${escapeHtml(post.text).replace(/\n/g, "<br>")}</p>
    ${mediaMarkup}
    <footer><button type="button" data-like-button>♡ ${escapeHtml(String(post.likes || 0))}</button>${renderPostActionButtons(post)}</footer>
  `;
  return article;
}

function addPostToInternalFeed(post) {
  const account = getCurrentAccount() || DEFAULT_TEST_ACCOUNT;
  const profile = {
    name: "self",
    photoClass: "you",
    song: account.profileSong || "Bags",
    artist: account.profileArtist || "Clairo"
  };
  const article = createInternalFeedPost(profile, {
    ...post,
    author: account.displayName || account.name || account.firstName || "you"
  });
  article.removeAttribute("data-followed-user");
  const nameButton = article.querySelector(".feed-author-name");
  const avatarButton = article.querySelector(".feed-author-avatar");
  if (nameButton) {
    nameButton.dataset.profileUser = "self";
    nameButton.querySelector("strong").textContent = account.displayName || account.name || account.firstName || "you";
  }
  if (avatarButton) {
    avatarButton.dataset.profileUser = "self";
    avatarButton.setAttribute("aria-label", "Open your profile");
    avatarButton.innerHTML = `<span class="avatar you" data-self-initial>${escapeHtml(getInitial(account.displayName || account.name || account.firstName || "you"))}</span>`;
  }
  document.querySelector(".public-feed-grid")?.prepend(article);
}

function submitComposerPost() {
  const text = feedComposerInput.value.trim();
  if (!text && !selectedFeedUpload) {
    feedComposerInput.focus();
    return;
  }

  const post = {
    id: `post-${Date.now()}`,
    owner: "self",
    source: "authored",
    author: currentDisplayName,
    text: text || (selectedFeedUpload ? `uploaded ${selectedFeedUpload.kind}` : ""),
    type: selectedFeedUpload?.kind || "text",
    mediaUrl: selectedFeedUpload?.dataUrl || "",
    mediaName: selectedFeedUpload?.name || "",
    age: formatPostTimestamp(),
    likes: 0
  };

  const updatedAccount = updateCurrentAccount((account) => ({
    ...account,
    publicPosts: [
      post,
      ...(account.publicPosts || [])
    ].slice(0, 24)
  }));

  addPostToInternalFeed(post);
  selectedFeedUpload = null;
  feedComposerInput.value = "";
  feedUploadInput.value = "";
  feedUploadName.textContent = "";

  if (updatedAccount && currentProfileUser === "self") {
    renderProfileSection("posts");
  }
}

function findOwnedPost(postId) {
  const storedPost = (getCurrentAccount()?.publicPosts || []).find((post) => post.id === postId && post.owner === "self");
  if (storedPost) {
    return storedPost;
  }

  if (postId?.startsWith("sample-")) {
    return getProfilePosts(getSelfProfileData()).find((post) => post.id === postId && post.owner === "self") || null;
  }

  return null;
}

function openPostEditor(postId) {
  const post = findOwnedPost(postId);
  if (!post) {
    return;
  }

  editingPostId = postId;
  postEditorText.value = post.text || "";
  postEditor.classList.add("open");
  postEditor.setAttribute("aria-hidden", "false");
  postEditorText.focus();
}

function closePostEditor() {
  editingPostId = "";
  postEditor.classList.remove("open");
  postEditor.setAttribute("aria-hidden", "true");
}

function refreshEditedPostViews(postId, nextText) {
  document.querySelectorAll(`[data-post-id="${CSS.escape(postId)}"] > p`).forEach((node) => {
    node.innerHTML = escapeHtml(nextText).replace(/\n/g, "<br>");
  });

  if (currentProfileUser === "self") {
    renderProfileSection("posts");
  }
}

function saveEditedPost() {
  if (!editingPostId) {
    return;
  }

  const nextText = postEditorText.value.trim();
  if (!nextText) {
    postEditorText.focus();
    return;
  }

  const currentPost = findOwnedPost(editingPostId);
  if (!currentPost) {
    closePostEditor();
    return;
  }

  const updatedAccount = updateCurrentAccount((account) => {
    const publicPosts = account.publicPosts || [];
    const alreadyStored = publicPosts.some((post) => post.id === editingPostId && post.owner === "self");

    return {
      ...account,
      publicPosts: alreadyStored
        ? publicPosts.map((post) => (
            post.id === editingPostId && post.owner === "self"
              ? { ...post, text: nextText, editedAt: formatPostTimestamp() }
              : post
          ))
        : [
            {
              ...currentPost,
              text: nextText,
              owner: "self",
              source: "authored",
              editedAt: formatPostTimestamp()
            },
            ...publicPosts
          ].slice(0, 24)
    };
  });

  if (updatedAccount) {
    refreshEditedPostViews(editingPostId, nextText);
  }
  closePostEditor();
}

function deleteEditedPost() {
  if (!editingPostId) {
    return;
  }

  const postId = editingPostId;
  const updatedAccount = updateCurrentAccount((account) => ({
    ...account,
    publicPosts: (account.publicPosts || []).filter((post) => post.id !== postId || post.owner !== "self"),
    hiddenSamplePostIds: postId.startsWith("sample-")
      ? [...new Set([...(account.hiddenSamplePostIds || []), postId])]
      : (account.hiddenSamplePostIds || [])
  }));

  document.querySelectorAll(`[data-post-id="${CSS.escape(postId)}"]`).forEach((node) => node.remove());
  if (updatedAccount && currentProfileUser === "self") {
    renderProfileSection("posts");
  }
  closePostEditor();
}

function prependFollowedFeedPosts(userId) {
  const profile = people[userId];
  const grid = document.querySelector(".public-feed-grid");
  if (!profile || !grid || grid.querySelector(`[data-followed-user="${CSS.escape(profile.name)}"]`)) {
    return;
  }

  getProfilePosts(profile).slice(0, 3).reverse().forEach((post) => {
    grid.prepend(createInternalFeedPost(profile, post));
  });
}

function handleFollowFeedClick() {
  if (currentProfileUser === "self" || !people[currentProfileUser]) {
    renderProfileSection("posts");
    return;
  }

  const updatedAccount = updateCurrentAccount((account) => {
    const followedFeeds = new Set(account.followedFeeds || []);
    followedFeeds.add(currentProfileUser);
    return {
      ...account,
      followedFeeds: [...followedFeeds],
      moments: [
        { text: `followed ${people[currentProfileUser].name}'s public feed`, time: formatMomentTime() },
        ...(account.moments || [])
      ].slice(0, 18)
    };
  });

  if (updatedAccount) {
    profileActionButton.textContent = "following feed";
    profileActionButton.classList.add("is-following");
    prependFollowedFeedPosts(currentProfileUser);
  }
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.view === "profile") {
      renderProfile("self");
    }
    showView(button.dataset.view);
  });
});

messagesDock.addEventListener("click", toggleMessagesDrawer);
roomsDock.addEventListener("click", toggleRoomsDrawer);

closeMessagesButton.addEventListener("click", () => {
  setMessagesOpen(false);
});

closeRoomsButton.addEventListener("click", () => {
  setRoomsOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMessagesOpen(false);
    setRoomsOpen(false);
  }
});

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
});

aestheticButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const aesthetic = button.dataset.aesthetic;
    applyAesthetic(aesthetic);
    const currentAccount = getCurrentAccount();
    if (currentAccount) {
      saveAccountAesthetic(getAccountContact(currentAccount), aesthetic);
    }
    const updatedAccount = updateCurrentAccount((account) => ({
      ...account,
      aesthetic,
      moments: [
        { text: `changed aesthetic to ${getAestheticName(aesthetic)}`, time: formatMomentTime() },
        ...(account.moments || [])
      ].slice(0, 18)
    }));
    if (updatedAccount) {
      renderMoments(updatedAccount);
    }
  });
});

function handleAuthSubmit() {
  authError.textContent = "";

  const contact = normalizeContact(phoneInput.value);
  const password = passwordInput.value.trim();
  const accounts = getAccounts();
  const existingAccount = accounts.find((account) => accountMatchesContact(account, contact));

  if (!contact.includes("@") && contact.length < 7) {
    authError.textContent = "Use a phone number with at least 7 digits or an email address.";
    phoneInput.focus();
    return;
  }

  if (contact.includes("@") && !contact.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    authError.textContent = "Use a valid email address.";
    phoneInput.focus();
    return;
  }

  if (password.length < 4) {
    authError.textContent = "Use a password with at least 4 characters for this prototype.";
    passwordInput.focus();
    return;
  }

  if (authMode === "signup") {
    if (existingAccount) {
      authError.textContent = "That phone or email already has an account. Try logging in.";
      phoneInput.focus();
      return;
    }

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    if (!firstName || !lastName) {
      authError.textContent = "First and last name are required for real identity.";
      (firstName ? lastNameInput : firstNameInput).focus();
      return;
    }

    const displayName = displayNameInput.value.trim() || firstName;

    const account = {
      contact,
      phone: contact,
      password,
      firstName,
      lastName,
      legalName: `${firstName} ${lastName}`,
      name: displayName,
      displayName,
      status: "wandering",
      statusText: statusSeedInput.value.trim() || "quietly here",
      profilePhoto: "",
      moments: [
        {
          text: "created a Presence account",
          time: formatMomentTime()
        }
      ]
    };

    accounts.push(account);
    saveAccounts(accounts);
    setSession(contact);
    saveAccountAesthetic(contact, account.aesthetic || "midnight");
    unlockApp(account);
    return;
  }

  if (!existingAccount || existingAccount.password !== password) {
    authError.textContent = "No matching local account found. For the stable test account, use alex@example.com / password.";
    return;
  }

  const currentStatus = statusSeedInput.value.trim();
  const accountForSession = currentStatus
    ? {
        ...existingAccount,
        status: "wandering",
        statusText: currentStatus,
        moments: [
          { text: `came online with status "${currentStatus}"`, time: formatMomentTime() },
          ...(existingAccount.moments || [])
        ].slice(0, 18)
      }
    : existingAccount;

  if (currentStatus) {
    saveAccounts(accounts.map((account) => (
      getAccountContact(account) === getAccountContact(existingAccount) ? accountForSession : account
    )));
  }

  setSession(contact);
  const savedAesthetic = getSavedAccountAesthetic(accountForSession);
  unlockApp(savedAesthetic ? { ...accountForSession, aesthetic: savedAesthetic } : accountForSession);
}

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleAuthSubmit();
});

authSubmit.addEventListener("click", (event) => {
  event.preventDefault();
  handleAuthSubmit();
});

signOutButton.addEventListener("click", () => {
  clearSession();
  passwordInput.value = "";
  setAuthMode("login");
  lockApp();
});

personTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    const person = people[tile.dataset.person];
    personTiles.forEach((item) => item.classList.remove("active"));
    tile.classList.add("active");
    document.documentElement.style.setProperty("--panel-soft", person.color);
    railSong.textContent = person.song;
    railArtist.textContent = person.artist;
    renderProfile(tile.dataset.person);
    showView("profile");
  });
});

profileLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const userId = link.dataset.profileUser;
    if (!userId || link.classList.contains("person-tile")) {
      return;
    }

    event.preventDefault();
    renderProfile(userId);
    showView("profile");
  });
});

document.addEventListener("click", (event) => {
  const editPostButton = event.target.closest("[data-edit-post]");
  if (editPostButton) {
    openPostEditor(editPostButton.dataset.editPost);
    return;
  }

  const boardBackButton = event.target.closest("[data-board-back]");
  if (boardBackButton) {
    renderProfileBoards(getProfileData(currentProfileUser));
    return;
  }

  const boardCard = event.target.closest("[data-board-index]");
  if (boardCard) {
    renderBoardDetail(Number(boardCard.dataset.boardIndex));
    return;
  }

  const likeButton = event.target.closest("[data-like-button]");
  if (likeButton) {
    handleLikeClick(likeButton);
    return;
  }

  const repostButton = event.target.closest("[data-repost-button]");
  if (repostButton) {
    handleRepostClick(repostButton);
    return;
  }

  if (event.defaultPrevented) {
    return;
  }

  const profileLink = event.target.closest("[data-profile-user]");
  if (profileLink && !profileLink.classList.contains("person-tile")) {
    const userId = profileLink.dataset.profileUser;
    if (userId) {
      event.preventDefault();
      renderProfile(userId);
      showView("profile");
    }
  }
});

profileBackButton.addEventListener("click", () => {
  showView("layer");
});

profileTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderProfileSection(button.dataset.profileTab);
  });
});

profileActionButton.addEventListener("click", handleFollowFeedClick);

feedUploadInput.addEventListener("change", () => {
  const file = feedUploadInput.files?.[0];
  if (!file) {
    selectedFeedUpload = null;
    feedUploadName.textContent = "";
    return;
  }

  const kind = file.type.startsWith("image/")
    ? "image"
    : file.type.startsWith("audio/")
      ? "audio"
      : file.type.startsWith("video/")
        ? "video"
        : "";

  if (!kind) {
    selectedFeedUpload = null;
    feedUploadName.textContent = "use image, sound, or video";
    feedUploadInput.value = "";
    return;
  }

  feedUploadName.textContent = file.name;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    selectedFeedUpload = {
      kind,
      name: file.name,
      dataUrl: reader.result
    };
  });
  reader.readAsDataURL(file);
});

feedPostButton.addEventListener("click", submitComposerPost);

feedComposerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    submitComposerPost();
  }
});

saveEditPostButton.addEventListener("click", saveEditedPost);
deletePostButton.addEventListener("click", deleteEditedPost);
cancelEditPostButton.addEventListener("click", closePostEditor);
postEditor.addEventListener("click", (event) => {
  if (event.target === postEditor) {
    closePostEditor();
  }
});

statusForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const status = statusInput.value.trim() || "quietly here";
  const mood = moodSelect.value;
  selfMood.textContent = `${mood}, open to talk`;
  selfStates.forEach((node) => {
    node.textContent = mood;
  });

  const updatedAccount = updateCurrentAccount((account) => ({
    ...account,
    status: mood,
    statusText: status,
    moments: [
      { text: `updated status to "${status}"`, time: formatMomentTime() },
      ...(account.moments || [])
    ].slice(0, 18)
  }));
  if (updatedAccount) {
    applyAccount(updatedAccount);
  }

  const update = document.createElement("article");
  update.className = "feed-item";
  update.dataset.feed = "true";
  update.dataset.createdAt = String(Date.now());
  update.innerHTML = `
    <span class="feed-dot amber"></span>
    <div>
      <strong>You updated your presence</strong>
      <p>“${escapeHtml(status)}” · ${mood}</p>
    </div>
    <time>${formatFeedTimestamp()}</time>
  `;
  feedList.prepend(update);
  updateFeedCount();
});

roomTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const room = rooms[tab.dataset.room];
    roomTabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    roomsTitle.textContent = room.name.toLowerCase();
    roomName.textContent = room.name;
    roomDescription.textContent = room.description;
    roomKicker.textContent = room.kicker;
    roomSong.textContent = room.song;
    roomEnvironment.style.setProperty("--room-tint", room.tint);
    document.querySelector(".room-canvas").style.background = `
      linear-gradient(180deg, rgba(8, 11, 18, .08), rgba(8, 11, 18, .84)),
      radial-gradient(circle at 72% 32%, rgba(240, 182, 111, .16), transparent 18%),
      ${room.tint}
    `;
    addMoment(`visited ${room.name}`);
  });
});

songSelect.addEventListener("change", () => {
  const [song, artist] = songSelect.value.split("|");
  railSong.textContent = song;
  railArtist.textContent = artist;
  const updatedAccount = updateCurrentAccount((account) => ({
    ...account,
    profileSong: song,
    profileArtist: artist,
    moments: [
      { text: `changed profile song to ${song}`, time: formatMomentTime() },
      ...(account.moments || [])
    ].slice(0, 18)
  }));
  if (updatedAccount) {
    renderProfile("self");
  }

  const update = document.createElement("article");
  update.className = "feed-item";
  update.dataset.feed = "true";
  update.dataset.createdAt = String(Date.now());
  update.innerHTML = `
      <span class="feed-dot rose"></span>
      <div>
      <strong>You changed your profile song</strong>
      <p>${song} · ${artist}. Your room light adjusted.</p>
    </div>
    <time>${formatFeedTimestamp()}</time>
  `;
  feedList.prepend(update);
  updateFeedCount();
});

updateFeedCount();
updateLiveContext();
setInterval(updateLiveContext, 30000);
loadWeather();
setAuthMode("signup");
ensureDefaultTestAccount();
applyAesthetic(readStoredValue(AESTHETIC_STORAGE_KEY) || "midnight");
bootAuth();
