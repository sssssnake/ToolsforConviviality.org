
const REVIEWED = "October 2026";
// Reviews first published after October 2026: date -> slugs. Everything else keeps REVIEWED.
const LATER = {"2026-12-25":["verityped"],"2026-11-12":["listmonk","ghost","buttondown","keila","mautic","kit","mailchimp"],"2026-11-13":["liberapay","open-collective","ko-fi","github-sponsors","buy-me-a-coffee","steady","patreon"],"2026-11-15":["zettlr","apostrophe","calligra-words","typst","ia-writer","lyx","grist","baserow","nocodb","visidata","marp","slidev","revealjs","quarto","presenterm","hedgedoc","la-suite-docs","wordpress","publii","silex","webstudio","neocities","bear-blog","carrd","microsoft-excel","microsoft-powerpoint","manus","notion","squarespace","wix"],"2026-11-17":["rembg","withoutbg","backgroundremover","imgly-background-removal","backgroundkiller","antura","gcompris","eduactiv8","lingoplaytime","remove-bg","lingokids"],"2026-12-02":["libreelec","osmc","plasma-bigscreen","webos-ose","flauncher","jellyfin-androidtv","google-tv"]};
const revDate = t => (Object.entries(LATER).find(([, l]) => l.includes(t.slug)) || ["2026-10-23"])[0];
const revMonth = t => ({ "10": "October", "11": "November", "12": "December" })[revDate(t).slice(5, 7)] + " " + revDate(t).slice(0, 4);
const CRITERIA = [
  { key: "foot", name: "Footprint", from: "Biological degradation", q: "Does it run light, work offline, and keep going on an old laptop, or does it need new hardware and a data centre?" },
  { key: "lock", name: "Lock-in", from: "Radical monopoly", q: "Can you leave with your stuff in an open format, or does it make you depend on a whole category of product to take part?" },
  { key: "self", name: "Self-direction", from: "Overprogramming", q: "Can a normal person learn it by using it and point it at their own purposes, without dark patterns training their habits?" },
  { key: "power", name: "Power", from: "Polarization", q: "Who holds the controls? Team size, governance, open source, whether the price shuts people out, and whether your data is the product." },
  { key: "long", name: "Longevity", from: "Obsolescence", q: "Does it keep working if the company folds or you stop paying, and does it respect the hardware you already own?" },
  { key: "deliv", name: "Delivery", from: "Frustration", q: "Does it actually do the job, without ads, engagement bait, or a promise the product can't keep?" }
];
const SIZES = {
  S: { name: "Small", short: "One person or a few friends, usually self-funded.", def: "One person or a few friends, usually self-funded. Most vibe-coded apps live here." },
  M: { name: "Medium", short: "A small team or a community project with little or no outside money.", def: "A small team or a community project with little or no outside money." },
  L: { name: "Large", short: "An established company with serious investors behind it.", def: "An established company with serious investors behind it." },
  XL: { name: "Extra large", short: "One of the biggest companies in the world.", def: "One of the biggest companies in the world. We review a few as benchmarks, outside the directory, so there is something to measure the rest against." }
};
const SCOPES = {
  gadget: { name: "Gadget", def: "Does one thing, usually needs no account. You could lose it without losing anything." },
  tool: { name: "Tool", def: "An app you use regularly as part of how you work or live." },
  system: { name: "System", def: "Something your data lives in and your life runs on. Gets the most scrutiny." }
};
const CATS = [
  { id: "code", name: "Coding agents", verb: "Code with an AI agent I control", instead: "Claude Code, Codex and GitHub Copilot" },
  { id: "agents", name: "Personal agents", verb: "Get an assistant that works for me", instead: "Manus and other hosted AI agents" },
  { id: "local-ai", name: "Local AI", verb: "Chat with AI on my own machine", instead: "ChatGPT and Claude" },
  { id: "ai-images", name: "AI image tools", verb: "Make images with AI on my terms", instead: "Midjourney, DALL-E and Adobe Firefly" },
  { id: "dictation", name: "Dictation & transcription", verb: "Turn speech into text without sending it away", instead: "Otter.ai and cloud voice typing" },
  { id: "tts", name: "Text to speech", verb: "Hear text read aloud without a subscription", instead: "ElevenLabs" },
  { id: "notes", name: "Notes", verb: "Keep my own notes", instead: "OneNote, Evernote and Notion" },
  { id: "writing", name: "Writing", verb: "Write letters, reports and books", instead: "Microsoft Word" },
  { id: "files", name: "Files & sync", verb: "Move files between my devices", instead: "Google Drive, OneDrive and AirDrop" },
  { id: "maps", name: "Maps & places", verb: "Find my way without being tracked", instead: "Google Maps" },
  { id: "search", name: "Search", verb: "Search without being tracked", instead: "Google Search" },
  { id: "translate", name: "Translation", verb: "Translate without handing over my text", instead: "Google Translate and DeepL" },
  { id: "news", name: "News & feeds", verb: "Read the news I chose", instead: "Google News" },
  { id: "passwords", name: "Passwords & security", verb: "Keep my passwords safe", instead: "Google Password Manager and Microsoft Authenticator" },
  { id: "photos", name: "Photos", verb: "Keep my photos private", instead: "Google Photos and iCloud Photos" },
  { id: "effects", name: "Photo & video effects", verb: "Edit and play with pictures and video", instead: "Instagram filters, Snapchat lenses and Teams backgrounds" },
  { id: "design", name: "Design & creative tools", verb: "Draw, design and edit", instead: "Adobe Creative Cloud, Photoshop, Illustrator and Premiere" },
  { id: "whiteboards", name: "Whiteboards & diagrams", verb: "Think together on a canvas", instead: "Miro, FigJam and Mural" },
  { id: "analytics", name: "Website analytics", verb: "Count visitors without tracking them", instead: "Google Analytics" },
  { id: "email-marketing", name: "Email marketing", verb: "Email your readers and customers", instead: "Mailchimp" },
  { id: "donations", name: "Donations & memberships", verb: "Support the people who make things", instead: "Patreon" },
  { id: "talk", name: "Chat", verb: "Chat with people", instead: "WhatsApp, Slack and Teams" },
  { id: "meet", name: "Video calls", verb: "Meet without an account or a landlord", instead: "Zoom, Google Meet and Teams" },
  { id: "social", name: "Social feeds", verb: "Share and follow without being hooked", instead: "Instagram, TikTok and Facebook" },
  { id: "email", name: "Email", verb: "Send and read email", instead: "Gmail and Outlook" },
  { id: "calendar", name: "Calendar", verb: "Keep my schedule to myself", instead: "Google Calendar" },
  { id: "books", name: "Books & libraries", verb: "Own my books", instead: "Kindle, Audible, Apple Books and Google Play Books" },
  { id: "browsers", name: "Browsers", verb: "Browse the web", instead: "Chrome and Edge" },
  { id: "apps", name: "App stores", verb: "Get apps without a gatekeeper", instead: "Google Play and the App Store" },
  { id: "video", name: "Video", verb: "Watch without being watched", instead: "YouTube and Netflix" },
  { id: "music", name: "Music", verb: "Play music I own", instead: "Spotify and Apple Music" },
  { id: "home", name: "Home & network", verb: "Run my home on my own terms", instead: "Alexa and Google Home" },
  { id: "office", name: "Office suites", verb: "Work in one suite or write together", instead: "Microsoft 365 and Google Docs" },
  { id: "spreadsheets", name: "Spreadsheets", verb: "Calculate and keep track of data", instead: "Microsoft Excel and Google Sheets" },
  { id: "slides", name: "Slides", verb: "Make a presentation", instead: "Microsoft PowerPoint and Google Slides" },
  { id: "websites", name: "Websites", verb: "Build a website", instead: "Squarespace and Wix" },
  { id: "kids-languages", name: "Language apps for kids", verb: "Teach my child words in more than one language", instead: "Lingokids", hidden: true },
  { id: "tv", name: "Smart TV software", verb: "Run my TV without ads on the home screen", instead: "Google TV" },
  { id: "remove-bg", name: "Remove backgrounds", verb: "Cut the background out of a photo", instead: "remove.bg", parent: "design", hidden: true },
  { id: "collect", name: "Collecting & research", verb: "Collect and connect ideas", instead: "Pinterest and Google Keep" }
];
// Homepage groups. Any category missing here still appears, under "More".
const GROUPS = [
  { name: "AI on my own terms", cats: ["code", "agents", "local-ai", "ai-images", "dictation", "tts"] },
  { name: "Write, think and make", cats: ["notes", "writing", "office", "spreadsheets", "slides", "collect", "whiteboards", "design", "effects"] },
  { name: "Talk and meet", cats: ["talk", "meet", "social", "email", "calendar"] },
  { name: "Read, watch and listen", cats: ["news", "books", "video", "tv", "music"] },
  { name: "Find things out", cats: ["search", "maps", "translate"] },
  { name: "Keep my things safe", cats: ["files", "photos", "passwords"] },
  { name: "Run my devices", cats: ["browsers", "apps", "home"] },
  { name: "Publish a site", cats: ["websites", "analytics", "email-marketing", "donations"] }
];
function groupedCats() {
  const seen = new Set(), out = [];
  GROUPS.forEach(g => {
    const cats = g.cats.map(id => CATS.find(c => c.id === id)).filter(Boolean);
    cats.forEach(c => seen.add(c.id));
    if (cats.length) out.push({ name: g.name, cats });
  });
  const rest = CATS.filter(c => !seen.has(c.id) && !c.hidden);
  if (rest.length) out.push({ name: "More", cats: rest });
  return out;
}

const TOOLS = [
  { slug: "localsend", name: "LocalSend", cat: "files", size: "M", scope: "gadget", url: "https://localsend.org",
    one: "Send files between any two devices on the same Wi-Fi.", replaces: "AirDrop, Google Quick Share",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Free", "No account"], s: [5,5,5,5,5,4],
    body: ["Somebody at every dinner party has the good photo on a phone that will not talk to anyone else's, and what follows is the familiar ritual of emailing it to yourself, dropping it in a group chat or promising to sort it out later. LocalSend ends the ritual. It sends a file straight from one device to another over your own Wi-Fi, with encryption, and it runs on Windows, Mac, Linux, Android and iOS, so the Android phone, the iPhone and the Linux laptop at the table can all swap files with each other. No company server sits in the middle of the transfer and there is no account to create.",
      "Most of its high marks come from there being very little to subtract. It is free and open source, it asks for no account, and it sends nothing through a server run by a company, and it scores a 5 on footprint, lock-in, self-direction, power and longevity. What it asks of you in return is a moment of attention at both ends, since both devices have to be running it when a file is on its way.",
      "Transfers go over your own network, so both devices have to share one, and a file meant for somebody across town needs another route; Delivery is a 4 for that reason alone. Computer people used to call the floppy-disk-and-a-brisk-walk method sneakernet, and this is a version of it where the shoes have been swapped for Wi-Fi and the room still has to be the same room.",
      "Having it around is closer to keeping a good screwdriver in the drawer than to subscribing to anything. You open it on both ends when something needs to move, the file arrives, and there is nothing to sign into and nothing to renew."] },
  { slug: "netnewswire", name: "NetNewsWire", cat: "news", size: "S", scope: "tool", url: "https://netnewswire.com",
    one: "A fast, free RSS reader that brings the sites you choose to you.", replaces: "Google News, algorithmic feeds",
    price: "Free", source: "Open source", platforms: "Mac, iPhone, iPad",
    tags: ["Open source", "Free", "No account", "Apple only"], s: [5,4,5,4,5,4],
    body: ["There is a kind of retirement in which a programmer stops working for money and keeps programming anyway, and Brent Simmons's version of it is NetNewsWire, which he first released in 2002 and has spent his time since retiring making as good as one free app can be, away from any commercial pressure. It reads RSS feeds, the old open plumbing of the web, so you decide what shows up and in what order, with no algorithm, no feed ranking and no ads. It runs on Mac, iPhone and iPad.",
      "Your subscriptions import and export as standard OPML files, so leaving is easy. NetNewsWire scores a 5 on footprint, self-direction and longevity and a 4 on lock-in, power and delivery.",
      "It loses points only because it runs on Apple hardware alone, which ties a convivial tool to an expensive platform.",
      "The list is made of the sites you picked, in the order you chose, with nothing added to it."] },
  { slug: "comaps", name: "CoMaps", cat: "maps", size: "M", scope: "tool", url: "https://comaps.app",
    one: "Offline maps and navigation built on OpenStreetMap, run by its community.", replaces: "Google Maps",
    price: "Free", source: "Open source", platforms: "Android, iOS, Linux",
    tags: ["Open source", "Free", "No account", "Works offline"], s: [5,5,4,5,5,3],
    body: ["Anyone who has watched a phone map give up in a tunnel, a valley or a country with no data plan has wished for the road atlas that used to live in the glovebox. CoMaps is that atlas for a phone: you download a region once and then maps and navigation work offline, built on OpenStreetMap, with no account and no tracking. It runs on Android, iOS and Linux, and it exists because its contributors forked Organic Maps in 2025 over concerns about governance, transparency and shareholder profit.",
      "Since the fork they have removed the Kayak affiliate links and the Google Firebase code, rewritten the map server so it collects nothing, and made it possible to host the map files yourself. It scores a 5 on footprint, lock-in, power and longevity and a 4 on self-direction.",
      "The price is the one you would expect from an offline map. It cannot match Google on live traffic or on business listings, so on a day when you want to check a road for jams or find a particular shop by name, CoMaps will leave you guessing, and Delivery is a 3.",
      "A whole region of the map sits on your phone, ready when the signal drops, and you can host the map files yourself if you ever want to."] },
  { slug: "syncthing", name: "Syncthing", cat: "files", size: "M", scope: "system", url: "https://syncthing.net",
    one: "Keeps folders in sync directly between your own devices.", replaces: "Google Drive, OneDrive sync",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux; Android via community fork",
    tags: ["Open source", "Free", "No account"], s: [5,5,2,5,4,4],
    body: ["Moving a folder between your own machines without it travelling through somebody else's building is Syncthing's whole idea. It copies changes between your own computers with no cloud in the middle, so it is the purest answer on this list to rented storage. On the desktop it is excellent and has been for years, and it runs on Windows, Mac and Linux.",
      "Syncthing scores a 5 on footprint, lock-in and power, a 4 on longevity and delivery and a 2 on self-direction.",
      "Self-direction is low because setup asks you to understand device IDs and folder sharing, and that is more than most people want.",
      "On phones the official Android app was discontinued at the end of 2024, and the recommended community fork went through a messy change of maintainer, so Longevity takes a hit too."] },
  { slug: "obsidian", name: "Obsidian", cat: "notes", size: "M", scope: "tool", url: "https://obsidian.md",
    one: "A notes app that works on a plain folder of Markdown files.", replaces: "OneNote, Google Keep, Notion",
    price: "Free; paid sync and publishing", source: "Closed source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Free", "Works offline", "Plain files"], s: [4,5,3,3,5,4],
    body: ["A shoebox of letters outlives most filing cabinets, because anyone can open it without asking the manufacturer, and that is the quality Obsidian borrows for notes. Obsidian's best decision is that your notes are just Markdown files in a folder on your own computer, so if the company disappeared tomorrow, every note would still open in any text editor. The app runs on Windows, Mac, Linux, Android and iOS, and it is free, with paid sync and publishing.",
      "Obsidian scores a 5 on lock-in and longevity, a 4 on footprint and delivery and a 3 on self-direction and power. It scores full marks on Lock-in and Longevity.",
      "The app itself is closed source, so Power suffers, and the plugin ecosystem can turn note-taking into a hobby of configuring note-taking. Sync and publishing are paid add-ons, though free alternatives work fine.",
      "Your notes are a folder of Markdown files that you can open in any text editor, with or without the app."] },
  { slug: "ente", name: "Ente Photos", cat: "photos", size: "M", scope: "system", url: "https://ente.io",
    one: "End-to-end encrypted photo backup and sharing.", replaces: "Google Photos, iCloud Photos",
    price: "Paid storage plans", source: "Open source", platforms: "Android, iOS, web, desktop",
    tags: ["Open source", "Encrypted", "Self-hostable"], s: [3,4,5,4,4,4],
    body: ["Sharing a holiday album with a grandparent who has no account and no wish to make one is the kind of moment Ente is built for, and sharing an album with someone who has no account works. Ente backs up and shares your pictures across devices, except the photos are encrypted before they leave your phone so only you can see them. The apps are open source on every platform, you can run the server yourself, and it runs on Android, iOS, the web and the desktop.",
      "Ente Photos scores a 5 on self-direction, a 4 on lock-in, power, longevity and delivery and a 3 on footprint.",
      "It reads simply. Photos in the cloud carry a real physical footprint, and most people will pay for storage, so it lands just short of the top band."] },
  { slug: "cryptpad", name: "CryptPad", cat: "notes", size: "M", scope: "system", url: "https://cryptpad.org",
    one: "An encrypted office suite for writing, spreadsheets and slides together.", replaces: "Google Docs, Microsoft 365",
    price: "Free; paid storage on the main instance", source: "Open source (AGPL)", platforms: "Web",
    tags: ["Open source", "Encrypted", "Self-hostable"], s: [3,3,4,5,4,3],
    body: ["A pinboard in a locked room is a different thing from one in the hallway, because only the people with a key can read what is pinned to it, and CryptPad is the locked room for shared documents. CryptPad comes from XWiki, a Paris company that has made open-source software for nearly twenty years, and it has been funded largely by French and European research grants. Everything is encrypted in your browser, so even the people running the server cannot read your documents. It is AGPL licensed and runs on the web.",
      "CryptPad scores a 5 on power, a 4 on self-direction and longevity and a 3 on footprint, lock-in and delivery.",
      "It is rougher to use than Google Docs, and moving documents in and out of Microsoft formats is workable and not smooth. Paid storage is available on the main instance."] },
  { slug: "kagi", name: "Kagi", cat: "search", size: "L", scope: "tool", url: "https://kagi.com",
    one: "A paid search engine with no ads and no tracking.", replaces: "Google Search",
    price: "From $5 a month", source: "Closed source", platforms: "Web, browser extensions",
    tags: ["Subscription", "No ads"], s: [3,4,5,2,2,5],
    body: ["A newspaper you pay for tends to answer to its readers more than a free one stuffed with adverts, and Kagi applies the same bargain to search. Kagi is search you pay for, so there are no ads to sell and the results are built for the person searching. You can block sites you hate and boost the ones you trust. It runs on the web and in browser extensions, with plans from $5 a month.",
      "Kagi scores a 5 on self-direction and delivery, a 4 on lock-in, a 3 on footprint and a 2 on power and longevity.",
      "It is closed source, the price shuts some people out, and nothing stays with you if you stop paying. It is a good product and a fair example of convenience and conviviality pulling apart."] },
  { slug: "bitwarden", name: "Bitwarden", cat: "passwords", size: "L", scope: "system", url: "https://bitwarden.com",
    one: "A password manager with an open-source core and a generous free tier.", replaces: "Google Password Manager, Microsoft Authenticator",
    price: "Free; Premium $19.80 a year, Families $47.88 a year", source: "Open core", platforms: "Every major platform and browser",
    tags: ["Open source core", "Free tier", "Self-hostable"], s: [4,5,4,3,4,5],
    body: ["A spare key left with a neighbour you trust beats one hidden under the doormat, and a password manager is the same kind of arrangement, so the question to ask is who ends up holding the key. Bitwarden stores passwords well, works on every major platform and browser, and lets you export your whole vault or host it yourself, so leaving is easy. The core apps are GPL and the server is AGPL. It is free, with a Premium plan at $19.80 a year and a Families plan for up to six people at $47.88 a year, both billed annually.",
      "Bitwarden scores a 5 on lock-in and delivery, a 4 on footprint, self-direction and longevity and a 3 on power.",
      "Power is a 3 because the company has been steadily moving toward an open-core model. In October 2026 it announced that the versions in the app stores will be its commercially licensed builds, while the GPL code stays on GitHub. That follows a 2024 scare over a restrictive build licence, which the company fixed after pushback.",
      "We will re-score if anything else changes."] },
  { slug: "photomosh", name: "PhotoMosh", cat: "effects", size: "S", scope: "gadget", url: "https://photomosh.com",
    one: "Glitch your photos, videos and webcam in the browser.", replaces: "Photoshop filters, Instagram effects",
    price: "Free; paid Pro desktop version", source: "Closed source", platforms: "Web browser",
    tags: ["Free", "No account"], s: [3,5,5,3,3,5],
    body: ["Anyone who has watched a worn VHS tape knows the strange beauty of a picture coming apart, and PhotoMosh does that on purpose. It is the work of one developer, Felix Turner of Airtight Interactive. You load an image or turn on your webcam, press Mosh, and get something strange. It is a toy in the best sense, and it runs in a web browser.",
      "PhotoMosh scores a 5 on lock-in, self-direction and delivery and a 3 on footprint, power and longevity.",
      "Your images are never stored online and anything you make is yours to use anywhere. It loses points because the code is closed, it needs a fairly recent device, and the free version lives only as long as the website does. There is a paid Pro desktop version.",
      "You bring a page, a photo or a webcam, and then you press a button."] },
  { slug: "ferdium", name: "Ferdium", cat: "email", size: "M", scope: "tool", url: "https://ferdium.org",
    one: "Puts your email and messaging accounts in one desktop app.", replaces: "A dozen mail and chat tabs",
    price: "Free", source: "Open source (Apache)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "Self-hostable"], s: [2,4,4,5,4,4],
    body: ["A dozen browser tabs of mail and chat is a familiar way to spend a morning, and Ferdium puts them in one window. It gathers email and messaging accounts, from WhatsApp and Slack to Telegram, into one desktop app with workspaces. It is community-run free software, and you can host your own Ferdium server to keep your settings off anyone else's machine.",
      "Ferdium scores a 5 on power, a 4 on lock-in, self-direction, longevity and delivery and a 2 on footprint.",
      "It helps you live with the big messaging providers and does not take you away from them, and wrapping a dozen web apps in one Electron app is heavy on your computer, so Footprint is a 2."] },
  { slug: "arena", name: "Are.na", cat: "collect", size: "M", scope: "tool", url: "https://www.are.na",
    one: "A quiet place to collect things and connect ideas over time.", replaces: "Pinterest, Google Keep boards",
    price: "Free; paid membership", source: "Closed source, public API", platforms: "Web, iOS, Android",
    tags: ["No ads", "No algorithmic feed"], s: [4,3,5,4,3,4],
    body: ["Everybody has a folder called something like Stuff, and Are.na is a place to give that folder some manners. Designers, artists and researchers keep what they find and arrange it into channels, with no ads, no likes to chase and no feed tuned to keep you there. People have built their own tools on its public API.",
      "Are.na scores a 5 on self-direction, a 4 on footprint, power and delivery and a 3 on lock-in and longevity.",
      "The app is closed source and free with a paid membership."] },
  { slug: "zotero", name: "Zotero", cat: "collect", size: "M", scope: "tool", url: "https://www.zotero.org",
    one: "Collects, cites and organises your research sources, and keeps them yours.", replaces: "EndNote, Mendeley, Google Scholar libraries",
    price: "Free; paid file storage", source: "Open source (AGPL)", platforms: "Windows, Mac, Linux, iOS, Android",
    tags: ["Open source", "Free", "Works offline", "Non-profit"], s: [4,5,4,5,5,5],
    body: ["Suppose it is two in the morning, a bibliography is due, and the sources you meant to keep track of are sixty browser tabs and a folder called final_final. Zotero is the card catalogue you wish you had started in September, where each card carries the details of a source, your notes on it and a copy of the thing itself. It began at George Mason University and is now built by the Corporation for Digital Scholarship, a non-profit, and you save a web page, a paper or a book with one click, after which it keeps the details, your notes and a copy on your own computer. It runs on Windows, Mac, Linux, iOS and Android.",
      "Its money comes from research foundations, donations and optional storage subscriptions, so nobody earns more from you by keeping you inside it. It scores a 5 on lock-in, power, longevity and delivery and a 4 on footprint and self-direction. Your library exports to standard formats, and the one thing that asks for money is storage: the free allowance is small enough that heavy users will pay, and that payment is what keeps the project independent.",
      "Portability is part of its history. In 2008 a rival company sued over Zotero's ability to convert its style files, and the case was dismissed in 2009, a fact we take from news reports of the ruling.",
      "Day to day it is a library that grows as you read. You click, the source lands in your collection with your notes beside it, and the copy sits on your own machine whether or not you ever pay for storage."] },
  { slug: "kiwix", name: "Kiwix", cat: "search", size: "M", scope: "tool", url: "https://kiwix.org",
    one: "Wikipedia and other libraries of knowledge, saved to read with no internet.", replaces: "Google Search, always-online reference",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Free", "No account", "Works offline", "Non-profit"], s: [4,5,5,5,5,3],
    body: ["The Hitchhiker's Guide to the Galaxy is a pocket book that knows everything and carries friendly letters on its cover telling you not to panic, and Kiwix is a real-world cousin of it. It is a Swiss non-profit association, founded in 2006 and registered in Lausanne, that lets you download Wikipedia, Project Gutenberg and other collections in a single file and read them anywhere with no connection. It runs on Windows, Mac, Linux, Android and iOS.",
      "Its funding comes mostly from grants, led by the Wikimedia Foundation, along with donations and paid services for organisations, and it publishes audited accounts. There is nothing to sign up for and nothing watching what you look up, and Kiwix scores a 5 on lock-in, self-direction, power and longevity and a 4 on footprint.",
      "Delivery is a 3 because a download is a snapshot that goes stale, and the biggest collections need a lot of storage.",
      "For a classroom, a long flight or a village with a poor connection, a single file means the knowledge is already on the machine when the signal drops."] },
  { slug: "keepassxc", name: "KeePassXC", cat: "passwords", size: "M", scope: "system", url: "https://keepassxc.org",
    one: "A password manager that keeps one encrypted file on your own computer.", replaces: "Google Password Manager, Microsoft Authenticator",
    price: "Free", source: "Open source (GPL)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "No account", "Plain files"], s: [5,5,3,5,5,4],
    body: ["In Spaceballs the combination to the air shield of an entire planet turns out to be 1-2-3-4-5, which the film treats as the dumbest thing anyone has ever said aloud, and plenty of real passwords are not far behind. KeePassXC is a password manager that keeps better ones in a single KeePass database file on your own machine, with no company or account behind it. The file format is the long-standing KeePass one, so other apps can read it, and browser extensions let it fill in logins without sending anything to a server. It runs on Windows, Mac and Linux.",
      "A volunteer team maintains it, and a security review of an earlier version was published in 2022. KeePassXC scores a 5 on footprint, lock-in, power and longevity and a 4 on Delivery.",
      "Syncing is left to you, so getting the same file onto your phone means pairing it with something like Syncthing, and Self-direction is a 3 because of that. There is no official phone app, though several independent ones open the same file.",
      "Day to day you have one encrypted file in a folder you already know how to back up, and you open it with KeePassXC on the computer and an independent app on the phone."] },
  { slug: "joplin", name: "Joplin", cat: "notes", size: "M", scope: "tool", url: "https://joplinapp.org",
    one: "Open-source notes with sync through whichever service you choose.", replaces: "Evernote, OneNote, Google Keep",
    price: "Free; optional paid sync", source: "Open source (AGPL)", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Free", "Works offline", "Self-hostable"], s: [4,5,3,5,5,4],
    body: ["Most people have moved their notes from one app to another at least once, usually by copying and pasting and losing something on the way. Joplin was started by Laurent Cozic and keeps your notes as Markdown with attachments, and it runs on Windows, Mac, Linux, Android and iOS. You decide where they sync: Nextcloud, Dropbox, any WebDAV server or the paid Joplin Cloud at a few euros a month. End-to-end encryption is available, and you can read the whole source.",
      "Joplin scores a 5 on lock-in, power and longevity, a 4 on footprint and delivery and a 3 on self-direction.",
      "Nothing is hidden from you, and the cost is some setup work. Encryption is off until you turn it on, and the app is plainer and less polished than the commercial ones.",
      "It is a notes app you can still open in ten years, with your notes sitting in plain Markdown wherever you decided to keep them."] },
  { slug: "krita", name: "Krita", cat: "design", size: "M", scope: "tool", url: "https://krita.org",
    one: "A full painting and illustration studio that costs nothing.", replaces: "Adobe Photoshop and Procreate for drawing",
    price: "Free", source: "Open source (GPL)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "No account", "Works offline"], s: [4,5,4,5,5,4],
    body: ["Bob Ross spent years on television telling people they could paint, and he made it look like something you could do on a Saturday. Krita works on the same assumption for digital painting. It is a full painting and illustration studio that costs nothing, made by a community inside KDE, with the Krita Foundation looking after its funding and trademark.",
      "The program is free to download from its own site, and the paid copies on Steam and the Microsoft Store are the same software, offered to people who want to chip in. What you draw is yours, in open file formats, and nobody can lock the studio behind a subscription. Krita scores a 5 on lock-in, power and longevity and a 4 on footprint, self-direction and delivery, and it runs on Windows, Mac and Linux.",
      "It is built for painters and illustrators, with a deep set of brushes and tools to match, and that depth takes time to learn. It is not a photo-retouching tool, so photographers may still want something else.",
      "There is no sign-in prompt and no upsell, so a session is you, a blank canvas and a great many brushes."] },
  { slug: "excalidraw", name: "Excalidraw", cat: "whiteboards", size: "M", scope: "gadget", url: "https://excalidraw.com",
    one: "A browser whiteboard for sketching diagrams that look hand-drawn.", replaces: "Miro, Lucidchart, Microsoft Whiteboard",
    price: "Free; paid Excalidraw+", source: "Open source (MIT)", platforms: "Web",
    tags: ["Open source", "Free", "No account", "Self-hostable"], s: [5,4,5,4,4,5],
    body: ["Everyone has sat in a meeting where an idea got sketched on a whiteboard and the wobbly lines helped, because a wobbly line says this is a draft and you are allowed to argue with it. Excalidraw puts that wobble in a browser: diagrams that look hand-drawn, on a page you open and start drawing on, with nothing to sign up for, your work saved in the browser, and a live link you can share so others draw with you.",
      "Collaboration is end-to-end encrypted, so the server only relays scrambled data, and the code is MIT licensed with what you need to host your own copy in the repository. Excalidraw scores a 5 on footprint, self-direction and delivery and a 4 on lock-in, power and longevity. Files are open, and Lock-in is a 4.",
      "A paid version, Excalidraw+, funds the project and adds team features, so the free tool has a business beside it.",
      "In practice it is a blank page you reach for in the middle of a meeting: open it, draw, send the link, and keep the drawing in your browser or as a file in an open format."] },
  { slug: "affine", name: "AFFiNE", cat: "whiteboards", size: "M", scope: "system", url: "https://affine.pro",
    one: "A workspace where documents and an endless whiteboard live together.", replaces: "Miro, Notion",
    price: "Free to self-host (Community Edition)", source: "Open source (MIT)", platforms: "Web, self-hosted with Docker",
    tags: ["Open source", "Self-hostable", "Docs and whiteboard"], s: [3,3,3,4,4,4],
    body: ["Detective films love a wall of photographs joined by red string, a surface where pictures, notes and hunches all sit together and the connections are part of the thinking. AFFiNE builds that wall into a workspace. Its repository describes an open-source, all-in-one workspace and a better alternative to Notion and Miro, where documents and whiteboard are merged, and any block, from rich text and sticky notes to embedded web pages, databases and slides, can sit on an edgeless canvas.",
      "Community Edition is free to self-host under the MIT license, and the repository tells you to begin with Docker to run your own copy. AFFiNE scores a 4 on power, longevity and delivery and a 3 on footprint, lock-in and self-direction, and the project has about 72,000 stars on GitHub.",
      "The repository describes an Enterprise Edition that is not yet published and would add rebranding, single sign-on and audit tools, so some features are planned for a paid tier, and contributors sign a contributor license agreement before their changes are merged. Because it does documents and whiteboards both it is a bigger thing to run and learn than a drawing board.",
      "Once your own Docker deployment is running, your notes and your boards sit in the same place, and the source is open to anyone who wants to read it."] },
  { slug: "wbo", name: "WBO", cat: "whiteboards", size: "S", scope: "tool", url: "https://github.com/lovasoa/whitebophir",
    one: "A small self-hosted whiteboard where many people draw at once.", replaces: "Miro, Microsoft Whiteboard",
    price: "Free", source: "Open source (AGPL-3.0)", platforms: "Web, self-hosted with Docker or Node.js",
    tags: ["Open source", "Self-hostable", "Free"], s: [5,3,4,4,3,3],
    body: ["A village noticeboard works because anyone can walk up and pin something to it, and WBO, short for whitebophir, keeps that spirit. Its README describes an online collaborative whiteboard that lets many users draw at the same time on a large virtual board, updated in real time for everyone who is connected, with its state always saved.",
      "You run it yourself, either with the Docker image lovasoa/wbo or directly on Node.js 22 or later, and a public demo sits at wbo.ophir.dev. WBO is AGPL-3.0 licensed and scores a 5 on footprint, a 4 on self-direction and power, and a 3 on lock-in, longevity and delivery.",
      "One account owns the repository, and it has about 2,700 stars. Its README describes drawing on a large board, with board permissions based on JWT.",
      "You run a small Node server somewhere and hand the link to the people you want to draw with."] },
  { slug: "drawio", name: "draw.io", cat: "whiteboards", size: "M", scope: "tool", url: "https://www.drawio.com",
    one: "A diagram editor that runs in the browser, with open source code.", replaces: "Lucidchart, Visio, Miro for diagrams",
    price: "Free; paid production version for self-hosting", source: "Open source (Apache-2.0)", platforms: "Web, desktop app, self-hosted",
    tags: ["Open source", "Self-hostable", "Diagrams"], s: [4,4,4,3,4,4],
    body: ["Flowcharts are usually traced to the industrial engineers Frank and Lillian Gilbreth, who presented a flow process chart in 1921 so that the work of a factory could be drawn before anyone changed it. draw.io is the browser version of that habit, and its repository calls it a JavaScript, client-side editor for general diagramming, with a desktop app linked from get.diagrams.net.",
      "The source code is Apache-2.0, though the icon sets, stencil libraries and templates carry their own terms, including a restriction on use with Atlassian products without written permission. It is jointly owned and developed by draw.io Ltd, formerly JGraph, and draw.io AG, and it scores a 4 on footprint, lock-in, self-direction, longevity and delivery and a 3 on power.",
      "The repository says this version does not support real-time collaborative editing, so it suits a diagram you draw yourself better than a board a team fills in together. You can self-host it from the repository with Docker or the .war files, though it calls that a test version and points to a paid production version for production deployments.",
      "In daily use it is a diagram editor that lives in a browser tab, with the code open for you to host if you want to."] },
  { slug: "tldraw", name: "tldraw", cat: "whiteboards", size: "M", scope: "tool", url: "https://tldraw.dev",
    one: "A canvas toolkit for developers, with a hosted whiteboard app built on it.", replaces: "Miro, FigJam",
    price: "Free in development; production use needs a license key", source: "Source available (tldraw license)", platforms: "Web, React library",
    tags: ["Source available", "SDK"], s: [4,3,3,2,3,4],
    body: ["A hardware shop sells you bricks and a saw and leaves the shed to you, and the tldraw repository describes itself in much the same way: an SDK, a React library for building infinite canvas apps, with custom shapes, tools and interface components, and starter kits built on top of it.",
      "It is made by tldraw Inc. and has about 51,000 stars on GitHub, and the multiplayer starter kit uses the same stack behind tldraw.com, so a hosted app exists that you can open in a browser. tldraw scores a 4 on footprint and delivery, a 3 on lock-in, self-direction and longevity, and a 2 on power.",
      "The license is the catch. The repository says the SDK is provided under the tldraw license, free to use in development, with a license key needed for production use, and a license that asks for a key in production is not one of the open source licenses we count elsewhere on this site. The repository also says it is not accepting contributions at this time.",
      "To sketch, you open tldraw.com and start drawing, and to build with it you add the package to a project and get a license key before it ships."] },
  { slug: "goatcounter", name: "GoatCounter", cat: "analytics", size: "S", scope: "tool", url: "https://www.goatcounter.com",
    one: "Web analytics that counts pages and visits without tracking people, hosted for free or run yourself.", replaces: "Google Analytics",
    price: "Free hosted service; free to self-host", source: "Open source (EUPL-1.2)", platforms: "Web, self-hosted binary or Docker",
    tags: ["Open source", "Self-hostable", "No cookies", "Used by this site"], s: [5,4,4,4,4,4],
    body: ["The visitor counter at the bottom of a page was a fixture of the 1990s web, and it turns out to be a fair model for what most site owners want to know. GoatCounter takes that idea seriously, and this site uses it for its own counts and for the number in its footer, so weigh this review with that in mind. Its README calls it an open source web analytics platform, available as a free hosted service or as a self-hosted app, and says the script adds about 3.5 KB to a page.",
      "GoatCounter scores a 5 on footprint and a 4 on lock-in, self-direction, power, longevity and delivery. Self-hosting is a statically compiled binary that contains everything you need, with a SQLite file or a PostgreSQL connection as the only dependency, and the README says it can be self-hosted without restrictions. It says it does not track users with unique identifiers and recognises repeat visits without cookies by using a non-identifiable hash. That is the project's own claim.",
      "On our own account the settings let us switch off individual page views, browser, system, region, language and screen size, and we turned those off, so the privacy page can say plainly what is left. The repository belongs to a personal account. The README asks readers to contribute financially, and the code is licensed EUPL-1.2.",
      "You paste one line into your pages, and after that there is a short table to look at now and then, showing which pages were read and where people came from. We use it on this site, so read this review with that in mind."] },
  { slug: "plausible", name: "Plausible", cat: "analytics", size: "M", scope: "tool", url: "https://plausible.io",
    one: "Small, cookie-free web analytics from an independent company, in the cloud or on your own server.", replaces: "Google Analytics",
    price: "Paid cloud service; free to self-host", source: "Open source (AGPL-3.0)", platforms: "Web, self-hosted Community Edition",
    tags: ["Open source", "Self-hostable", "No cookies"], s: [4,4,4,4,4,4],
    body: ["A tide table gives you a few numbers that tell you whether to go out, and Plausible aims to be that for a website. Its repository describes open source, privacy-first web analytics and a cookie-free alternative to Google Analytics, and the project says it uses no cookies or persistent identifiers and stores no personal data or IP addresses, with its stats aggregated and anonymous.",
      "Plausible scores a 4 on every question. The company, Plausible Insights OÜ, calls itself independent and funded only by its subscribers, and runs its cloud service on EU-owned infrastructure in Germany. The Community Edition is free under the AGPL v3 with an MIT licensed tracker, you run the server, the backups and the security yourself, and the repository has about 28,700 stars.",
      "The self-hosted edition is released twice a year and leaves out funnels, ecommerce revenue goals, single sign-on and the sites API, and help comes from the community only. When it launched in February 2024 the company said it had considered the Business Source License and the Server Side Public License and turned both down because the Open Source Initiative does not recognise them, and that outside contributors would sign a contributor license agreement.",
      "Hosting it yourself gives you a server to update twice a year, while funnels and revenue goals stay with the paid cloud."] },
  { slug: "umami", name: "Umami", cat: "analytics", size: "M", scope: "tool", url: "https://umami.is",
    one: "Open source web analytics for traffic, campaigns and conversions, with no cookies, in the cloud or on your own server.", replaces: "Google Analytics",
    price: "Free to self-host; cloud service", source: "Open source (MIT)", platforms: "Web, self-hosted with Node.js and PostgreSQL",
    tags: ["Open source", "Self-hostable", "No cookies"], s: [3,4,4,4,4,4],
    body: ["Baking by weight needs a scale and not a kitchen full of gadgets, and Umami is a scale for a website: traffic, campaigns, behaviour, conversions and revenue in one place, with no cookies and no surveillance according to its own description, self-hosted or in the cloud.",
      "It is MIT licensed, comes from the umami-software organization and has about 39,700 stars on GitHub. Umami scores a 4 on lock-in, self-direction, power, longevity and delivery and a 3 on footprint. Self-hosting needs Node.js 18.18 or later and PostgreSQL 12.14 or later, installed from source with pnpm or with Docker, and a cloud version runs at cloud.umami.is.",
      "The build creates a default login of admin with the password umami, so change it the moment you install. The page does not explain how visitors are counted, so the no-cookies line is the project's claim, and it gives neither the script size nor the cloud prices. Beyond page counts it lists cohort and user journey analysis, optional two-factor sign-in, and an optional endpoint for connecting outside tools that is switched off by default.",
      "You look after a Node app and a Postgres database, and the dashboard goes well past page counts when you want it to."] },
  { slug: "matomo", name: "Matomo", cat: "analytics", size: "M", scope: "system", url: "https://matomo.org",
    one: "A full web analytics platform you can run on your own server or buy as a hosted service.", replaces: "Google Analytics",
    price: "Free On-Premise; paid Cloud, support and plugins", source: "Open source (GPL-3.0 or later)", platforms: "Web, self-hosted On-Premise or Cloud",
    tags: ["Open source", "Self-hostable"], s: [3,4,3,3,4,4],
    body: ["Suppose you ran a library and wanted to know which shelves get used without keeping a list of who borrowed what. Matomo is a full web analytics platform for that job, and its licences page says the core platform is released under the GNU General Public License v3 or later, with the tracker file matomo.js under the New BSD licence.",
      "Matomo scores a 4 on lock-in, longevity and delivery and a 3 on footprint, self-direction and power. On-Premise is free software you run yourself, and the project also offers Cloud, Support Plans and a Marketplace. Plugins have to be compatible with GPL v3, and the licences page says the project will not accept plugins under the Affero GPL v3.",
      "Taking it on means installing a platform on your own server and checking the Marketplace before you assume everything in it is free."] },
  { slug: "fathom", name: "Fathom Analytics", cat: "analytics", size: "M", scope: "tool", url: "https://usefathom.com",
    one: "Paid, cookie-free website analytics from an independent Canadian company.", replaces: "Google Analytics",
    price: "From $15 a month; 7-day free trial", source: "Hosted service; the older Fathom Lite is open source (MIT)", platforms: "Web",
    tags: ["Hosted", "No cookies"], s: [4,3,4,3,2,4],
    body: ["Fathom is the plain-spoken member of this group: you pay, from $15 a month, and it counts your visitors without cookies. Its home page says Fathom does not use cookies, so its analytics do not need a consent banner, and it describes itself as a Canadian company that is 100% independently owned, with zero VC pressure.",
      "Fathom scores a 4 on footprint, self-direction and delivery, a 3 on lock-in and power and a 2 on longevity. EU traffic is routed through European-owned infrastructure automatically, according to the page, and there is a seven-day free trial.",
      "It is a paid hosted service, so the numbers stop when your subscription or the company does.",
      "In practice it is a monthly invoice and a script tag, with the hard parts of running analytics left to someone else."] },
  { slug: "simple-analytics", name: "Simple Analytics", cat: "analytics", size: "M", scope: "tool", url: "https://www.simpleanalytics.com",
    one: "Privacy-friendly website analytics with a free plan for hobby sites and paid plans from €20 a month.", replaces: "Google Analytics",
    price: "Free for hobby sites; paid from €20 a month", source: "Hosted service", platforms: "Web",
    tags: ["Hosted", "EU hosted"], s: [4,3,4,3,2,4],
    body: ["A turnstile at a museum counts the visitors without learning who any of them are, and that is the idea behind Simple Analytics. Simple Analytics puts the promise in its name: privacy friendly numbers about your site, with a free plan for hobby sites and paid plans from €20 a month at 100,000 page views, €30 at 250,000 and €40 at 500,000. Each extra user on a paid plan costs €20 a month, and the self-serve trial runs 14 days with no credit card.",
      "It scores a 4 on footprint, self-direction and delivery, a 3 on lock-in and power and a 2 on longevity. The company says the data it collects belongs to you, that it collects only non-personal data and does not sell or share it, and that website data is stored in the EU with primary infrastructure in the Netherlands, leaving the EU only if you opt into a feature such as the AI assistant. All of that is the company's own statement.",
      "The free plan is limited to one user, five websites and one month of history, with data older than 30 days deleted automatically, and it requires a badge on your site.",
      "You add a script tag and get a dashboard, and the bill grows with your traffic, with each extra user adding €20 a month."] },
  { slug: "posthog", name: "PostHog", cat: "analytics", size: "M", scope: "system", url: "https://posthog.com",
    one: "A product analytics toolbox you can self-host in its open source form, with a hosted cloud for most companies.", replaces: "Google Analytics, Mixpanel",
    price: "Free to self-host; hosted cloud", source: "Open source (MIT)", platforms: "Web, self-hosted with limits",
    tags: ["Open source", "Self-hostable"], s: [2,4,3,3,3,3],
    body: ["PostHog is a toolbox where the others here are a single wrench. The tagline we saw in search results describes open source web and product analytics with session recording, feature flags and A/B testing that you can self-host, and its own docs say the open-source self-hosted version is MIT licensed and provided without guarantee. We read the self-hosting disclaimer and not the product pages, so its wider tools are not scored here.",
      "PostHog scores a 4 on lock-in, a 3 on self-direction, power, longevity and delivery and a 2 on footprint. The disclaimer says the open-source version is for hobbyists or unusual setups and that PostHog recommends PostHog Cloud for most companies, that support is limited with none on offer commercially, and that PostHog will not debug hosting issues or help you recover from data loss.",
      "It also says everything runs on one machine, so it is unlikely to handle more than a few hundred thousand events without significant scaling work.",
      "Self-hosting it suits a small site and a patient owner, with PostHog Cloud as the route its own docs recommend for most companies."] },
  { slug: "listmonk", name: "listmonk", cat: "email-marketing", size: "S", scope: "tool", url: "https://listmonk.app",
    one: "A newsletter and mailing list manager that runs as one program next to a PostgreSQL database.", replaces: "Mailchimp",
    price: "Free to self-host", source: "Open source (AGPL-3.0)", platforms: "Web, self-hosted binary or Docker",
    tags: ["Open source", "Self-hostable"], s: [4,4,5,4,4,3],
    body: ["A club secretary with a box of index cards and an envelope printer can run a mailing list without renting anyone's platform, and listmonk is that arrangement moved onto a server of your own. Its repository calls it a high performance, self-hosted newsletter and mailing list manager with a modern dashboard, written in Go with a Vue front end, and it needs a PostgreSQL database and nothing else we could find listed.",
      "listmonk scores a 5 on self-direction, a 4 on footprint, lock-in, power and longevity, and a 3 on delivery. It is AGPL-3.0, the repository has about 24,100 stars and more than 2,200 commits, and the site's copyright line runs from 2018 to 2026 under the name of its author, Kailash Nadh. The page lists single and double opt-in lists, segments written as SQL expressions, templates in Go with a drag-and-drop builder, a visual editor, Markdown or raw HTML, role-based permissions and single sign-on through OIDC.",
      "Sending is yours to arrange. The site describes multi-SMTP queues with rate limits, so you pick a sending service, and the reputation of your sending domain becomes your job. The project says a production instance sent a campaign of more than seven million emails on a fraction of one CPU core with 57 MB of peak memory. The latest version on the page was a beta of v7.",
      "There is a small server to run, a database to back up and a sending service to choose, and once it is going the dashboard feels like a hosted product."] },
  { slug: "ghost", name: "Ghost", cat: "email-marketing", size: "M", scope: "system", url: "https://ghost.org",
    one: "An open source publishing platform with newsletters and memberships built in.", replaces: "Mailchimp, Substack",
    price: "Ghost(Pro) from $15 a month billed yearly; self-hosting from $10 a month plus email delivery", source: "Open source (MIT)", platforms: "Web, self-hosted or Ghost(Pro)",
    tags: ["Open source", "Self-hostable", "Newsletter and site"], s: [3,4,4,4,5,4],
    body: ["Most newsletter tools treat the website as an afterthought, and Ghost starts from the other end: a publishing site where an email is one way a post reaches people. Its repository describes independent technology for publishing, memberships, subscriptions and newsletters, under the MIT licence, with copyright held by the Ghost Foundation from 2013 to 2026.",
      "Ghost scores a 5 on longevity, a 4 on lock-in, self-direction, power and delivery, and a 3 on footprint. The repository has about 55,100 stars, and the page says all of the revenue from the managed service, Ghost(Pro), goes to the Ghost Foundation to pay for maintenance and development, and the page lists sponsors by name.",
      "The managed service starts at $15 a month billed yearly, or $18 billed monthly, and includes email delivery. The Publisher plan that adds paid subscriptions costs $35 a month at 1,000 members and $105 at 10,000 on monthly billing, and Business is $239 for up to 10,000 members. The docs list self-hosting from $10 a month with email delivery as a separate cost starting at $15 a month. The supported setup is Ubuntu, Node.js 22 or 24, MySQL 8, NGINX, systemd and at least 1 GB of memory, a longer list to look after than a single binary.",
      "What you end up with is a site first and a newsletter second, run by you on a server or by the Foundation for a monthly fee."] },
  { slug: "buttondown", name: "Buttondown", cat: "email-marketing", size: "S", scope: "tool", url: "https://buttondown.com",
    one: "A newsletter service from a small team that is profitable and self-funded.", replaces: "Mailchimp, Substack",
    price: "Free to 100 subscribers; paid by active subscribers", source: "Closed source", platforms: "Web",
    tags: ["Hosted", "Independent"], s: [4,4,3,4,4,4],
    body: ["A small letterpress shop that sets only what the customer asked for has less to go wrong than a print works with forty machines, and Buttondown keeps to the first kind of shop. Buttondown is the newsletter tool for people who would rather write than configure, and its pricing page says you pay for active subscribers, not for everyone who ever signed up. The company says it was founded in 2017 and describes a small, fully remote team that is profitable and self-funded.",
      "Buttondown scores a 4 on footprint, lock-in, power, longevity and delivery and a 3 on self-direction. The free tier covers the first 100 subscribers, with a custom sending domain and hosted archives, and the docs describe a CSV export of subscribers with fields such as email, tags, subscription date and metadata, so leaving is a file you can open.",
      "The ceiling is the price list: tagging and segmentation sit in a $9 a month add-on, and automations, multiple newsletters and archives on your own domain in a $29 add-on, with whitelabeling and teams at $50 to $79 depending on the slider. Its subscriber slider showed $29 a month at 1,000 subscribers and $79 at 10,000, and the listed prices assume no more than one email a day to your whole list.",
      "In practice it is a hosted writing tool that grows by add-ons, with an export you can use if you go."] },
  { slug: "keila", name: "Keila", cat: "email-marketing", size: "S", scope: "tool", url: "https://www.keila.io",
    one: "An open source newsletter tool you can run yourself or use hosted, made in Germany.", replaces: "Mailchimp",
    price: "Free to self-host; hosted prices not read", source: "Open source (AGPL-3.0)", platforms: "Web, self-hosted Docker image",
    tags: ["Open source", "Self-hostable", "EU hosted"], s: [4,4,4,4,3,3],
    body: ["A small press with a hand-fed printer can keep its mailing list in its own hands, and Keila applies the same idea to email. The project says it is AGPL v3 and 100% open source with no proprietary components, and the site says it is made in Germany and hosted in the EU, without naming a company.",
      "Keila scores a 4 on footprint, lock-in, self-direction and power and a 3 on longevity and delivery. You can write issues with a visual editor, Markdown or plain text, segment contacts, turn tracking off with one click and use a documented API, and there is a public roadmap. Self-hosting uses the pentacent/keila Docker image, and the site cites volunteer contributions to the project.",
      "The release we read, v0.40.1 dated 31 October, fixed several stored cross-site scripting bugs in forms and campaigns and says updating is recommended for any instance that lets untrusted users in. Its version numbers are below 1.0.",
      "Hosting it leaves you with a Docker image to keep current and a sending route to choose."] },
  { slug: "mautic", name: "Mautic", cat: "email-marketing", size: "M", scope: "system", url: "https://www.mautic.org",
    one: "Open source marketing automation with email, segments and campaigns, governed by its community.", replaces: "Mailchimp, HubSpot",
    price: "Free to self-host; hosted from €247.50 a month", source: "Open source (GPL-3.0)", platforms: "Web, self-hosted PHP",
    tags: ["Open source", "Self-hostable", "Automation"], s: [3,4,4,4,4,3],
    body: ["Where listmonk is a mailing list, Mautic is a whole marketing office, and its repository calls it the world's largest open source marketing automation project. It is written in PHP, the recommended production install uses Composer and a web installer, and the page says it is free to self-host with a hosted trial available through a form.",
      "Mautic scores a 4 on lock-in, self-direction, power and longevity and a 3 on footprint and delivery. The repository has about 10,900 stars and more than 41,000 commits, and the page lists unlimited segmentation and automation, several channels without extra cost and custom integrations. Its history is the interesting part: Acquia once owned the brand, and in December 2023 the project adopted a governance model with an elected community council, with Acquia agreeing to donate the trademark and domains to the community, held for it by the Open Source Collective.",
      "Acquia still uses Mautic in a product of its own, gave fixed-term seed funding and remains a community partner, according to the project's own post from 2023. The same post said the licence would not change. Mautic is released under the GPL v3.",
      "You take on a PHP application and a database to tend, along with a lot more settings than a newsletter needs."] },
  { slug: "kit", name: "Kit", cat: "email-marketing", size: "M", scope: "tool", url: "https://kit.com",
    one: "Email marketing for creators, formerly ConvertKit, with a free plan up to 10,000 subscribers.", replaces: "Mailchimp",
    price: "Free to 10,000 subscribers; Creator from $39 a month", source: "Closed source", platforms: "Web",
    tags: ["Hosted", "Creators"], s: [3,3,3,3,4,4],
    body: ["A market stall that sells to the same neighbours every Saturday comes to know its regulars by name, which is the relationship Kit tries to build between a creator and an audience. Kit started as ConvertKit and has aimed at writers, podcasters and course makers all along, and its pricing page cites more than 550,000 creator businesses. The free plan covers up to 10,000 subscribers with unlimited landing pages, forms and broadcasts, tagging and segmentation, and the ability to sell digital products, a more generous floor than Mailchimp's free plan of 250 contacts.",
      "Kit scores a 4 on longevity and delivery and a 3 on footprint, lock-in, self-direction and power. The free plan keeps Kit branding on and offers email support only. The free plan covers up to 10,000 subscribers. The Creator plan adds automations, email sequences, SMS, removal of the branding and round-the-clock support, and with monthly billing its slider showed $39 a month at 1,000 subscribers and $139 at 10,000, against $33 and $116 billed yearly. Pro was $79 and $189 on monthly billing.",
      "Kit says it migrates subscriber lists and automations for free on paid plans, and the page marks that as unavailable on the free one.",
      "The dashboard is hosted for you, stays free for a long time and then charges by the size of your list."] },
  { slug: "liberapay", name: "Liberapay", cat: "donations", size: "S", scope: "tool", url: "https://liberapay.com",
    one: "A recurring donations platform run by a French non-profit, funded on itself.", replaces: "Patreon",
    price: "Free; payment processor fees apply", source: "Open source (CC0)", platforms: "Web",
    tags: ["Non-profit", "Open source", "Recurring gifts"], s: [4,4,4,5,4,3],
    body: ["A village fête collects small coins in a hat and nobody asks what the hat is worth, and Liberapay is that hat with a bank behind it. Its FAQ says a non-profit based in France runs it, that it follows EU financial rules and that it is funded on Liberapay itself, and its source code is public under the CC0 public domain dedication.",
      "Liberapay scores a 5 on power, a 4 on footprint, lock-in, self-direction and longevity and a 3 on delivery. Supporters pay by most Visa and Mastercard cards, bank wire or SEPA direct debit, in euros or dollars. Cards cost about 3% on average through Stripe and about 5.1% through PayPal, according to the page, and withdrawing euros is free.",
      "It is built for recurring gifts and does only that. The FAQ rules out one-time donations, payments tied to a contract or a promise of something in return, and cryptocurrencies, so there are no tiers with perks. The minimum card charge is €15, the largest gift to one person is €100 a week and identity documents are required above €2,500 given or €1,000 received in a year. The README says plainly that the webapp is not self-hostable.",
      "You set up a profile page, share the link, and gifts arrive weekly without anything to sell."] },
  { slug: "open-collective", name: "Open Collective", cat: "donations", size: "M", scope: "system", url: "https://opencollective.com",
    one: "A way for groups to collect and spend money in the open, through a fiscal host that holds the funds.", replaces: "Patreon",
    price: "Free for collectives; hosts may charge a fee", source: "Open source (MIT, API)", platforms: "Web",
    tags: ["Non-profit platform", "Open source", "Fiscal hosts"], s: [3,3,3,4,3,3],
    body: ["A neighbourhood garden can run on a shared account that everyone can see, and Open Collective is that account for projects that have no bank account of their own. The docs describe fiscal hosts, organisations with a legal entity and a bank account that give collectives an umbrella, and expenses that need two approvals: the collective checks the project need, and the host checks the paperwork before payout.",
      "Open Collective scores a 4 on power and a 3 on the other five questions. The docs say it is free for collectives and for hosts that charge no fee, and when a host does charge, 15% of that fee goes to the platform, so a 10% host fee on $1,000 costs $100 with $15 going to the platform. The API is MIT licensed on GitHub with about 470 stars, and the page says deployment to production is limited to core team members.",
      "The recent history is the untidy part. In October 2024 the platform moved to the Open Finance Consortium, a new community-governed non-profit set up by a group of fiscal hosts, while the Open Collective brand and most of the cash stayed with Open Collective Inc., and the announcement notes that Open Collective Foundation, one of the largest hosts, shut down earlier that year.",
      "A creator has to find a fiscal host first, so it suits a project with several people more than a single person with a tip jar."] },
  { slug: "ko-fi", name: "Ko-fi", cat: "donations", size: "S", scope: "tool", url: "https://ko-fi.com",
    one: "A tip jar and membership page with no fee on one-off tips.", replaces: "Patreon",
    price: "Free; 5% on memberships and sales; Gold $12 a month", source: "Closed source", platforms: "Web",
    tags: ["Hosted", "No fee on tips"], s: [4,4,4,3,3,4],
    body: ["A coffee at the counter is about the smallest unit of thanks there is, and Ko-fi is named after it. Ko-fi keeps the tip jar simple: a page where people can send you the price of a coffee, with no fee from Ko-fi on one-off tips or on goals. Its help page lists 5% on monthly tips, memberships, commissions and shop sales on the free plan, and notes that PayPal and Stripe charge their own fees, usually around 3% plus $0.30.",
      "Ko-fi scores a 4 on footprint, lock-in, self-direction and delivery and a 3 on power and longevity. Its pricing page shows a $0 Standard plan with a 5% service fee and Gold at $12 a month with none, and says earnings go directly into your own PayPal or Stripe account, with no buyer fees, payout fees or marketing fees on top of the service fee and the processor's own charges. Gold also adds supporter-only posts, scheduled posts and a custom page colour. A creator can choose a mode that applies the 5% to everything, and the help page warns that memberships taken before switching to Gold keep paying it.",
      "It is closed source, and the money reaching your own account is what keeps Lock-in at a 4.",
      "The page takes minutes to set up, and the fee depends on which features you switch on."] },
  { slug: "github-sponsors", name: "GitHub Sponsors", cat: "donations", size: "M", scope: "tool", url: "https://github.com/sponsors",
    one: "Sponsorships for open source developers, with no fee on personal accounts.", replaces: "Patreon",
    price: "0% for personal accounts; up to 6% for organisations", source: "Closed source", platforms: "Web",
    tags: ["Hosted", "No fee for developers"], s: [4,3,3,2,4,4],
    body: ["A plaque on a park bench says who paid for it without the bench asking anyone for paperwork, and GitHub Sponsors is the plaque for open source. GitHub Sponsors puts a Sponsor button on the place where open source work already lives, so thanking a developer takes a click and no new account for most readers. The docs say it charges no fees on personal accounts, so developers keep the full amount, and that organisation accounts pay up to 6%, made up of 3% for credit card processing and 3% for GitHub's own service.",
      "GitHub Sponsors scores a 4 on footprint, longevity and delivery, a 3 on lock-in and self-direction and a 2 on power. Organisations can avoid the 3% card fee by paying through invoiced billing, GitHub accepts cards and Patreon as payment methods, and the page says PayPal has not been supported since February 2023.",
      "It suits people whose work is on GitHub and little else, and the docs say the sponsored person must tell sponsors whether a gift is tax deductible.",
      "In practice it is a button on a profile and a monthly payout, inside a service owned by a much larger company."] },
  { slug: "buy-me-a-coffee", name: "Buy Me a Coffee", cat: "donations", size: "S", scope: "tool", url: "https://buymeacoffee.com",
    one: "Tips, memberships and a shop for creators, with a 5% platform fee and Stripe underneath.", replaces: "Patreon",
    price: "5% platform fee plus Stripe fees", source: "Closed source", platforms: "Web",
    tags: ["Hosted", "Stripe payments"], s: [3,4,3,2,3,4],
    body: ["Shrinking a thank-you to the price of a coffee is a neat trick, because the amount is small enough that nobody has to think twice. Buy Me a Coffee lets a supporter send the price of a coffee, a default of $5, without creating an account, and offers memberships, a shop and posts on top. Its help pages say it is free to start with no monthly fee and a 5% platform cut, backed by Y Combinator and Stripe and used by more than a million creators.",
      "It scores a 4 on lock-in and delivery, a 3 on footprint, self-direction and longevity and a 2 on power. Stripe handles card payments at typically 2.9% plus 30¢, with 0.5% on payouts, 1% extra for supporters outside the US and 0.5% extra on subscriptions, and creators can choose to pass the card fee on to supporters. Payouts go weekly to a Stripe account once the balance passes $10 and the account has been reviewed.",
      "The page says you own your supporter list, that the platform does not email your supporters for you, that you can export their contact details at any time and that it does not sell data or show ads on creator pages. Those are the company's own statements.",
      "Your account is with a company that sits on top of Stripe, and you can export your supporters when you want to leave."] },
  { slug: "steady", name: "Steady", cat: "donations", size: "M", scope: "tool", url: "https://steady.page",
    one: "A Berlin membership platform for independent media, with a 10% commission and VAT handled for you.", replaces: "Patreon",
    price: "10% commission plus payment fees", source: "Closed source", platforms: "Web",
    tags: ["Hosted", "Berlin", "VAT handled"], s: [3,3,3,3,3,4],
    body: ["Independent presses in Germany have long lived on readers who pay because they want the paper to exist, and Steady is the plumbing for that. Steady was built for the German-speaking independent press, and it shows in the details: the help pages say it remits VAT to the tax office at the rate for where your members live, and that prices in Germany must include VAT. The company describes itself as a Berlin-based membership platform founded in 2016.",
      "Steady scores a 4 on delivery and a 3 on the other five questions. The commission is 10% of your revenue whatever features you use, and payment fees of 1% to 3% depending on method and currency, from services such as PayPal, Braintree and GoCardless, are passed on to you. Sign-up is free.",
      "The page says you keep full ownership of your contacts, and that is the company's claim.",
      "For a flat tenth of what comes in, you get a hosted membership page and the tax paperwork is taken off your hands."] },
  { slug: "cryptomator", name: "Cryptomator", cat: "files", size: "M", scope: "tool", url: "https://cryptomator.org",
    one: "Encrypts the files you keep in any cloud folder before they leave your device.", replaces: "Trusting Google Drive, Dropbox or OneDrive with readable files",
    price: "Free on desktop; about 30 euros per phone platform to edit", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Encrypted", "Free"], s: [5,5,4,4,5,4],
    body: ["Suppose you rent a storage unit from a company that keeps it safe but can look inside any box you leave there. You could move out, or you could keep the unit and put your belongings in a locked chest of your own before they go in. Cryptomator is the locked chest for cloud storage: it encrypts the files you keep in any cloud folder before they leave your device, inside a vault of your own, and it works with any sync service because it only sees a folder. The company behind it, Skymatic in Germany, has made the code open for anyone to inspect, and it runs on Windows, Mac, Linux, Android and iOS.",
      "So you keep the storage you already pay for or already like, and the people who run it hold only scrambled files. Cryptomator scores a 5 on footprint, lock-in and longevity and a 4 on self-direction, power and delivery. The desktop apps are free with every feature, so trying it on a computer costs nothing.",
      "Phones are where money comes in. The free mobile versions only read, and editing costs a one-time payment of about 30 euros per platform, which is how development is paid for. That choice keeps Cryptomator from the top Power score, though it is hard to call unfair for a program that does this much for nothing on the desktop.",
      "In daily use you unlock the vault, work with your files as usual, and the cloud folder receives only the encrypted version."] },
  { slug: "freshrss", name: "FreshRSS", cat: "news", size: "M", scope: "system", url: "https://freshrss.org",
    one: "A self-hosted RSS reader that runs on a Raspberry Pi.", replaces: "Feedly, Google News",
    price: "Free", source: "Open source (AGPL)", platforms: "Web; mobile through its API",
    tags: ["Open source", "Free", "Self-hostable", "Light"], s: [5,5,3,5,5,4],
    body: ["When Google announced in March 2013 that it would shut Reader down on 1 July, a lot of people who read the web through feeds suddenly had to find somewhere new for their subscriptions, and plenty of them said so loudly. FreshRSS is a feed reader you run yourself, on a home server, a cheap host or a service like PikaPods, and when the machine is yours the decision to switch it off is too. It is light enough for a Raspberry Pi, supports several users, exports your subscriptions as standard OPML and has an API that mobile reader apps can use, and the community that runs it puts out a release every couple of months.",
      "What you get is the old open web working the way it was meant to, with no tracking and no ranking, and FreshRSS scores a 5 on footprint, lock-in, power and longevity and a 4 on Delivery.",
      "The catch is that somebody has to host it. That puts it out of reach for people who do not want to run a server, and the lowest score, a 3 for self-direction, sits beside that catch.",
      "Once someone has set it up, the day-to-day is a list of unread items from the sites you chose, readable in a browser or on a phone through whichever reader app you like. A friend who runs a server, or a hosted plan, gets you there without doing the hosting yourself."] },
  { slug: "calibre", name: "Calibre", cat: "books", size: "S", scope: "tool", url: "https://calibre-ebook.com",
    one: "Manages, converts and reads your ebook library on your own computer.", replaces: "Kindle's walled library, Apple Books",
    price: "Free", source: "Open source (GPL)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "No account", "Works offline"], s: [4,5,3,4,5,5],
    body: ["Kovid Goyal started Calibre in 2006 because he wanted his e-reader to work on Linux, and it has grown into the standard way to keep your own books in order. It converts between formats, edits them, sends them to your reader and fetches news from the web, and your library is a folder of files you can open without it. It runs on Windows, Mac and Linux.",
      "A library that is a folder of files stays yours wherever you take it. Calibre scores a 5 on lock-in, longevity and delivery, a 4 on footprint and power and a 3 on self-direction.",
      "The interface is dense, so beginners may feel buried, and a project this big leans heavily on one lead developer. Since 2025 it can also connect to AI models, including ones you run yourself, so check its settings before you use that.",
      "Your shelf is a folder of books, and Calibre converts them to whichever format your reader wants and sends them across when you ask."] },
  { slug: "standard-ebooks", name: "Standard Ebooks", cat: "books", size: "S", scope: "tool", url: "https://standardebooks.org",
    one: "Free, carefully made editions of public-domain books, with no account and no catch.", replaces: "Free and cheap Kindle classics",
    price: "Free", source: "Public domain (CC0)", platforms: "Any browser or e-reader",
    tags: ["Free", "No account", "Public domain"], s: [4,5,4,5,5,4],
    body: ["Suppose you download a free copy of a classic novel and it arrives with formatting like a ransom note and a cover that looks like a clip-art accident. Standard Ebooks is a volunteer project that takes public-domain books and gives them the care a good publisher would, with proper typography, clean formatting and covers.",
      "Everything it produces is dedicated to the public domain, so you can copy, share and keep the files without asking anyone, and it is paid for by reader donations, with a few sponsors listed on its site. It scores a 5 on lock-in, power and longevity and a 4 on footprint, self-direction and delivery.",
      "The limit is the shelf: you will find the classics and nothing recent. Check which file type your reader needs before you download.",
      "What you end up with is a file in a standard format that is yours the way a paperback is, to lend, copy or keep."] },
  { slug: "gutenberg", name: "Project Gutenberg", cat: "books", size: "M", scope: "tool", url: "https://www.gutenberg.org",
    one: "More than 75,000 free ebooks from a volunteer library that started in 1971.", replaces: "Kindle's free book section",
    price: "Free", source: "Nonprofit foundation, volunteer-run", platforms: "Any browser or e-reader",
    tags: ["Free", "No account", "No ads", "Nonprofit"], s: [4,5,3,5,5,4],
    body: ["The story goes that on 4 July 1971 a student named Michael Hart typed the United States Declaration of Independence into a computer at the University of Illinois, and called it the first ebook. Project Gutenberg grew from that. It now says it has more than 75,000 free ebooks and promises that they are free and always will be, with no fees, no registration and no ads, and thousands of volunteers have digitised and proofread the books since. A foundation runs it and takes donations.",
      "Project Gutenberg scores a 5 on lock-in, power and longevity, a 4 on footprint and delivery and a 3 on self-direction. It is the oldest and biggest free library of its kind, and the books are plain files you can keep. It runs in any browser or on an e-reader.",
      "The site looks its age and the formatting varies from book to book. Like the rest of the free shelf it holds older books, so anything new has to come from somewhere else.",
      "A book from it is a file you can keep on any reader."] },
  { slug: "koreader", name: "KOReader", cat: "books", size: "M", scope: "tool", url: "https://koreader.rocks",
    one: "An open-source reading app for e-ink readers, phones and computers that opens almost any file.", replaces: "The Kindle reading app",
    price: "Free", source: "Open source (AGPL)", platforms: "Kindle, Kobo, PocketBook, reMarkable, Android, Linux",
    tags: ["Open source", "Free", "No account", "Works offline"], s: [4,5,3,5,5,4],
    body: ["Anyone who has tried to read a PDF made for A4 paper on a six-inch e-reader knows the squint. KOReader is a document reader that volunteers around the world develop. It runs on Kindle, Kobo, PocketBook and reMarkable e-readers as well as Android and Linux, and it opens EPUB, PDF, DjVu, Mobi, comics and many other formats. It can also connect to a Calibre library, so your books stay in your own folder.",
      "It gives you control of fonts, margins and layout that the store apps hide, and it needs no account. KOReader scores a 5 on lock-in, power and longevity, a 4 on footprint and delivery and a 3 on self-direction.",
      "The settings are deep and take time to learn, and installing it on a Kindle means unlocking the device first, so read the project's notes before you try. It takes donations through Liberapay."] },
  { slug: "audiobookshelf", name: "Audiobookshelf", cat: "books", size: "S", scope: "system", url: "https://www.audiobookshelf.org",
    one: "A server you run yourself for your audiobooks, podcasts and ebooks, with apps to listen on your phone.", replaces: "Audible",
    price: "Free", source: "Open source (GPL)", platforms: "Self-hosted server; Android and iOS apps in beta",
    tags: ["Open source", "Free", "Self-hosted"], s: [3,4,3,5,4,3],
    body: ["A bookshelf at home asks for no subscription, and Audiobookshelf is the version of it for audiobooks and podcasts. Audiobookshelf is a server you run for your own audiobooks and podcasts, and it also handles basic ebooks in EPUB, PDF and comic formats. You put your files on a computer or small server you control, add the people who should have access, and listen through a web page or a phone app. It is open source under the GPL, and it plays what you own and keeps your place.",
      "Audiobookshelf scores a 5 on power, a 4 on lock-in and longevity and a 3 on footprint, self-direction and delivery.",
      "It asks you to run a server, so it suits people who are comfortable with that. One developer owns most of the project."] },
  { slug: "inkscape", name: "Inkscape", cat: "design", size: "M", scope: "tool", url: "https://inkscape.org",
    one: "A vector graphics editor for logos, illustrations and diagrams, built on the open SVG format.", replaces: "Adobe Illustrator",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "No account", "Plain files"], s: [4,5,3,5,5,4],
    body: ["Open an Inkscape drawing in a text editor and it reads as text, because SVG, its native format, is plain text, so what you draw opens in browsers, code editors and plenty of other tools. Inkscape is a free and open-source vector editor for logos, illustrations and diagrams that also imports and exports AI, EPS, PDF and PNG files. Many authors develop it, each keeping their own copyright, and it belongs to the Software Freedom Conservancy, a US nonprofit. It runs on Windows, Mac and Linux.",
      "Inkscape scores a 5 on lock-in, power and longevity, a 4 on footprint and delivery and a 3 on self-direction.",
      "It is a strong answer to Illustrator for logos, icons and illustration. The interface rewards patience and feels less polished than Adobe's, so expect a learning curve.",
      "The file you make is plain text you could read in a decade."] },
  { slug: "gimp", name: "GIMP", cat: "design", size: "M", scope: "tool", url: "https://www.gimp.org",
    one: "A long-running image editor for retouching, compositing and creating pictures.", replaces: "Adobe Photoshop",
    price: "Free", source: "Open source (GPL)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "No account", "Works offline"], s: [4,5,3,5,5,4],
    body: ["The story goes that GIMP began in the mid-1990s as a project by two students at Berkeley, and whatever the details, it has been going ever since. It is a free image manipulation program for photo retouching, image composition and image authoring, released under the GNU General Public License, and it runs on Windows, Mac and Linux. Community authors and contributors develop it, and it takes donations and sponsors.",
      "What you make is yours, in standard image formats, and there is no sign-in and no upsell. GIMP scores a 5 on lock-in, power and longevity, a 4 on footprint and delivery and a 3 on self-direction.",
      "The interface has long been a sticking point for people coming from Adobe, so expect to spend time learning where things live.",
      "It is the best-known free answer to Photoshop, and a session in it is you, an image and a menu you will slowly learn."] },
  { slug: "penpot", name: "Penpot", cat: "design", size: "M", scope: "system", url: "https://penpot.app",
    one: "An open-source design and prototyping tool for interfaces, built on web standards.", replaces: "Figma and Adobe XD",
    price: "Free to sign up; self-hostable", source: "Open source", platforms: "Web; self-hosted",
    tags: ["Open source", "Free", "Self-hostable", "Open formats"], s: [3,5,4,4,5,4],
    body: ["Design files used to travel as attachments, and every attachment was a new copy that somebody had to remember was the latest. Penpot is made for the moment a designer hands a screen to a developer, with both of them looking at the same file in a browser. It comes from Kaleidos, calls itself the open-source design platform for teams, and works with CSS, HTML, SVG and JSON. It has its own open file format, so designs are not trapped in a private one, and you can sign up for free or host it yourself.",
      "Penpot scores a 5 on lock-in and longevity, a 4 on self-direction, power and delivery and a 3 on footprint.",
      "It suits interface and product design, with real-time collaboration, and it is easy to try because it runs in the browser. That also means it needs a server, either Penpot's or yours, so it asks more of you than a desktop app does."
    ] },
  { slug: "blender", name: "Blender", cat: "design", size: "M", scope: "system", url: "https://www.blender.org",
    one: "A complete 3D creation suite for modelling, animation, rendering and more.", replaces: "Maya, Cinema 4D and Adobe Substance",
    price: "Free", source: "Open source (GPL)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "No account", "Nonprofit"], s: [3,5,3,5,5,5],
    body: ["In 2008 a small team at the Blender Institute in Amsterdam released Big Buck Bunny, a short film about a giant rabbit with a grudge, made with Blender itself and handed to the world as a demonstration of what the software could do. Blender is a complete 3D creation suite for modelling, animation, rendering and more, it describes itself as free and open-source software forever, and it is released under the GPL for any purpose including commercial work. It runs on Windows, Mac and Linux.",
      "The Blender Foundation coordinates the community project, development happens at the Blender Institute in Amsterdam, and most of the money comes from donations and Development Fund memberships. Blender Studio sells subscriptions for training and assets, which sit outside the software. Blender scores a 5 on lock-in, power, longevity and delivery and a 3 on footprint and self-direction.",
      "It does the job of several expensive programs in one, and nobody can take it away or put it behind a subscription. The price is complexity: it is big, it wants decent hardware, and the learning curve is steep.",
      "You get a studio on your computer that no company can switch off, and a long apprenticeship to go with it."] },
  { slug: "darktable", name: "darktable", cat: "design", size: "M", scope: "tool", url: "https://www.darktable.org",
    one: "A non-destructive RAW photo editor and library for photographers.", replaces: "Adobe Lightroom",
    price: "Free", source: "Open source (GPL)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "No account", "Works offline"], s: [4,5,3,5,5,4],
    body: ["Some photographers remember the day they saved over an original. darktable's editing is fully non-destructive, working on cached buffers for display and only converting the full image on export, so your originals stay as they were. It is an open-source photography workflow application and RAW developer, released under the GNU General Public License version 3 or later, and it runs on Windows, Mac and Linux.",
      "It is the closest open-source counterpart to Lightroom, and it keeps your library on your own computer with no account or cloud required. darktable scores a 5 on lock-in, power and longevity, a 4 on footprint and delivery and a 3 on self-direction.",
      "The interface is dense and takes time to learn, and the project does not publish much about how it is funded.",
      "In daily use it is a photo library on your own disk, with every edit kept apart from the original it was made to."] },
  { slug: "kdenlive", name: "Kdenlive", cat: "design", size: "M", scope: "tool", url: "https://kdenlive.org",
    one: "A free multi-track video editor from the KDE community.", replaces: "Adobe Premiere Pro",
    price: "Free", source: "Open source (GPL)", platforms: "Windows, Mac, Linux, FreeBSD",
    tags: ["Open source", "Free", "No account", "Works offline"], s: [3,4,3,5,5,4],
    body: ["A film editor's bench is the same bench whether the film is a wedding video or a short drama, and Kdenlive offers it free. Jason Wood started Kdenlive in 2002, and it is now developed by the KDE community, a nonprofit. It is free and open-source video editing software under the GNU GPL that runs on Windows, Mac, Linux and FreeBSD, and it has been funded through community drives and, in 2025, an NLnet grant for a new dopesheet feature.",
      "Kdenlive scores a 5 on power and longevity, a 4 on lock-in and delivery and a 3 on footprint and self-direction.",
      "It handles serious editing work with multiple tracks and no watermark or subscription, and exports to standard video formats. Video is heavy on hardware, and the interface is busier than Premiere's.",
      "It is a good fit for people who want to own their editing tools."] },
  { slug: "comfyui", name: "ComfyUI", cat: "ai-images", size: "M", scope: "system", url: "https://www.comfy.org",
    one: "A node-based tool for building image, video and 3D generation workflows that run on your own machine.", replaces: "Hosted AI image tools and Adobe Firefly",
    price: "Free to run locally; paid cloud and API nodes", source: "Open source (GPL)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "Works offline", "Self-hosted"], s: [3,5,4,4,5,3],
    body: ["A guitarist's pedal board is a chain of small boxes, each doing one thing to the sound, and ComfyUI is a pedal board for making images. It lets you build image, video, audio and 3D generation workflows as a visual graph of nodes. It is a GPL-3.0 project from Comfy Org that runs on Windows, Mac and Linux, and its core runs fully offline and downloads nothing unless you ask.",
      "You choose the models, see every step and keep the workflow as a file. Optional paid partner API nodes can be switched off, and Comfy also sells a paid cloud version for people without suitable hardware. ComfyUI scores a 5 on lock-in and longevity, a 4 on self-direction and power and a 3 on footprint and delivery.",
      "It needs a capable computer, setup takes effort, and each model you load comes with its own licence and its own questions about training data that the score does not cover."] },
  { slug: "artcraft", name: "ArtCraft", cat: "ai-images", size: "S", scope: "tool", url: "https://getartcraft.com",
    one: "An open-source studio for composing AI images and video, with 2D and 3D controls.", replaces: "Adobe Firefly and hosted AI studios",
    price: "Free to start; no subscription required", source: "Open source (MIT or Apache-2.0)", platforms: "Windows, Mac, web",
    tags: ["Open source", "Free", "No subscription"], s: [2,4,4,4,3,3],
    body: ["A painter's studio keeps the brushes, the easel and the reference photos within arm's reach, and ArtCraft is an attempt to give AI image work the same single room. ArtCraft calls itself an IDE for artists. It gives you 2D and 3D compositing, character posing, background removal and image-to-3D tools around AI image and video generation, and the whole studio is on GitHub under an MIT or Apache-2.0 licence. It runs on Windows and Mac, in the browser, or from source on Linux, and says no subscription is required.",
      "ArtCraft scores a 4 on lock-in, self-direction and power, a 3 on longevity and delivery and a 2 on footprint.",
      "Much of the generation appears to use hosted models from other providers, so what leaves your computer depends on the model you pick. It is a young project from a small team."] },
  { slug: "affinity", name: "Affinity", cat: "design", size: "L", scope: "tool", url: "https://www.affinity.studio",
    one: "A professional design, photo and layout app that is free for individuals and owned by Canva.", replaces: "Adobe Photoshop, Illustrator and InDesign",
    price: "Free for individuals; some AI tools need a Canva premium plan", source: "Closed source", platforms: "Windows, Mac",
    tags: ["Free", "Closed source", "Account needed"], s: [4,3,3,2,2,4],
    body: ["Serif made Affinity, and Canva bought Serif in March 2024. In October 2025 it released version 3, one app that combines the earlier Designer, Photo and Publisher apps at no charge, and withdrew the old paid apps from sale. It is a polished and capable Adobe alternative and runs on Windows and Mac.",
      "Affinity scores a 4 on footprint and delivery, a 3 on lock-in and self-direction and a 2 on power and longevity.",
      "It is closed software owned by a company whose main business is a subscription platform. The Canva AI features inside it, such as generative fill, need a Canva Pro subscription, and the download buttons on its site go through a Canva sign-in. Version 2 stopped being actively maintained within a year, though existing licences still work."] },
  { slug: "signal", name: "Signal", cat: "talk", size: "M", scope: "system", url: "https://signal.org",
    one: "A private messenger run by a nonprofit, with end-to-end encryption by default.", replaces: "WhatsApp",
    price: "Free", source: "Open source", platforms: "Android, iOS, Windows, Mac, Linux",
    tags: ["Open source", "Free", "Encrypted", "Nonprofit"], s: [3,3,4,4,3,5],
    body: ["A conversation in a quiet corner of a library still leaves a librarian who knows you were there, and Signal's pitch is that it keeps very little about who talked to whom. Signal is run by an independent nonprofit that lives on grants and donations. Messages and calls are end-to-end encrypted with the open-source Signal Protocol, and the organisation says it cannot read or listen to them. It works on phones and on Windows, Mac and Linux desktops, and non-technical people manage it fine.",
      "Signal scores a 5 on delivery, a 4 on self-direction and power and a 3 on footprint, lock-in and longevity.",
      "It is a centralised service, so everything runs through Signal's own servers and you cannot move to another provider and keep your contacts. Signal has traditionally asked for a phone number to sign up, so check its current rules, and taking your chat history with you is hard."] },
  { slug: "element", name: "Element", cat: "talk", size: "M", scope: "system", url: "https://element.io",
    one: "A messenger built on the open Matrix standard, which you can host yourself.", replaces: "Slack, Teams and WhatsApp",
    price: "Free for personal use; paid plans for organisations", source: "Open source (AGPL-3.0)", platforms: "Web, desktop, iOS, Android",
    tags: ["Open source", "Encrypted", "Self-hostable", "Open protocol"], s: [3,4,3,4,5,3],
    body: ["A phone call works between networks because every operator agrees on the same rules, and Matrix is the attempt to give chat the same property. Element is a messaging and collaboration app built on Matrix, an open and decentralised standard that its makers compare to email for real-time chat, because different providers can talk to each other. The Matrix.org Foundation governs the standard and Element Creations Ltd owns the Element name, so a community and a company both stand behind it. Messages and calls are end-to-end encrypted, and organisations can host it themselves.",
      "Element scores a 5 on longevity, a 4 on lock-in and power and a 3 on footprint, self-direction and delivery.",
      "Because the standard is open you can move to another provider without losing your place, and the system keeps working if one company goes away. The first experience is rougher than WhatsApp for newcomers and self-hosting asks for real technical skill. Element Web is licensed under AGPL-3.0 or GPL-3.0, with a paid commercial license for organisations that want one."] },
  { slug: "thunderbird", name: "Thunderbird", cat: "email", size: "M", scope: "tool", url: "https://www.thunderbird.net",
    one: "A free email, calendar and contacts app that works with any mail provider.", replaces: "Gmail's web app and Outlook",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android",
    tags: ["Open source", "Free", "Works offline", "Any provider"], s: [3,5,4,4,5,4],
    body: ["Plenty of people have had the same email address for fifteen years and dread the day they might have to change it. Thunderbird is part of the Mozilla family, says it is free forever and is funded by user donations. It combines mail, calendar and contacts, with a unified inbox, tags, filters and extensions, on Windows, Mac, Linux and Android. It works with the mail accounts you already have, so you can leave Gmail's interface without leaving your address.",
      "It keeps mail on your own computer and speaks standard protocols, so you can switch providers without losing your archive, and it does well on Lock-in and Longevity. Thunderbird scores a 5 on lock-in and longevity, a 4 on self-direction, power and delivery and a 3 on footprint.",
      "It is a mail app and not a mail service, so it does not replace your provider, and its look is older than the web apps. Thunderbird is released under the MPL 2.0, and donations are a major source of its funding."] },
  { slug: "proton-mail", name: "Proton Mail", cat: "email", size: "M", scope: "system", url: "https://proton.me/mail",
    one: "Encrypted email from a Swiss company, with a free plan and paid upgrades.", replaces: "Gmail",
    price: "Free (1 GB); paid plans from $3.99 a month", source: "Open source apps", platforms: "Web and mobile apps",
    tags: ["Encrypted", "Free tier", "Subscription"], s: [3,3,3,4,3,4],
    body: ["A safe deposit box is one where the bank holds the vault and you hold the only key, which is the arrangement Proton says it offers for email. Proton Mail comes from Proton AG in Geneva. It says it is the largest end-to-end encrypted email service, uses zero-access encryption so it cannot read your inbox, and keeps a free plan with 1 GB of space. Proton says subscribers pay for it, not advertisers or your data, and that all its services are open source and independently audited.",
      "Proton Mail scores a 4 on power and delivery and a 3 on footprint, lock-in, self-direction and longevity.",
      "It is a reasonable swap for Gmail if you want privacy without running anything yourself. Your address lives with one company, the free plan is small, and ordinary mail apps need a separate bridge program."] },
  { slug: "tuta", name: "Tuta", cat: "email", size: "S", scope: "system", url: "https://tuta.com",
    one: "Encrypted email, calendar and contacts from a German company.", replaces: "Gmail",
    price: "Free; paid plans for more", source: "Open source clients", platforms: "Web, Android, iOS",
    tags: ["Encrypted", "Free tier", "No ads"], s: [3,2,3,4,3,4],
    body: ["A sealed envelope with a wax stamp tells you at once if anyone has opened it, and encrypted mail tries to give email the same property. Tuta, formerly Tutanota, is an encrypted email, calendar and contacts service from Germany, started in 2011 by Arne Möhle and Matthias Pfau. It says it encrypts your data end to end, including with post-quantum cryptography, and that its mail will be free forever and ad-free. All its clients are open source and can be audited.",
      "Tuta scores a 4 on power and delivery, a 3 on footprint, self-direction and longevity and a 2 on lock-in.",
      "As far as we know it does not support IMAP, so ordinary mail apps cannot connect to it, and moving in or out takes some effort. Paid plans add custom domains and aliases."] },
  { slug: "ollama", name: "Ollama", cat: "local-ai", size: "M", scope: "system", url: "https://ollama.com",
    one: "Runs open AI models on your own computer and gives other apps a local server to use them.", replaces: "Hosted chatbots such as ChatGPT",
    price: "Free; optional cloud models", source: "Open source (MIT)", platforms: "Mac, Windows, Linux, Docker",
    tags: ["Open source", "Free", "Works offline", "Runs locally"], s: [3,5,4,4,5,4],
    body: ["There is a story in the history of the telephone about an undertaker in Kansas City named Almon Strowger, who became convinced that the local operator, who happened to be married to a rival undertaker, was sending his customers' calls to her husband. Whether it happened that way or not, Strowger went home and invented a switch that connected calls with no operator at all, so that nobody stood between a caller and the person being called. Ollama does something similar for artificial intelligence. Ordinarily, when you put a question to an AI model, a company's servers sit between you and the answer and everything you type passes through their hands. Ollama is a small program, released under the MIT licence, that downloads open models onto your own computer and runs them right there, with a local server on your machine so that other programs can talk to the model the way they would talk to a hosted chatbot such as ChatGPT. It comes as an installer for Mac, Windows and Linux, and as an official Docker image for people who like their software kept in tidy containers.",
      "What you get for taking out the middleman is a kind of privacy that is hard to find any other way. With a local model your prompts stay on your computer, and you can change which model you use whenever the mood takes you, the way you might swap one lens for another on the same camera. What you give up is the comfort of somebody else's hardware. The better models want a capable machine, and on an older laptop you will be waiting a good while for answers or settling for a smaller model than you hoped for, which is why Ollama scores a 3 on footprint, while the open licence and the ease of swapping models earn it full marks for lock-in, and the fact that anyone is free to keep the code going earns it full marks for longevity.",
      "There is a back door in the house, and it is only fair to point at it. Ollama's own page says you can also run models in the cloud, and a model in the cloud means your prompts leave your computer again, a bit like moving the telephone exchange back to the next town after you had gone to the trouble of bringing it home. The company behind Ollama is the one that decides how the cloud side develops, and the local program under the MIT licence is a different matter, since the code is out in the world and a licence like that lets anyone carry it on if the company's plans ever drift.",
      "Much of the pleasure of a tool like this is in how little it asks of you for being yours. You install it, you choose a model the way you would take a book down from a shelf, and the thing is there, answering from inside your own machine whether or not the network is up. The chore that comes with it is that you become the person who looks after it, deciding which models to keep and noticing when your machine is struggling, which a hosted service would otherwise do for you."] },
  { slug: "jan", name: "Jan", cat: "local-ai", size: "S", scope: "tool", url: "https://jan.ai",
    one: "An open-source chat app that runs AI models fully offline on your computer.", replaces: "ChatGPT",
    price: "Free", source: "Open source (Apache 2.0)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "Works offline", "Runs locally"], s: [3,5,4,4,5,3],
    body: ["Plenty of people would like a chat window with an AI and would rather their drafts did not travel. Jan describes itself as an open-source ChatGPT alternative that runs 100% offline, and it runs on Windows, Mac and Linux. It is Apache 2.0 licensed, downloads models such as Llama, Gemma and Qwen from Hugging Face, runs them on your machine and offers a local server compatible with OpenAI's. It can also connect to cloud models from OpenAI, Anthropic, Mistral and others if you choose.",
      "Jan scores a 5 on lock-in and longevity, a 4 on self-direction and power and a 3 on footprint and delivery.",
      "Local models are smaller than the largest hosted ones, so expect some difference in quality, and the better models need a good computer. Its page says little about who runs the project.",
      "It makes an easy first step for someone who wants a ChatGPT-style window without sending text to a company."] },
  { slug: "goose", name: "goose", cat: "code", size: "M", scope: "system", url: "https://github.com/block/goose",
    one: "An open-source AI agent that runs on your machine and works with the model you choose.", replaces: "Hosted AI agents",
    price: "Free; you pay your model provider", source: "Open source (Apache-2.0)", platforms: "Mac, Linux, Windows",
    tags: ["Open source", "Free", "Runs locally", "Needs care"], s: [3,5,4,5,4,3],
    body: ["Goose was Maverick's wingman in Top Gun, and the agent that shares his name is a wingman of a kind: it sits next to you and acts on your behalf. goose is a general-purpose AI agent, beyond just coding, that runs on your own machine as a desktop app, a command-line tool or an API you can embed, on Mac, Linux and Windows. It is Apache-2.0 licensed and sits within the Agentic AI Foundation at the Linux Foundation. It works with more than 15 model providers, including local ones through Ollama, and connects to many extensions through the Model Context Protocol.",
      "goose scores a 5 on lock-in and power, a 4 on self-direction and longevity and a 3 on footprint and delivery.",
      "You choose the model and can keep everything local, so no single company controls what the agent does or sees. Like any agent it acts with your files and logins, so keep its access narrow.",
      "What you pay depends on the models you connect."] },
  { slug: "deltachat", name: "Delta Chat", cat: "talk", size: "M", scope: "tool", url: "https://delta.chat",
    one: "A chat app that runs on ordinary email, with no phone number needed.", replaces: "WhatsApp, Telegram",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Free", "Encrypted", "No phone number"], s: [4,4,4,5,4,3],
    body: ["Email is the oldest messaging network there is, and nobody has ever had to ask a friend which email app they use. Delta Chat borrows it for chat. It works with any email account, or with a simple chat relay, so there is no central company to close it down or sell your contact list, and messages are end-to-end encrypted. The developers are based in Germany, and the apps are free and open source for Windows, Mac, Linux, Android and iOS.",
      "Delta Chat scores a 5 on power, a 4 on footprint, lock-in, self-direction and longevity and a 3 on delivery.",
      "The catch is the one every chat app has: it only works if your friends are on it too, and Delivery is a 3. Privacy also depends on the mail server carrying the messages, so a modern relay is better than an old inbox."] },
  { slug: "openclaw", name: "OpenClaw", cat: "agents", size: "M", scope: "system", url: "https://openclaw.ai",
    one: "An open-source AI assistant that runs on your own computer and works through your chat apps.", replaces: "Hosted AI assistants such as ChatGPT agents and Copilot",
    price: "Free; you pay your model provider", source: "Open source (MIT)", platforms: "macOS, Linux, Windows, Android, iOS",
    tags: ["Open source", "Free", "Self-hostable", "Needs care"], s: [3,4,3,4,4,3],
    body: ["Having a butler who answers when you send a message is an old fantasy, and OpenClaw is a version of it that lives on your own computer. OpenClaw is an AI assistant that runs on your own computer and talks to you through the chat apps you already use, such as Telegram, Signal, Slack or WhatsApp. It can take actions for you, like replying to emails, using whichever AI models you choose, and its memory and credentials stay on your own hardware. The code is MIT licensed and the project belongs to the OpenClaw Foundation, a non-profit, with OpenAI listed as a donor and not an owner.",
      "OpenClaw scores a 4 on lock-in, power and longevity and a 3 on footprint, self-direction and delivery.",
      "To be useful it needs your logins, and the warnings are loud: Gartner called it an unacceptable cybersecurity risk for businesses, and one report counted more than 135,000 copies exposed to the internet. Its creator joined OpenAI in February 2026, so the foundation's independence is an open question. There is no paid tier or hosted service, and you pay your model provider."] },
  { slug: "hermes-agent", name: "Hermes Agent", cat: "agents", size: "L", scope: "system", url: "https://hermes-agent.nousresearch.com",
    one: "An open-source AI agent that learns skills from the tasks it does and remembers you.", replaces: "Hosted AI assistants such as ChatGPT agents and Copilot",
    price: "Free; optional paid model plans", source: "Open source (MIT)", platforms: "Linux, Mac, Windows, Android via Termux",
    tags: ["Open source", "Free", "Self-hostable", "Needs care"], s: [3,4,3,3,4,3],
    body: ["Hermes carried messages between gods and humans in Greek myth, and Hermes Agent borrows the name for software that carries your requests out to apps and tools. Hermes Agent comes from Nous Research, a start-up founded in 2023 that also releases open AI models. The agent runs in a terminal or through messaging apps such as Telegram, Signal and Slack, writes reusable skills from the tasks it completes and remembers what it learns about you across sessions. The code is MIT licensed, and it works with Nous's own models, OpenRouter, OpenAI or any endpoint you choose.",
      "Hermes Agent scores a 4 on lock-in and longevity and a 3 on footprint, self-direction, power and delivery.",
      "Nous is a venture-backed company, reported this autumn to be raising $90 million at a $1.5 billion valuation, and it sells optional model plans from $20 to $200 a month. The licence means the community could keep the software going whatever the company does. Like any agent with your logins and a shell, it asks for care."] },
  { slug: "openstreetmap", name: "OpenStreetMap", cat: "maps", size: "M", scope: "system", url: "https://www.openstreetmap.org",
    one: "The free map of the world that volunteers edit and most of the tools here are built on.", replaces: "Google Maps",
    price: "Free", source: "Open map data", platforms: "Web",
    tags: ["Open data", "Free", "Nonprofit"], s: [4,5,4,5,4,3],
    body: ["OpenStreetMap is a map of the world that anyone can edit, started by Steve Coast in 2004, and the corner shop on your street may well have been added by whoever lives nearest to it. The OpenStreetMap Foundation, a not-for-profit, supports the project but says it does not control it or own the data, and many of the maps in this category are built on it. You can browse it in a browser, download all the underlying data, or start editing straight away.",
      "OpenStreetMap scores a 5 on lock-in and power, a 4 on footprint, self-direction and longevity and a 3 on delivery.",
      "It is a map and not a navigation app, so for turn-by-turn directions on your phone you want one of the apps built on it. Coverage is uneven from place to place, and business listings and live traffic trail Google's.",
      "The Foundation is funded by memberships, donations and corporate members."] },
  { slug: "osmand", name: "OsmAnd", cat: "maps", size: "S", scope: "tool", url: "https://osmand.net",
    one: "Offline OpenStreetMap maps and navigation for Android and iOS, with a setting for nearly everything.", replaces: "Google Maps",
    price: "Free with limits; paid versions", source: "Open source (GPL-3.0)", platforms: "Android, iOS",
    tags: ["Open source", "Works offline", "Free tier"], s: [4,4,3,4,4,3],
    body: ["A paper road atlas never needed a signal, and OsmAnd keeps that quality for a phone. OsmAnd is a map and navigation app that uses OpenStreetMap data and says it works totally offline, with no roaming charges abroad. It is made by OsmAnd BV, its code is public, and it runs on Android and iOS.",
      "OsmAnd scores a 4 on footprint, lock-in, power and longevity and a 3 on self-direction and delivery.",
      "It pays its way by selling the paid OsmAnd+ app and an OsmAnd Pro subscription, and it takes donations. The free version caps you at 16 map downloads and leaves out Wikipedia points of interest, and contour lines need a paid plugin. The app is dense and takes longer to learn than CoMaps. OsmAnd's code is licensed GPL-3.0."] },
  { slug: "immich", name: "Immich", cat: "photos", size: "M", scope: "system", url: "https://immich.app",
    one: "A self-hosted photo and video library that backs up your phone to a server you run.", replaces: "Google Photos, iCloud Photos",
    price: "Free to self-host", source: "Open source (AGPL)", platforms: "Android, iOS, web; server on your own hardware",
    tags: ["Open source", "Self-hosted", "Phone backup"], s: [3,4,3,4,4,4],
    body: ["A family photo album sits on one shelf where everyone knows to look, and Immich gives a family a shelf of its own for the pictures on their phones. Immich backs up photos and videos from your phone to a server you run, then lets you browse, search and share them, including by faces and by what is in the picture. The code is AGPL-3.0, and its site names FUTO as the company behind it. Your library lives on your own server, so it is the most direct answer in this directory to Google Photos.",
      "Immich scores a 4 on lock-in, power, longevity and delivery and a 3 on footprint and self-direction.",
      "The price is running a server and keeping it backed up, and the project warns that you should follow a 3-2-1 backup plan and not treat Immich as your only copy. Searching by faces and objects is heavy work, so it wants a decent machine."] },
  { slug: "proton-pass", name: "Proton Pass", cat: "passwords", size: "M", scope: "system", url: "https://proton.me/pass",
    one: "An end-to-end encrypted password manager with a free plan, from the makers of Proton Mail.", replaces: "Google Password Manager",
    price: "Free; paid from $2.99 a month billed yearly", source: "Open source clients", platforms: "Windows, Mac, Linux, Android, iOS, web, browsers",
    tags: ["Encrypted", "Free tier", "Passkeys"], s: [4,3,4,3,3,4],
    body: ["One ring of keys is easier to guard than a hundred loose ones, which is the whole case for a password manager. Proton Pass comes from Proton AG in Geneva, the company behind Proton Mail. It says it uses zero-knowledge, end-to-end encryption, so not even Proton can read what you store. The free plan has unlimited logins and devices, passkey support and 10 hide-my-email aliases, and Pass Plus costs $2.99 a month billed yearly.",
      "Proton Pass scores a 4 on footprint, self-direction and delivery and a 3 on lock-in, power and longevity.",
      "It is one company's service, so a change at Proton changes your vault, and we found how to import from other managers but not how to export from Proton Pass. The Android and iOS apps are on GitHub under GPL-3.0. If you want your passwords in a file you own, KeePassXC is the better fit."] },
  { slug: "mastodon", name: "Mastodon", cat: "social", size: "M", scope: "system", url: "https://joinmastodon.org",
    one: "A social network of independent servers with no ads and no algorithmic feed.", replaces: "Instagram, X and Facebook",
    price: "Free; funded by donations", source: "Open source (AGPL-3.0)", platforms: "Web, iOS, Android",
    tags: ["Open source", "No ads", "Chronological feed"], s: [3,3,4,4,4,3],
    body: ["Email lets a Gmail user write to a Fastmail user without either company giving its blessing, and Mastodon wants social networking to work like that. Mastodon is free and open-source social networking software developed by a non-profit, and its homepage says there are no algorithms or ads, with posts from the people you follow arriving in chronological order. Each Mastodon server is an independent entity, and servers connect through the open ActivityPub standard, so people on different servers can follow each other. Donations and sponsors pay for development, and the homepage says sponsorship does not equal influence.",
      "Mastodon scores a 4 on self-direction, power and longevity and a 3 on footprint, lock-in and delivery.",
      "You pick a server before you start, which puts people off, and the network is far smaller than Instagram's, so your friends may not be there. Mastodon is licensed AGPL-3.0."] },
  { slug: "pixelfed", name: "Pixelfed", cat: "social", size: "S", scope: "system", url: "https://pixelfed.org",
    one: "A free, open-source photo-sharing network that works like Instagram without the company.", replaces: "Instagram",
    price: "Free", source: "Open source", platforms: "Web",
    tags: ["Open source", "Decentralised", "Photos"], s: [3,3,4,4,3,3],
    body: ["A community noticeboard full of photographs is a gentler place than a billboard, and Pixelfed is the photo noticeboard of the fediverse. Pixelfed describes itself as the free and open-source decentralised photo-sharing platform, and its site credits a developer known as Dansup as its creator. It does the job of Instagram's photo feed, run by whoever hosts each server and not by one advertising company.",
      "Pixelfed scores a 4 on self-direction and power and a 3 on footprint, lock-in, longevity and delivery.",
      "It shares a developer with Loops, so a lot rests on one person."] },
  { slug: "loops", name: "Loops", cat: "social", size: "S", scope: "system", url: "https://joinloops.org",
    one: "A federated short-video app from the Pixelfed team, with no ads.", replaces: "TikTok",
    price: "Free", source: "Open source (AGPL-3.0)", platforms: "Web, iOS, Android",
    tags: ["Open source", "No ads", "Short video"], s: [3,3,4,4,3,2],
    body: ["Short video is the fairground of the internet, loud and hard to leave, and Loops is a quieter stall at that fair. Loops describes itself as a federated, open-source short-video platform built on ActivityPub, and its homepage lists no ads and no dark-pattern growth hacks. It is made by the Pixelfed developer and has apps for iOS and Android as well as the web.",
      "Loops scores a 4 on self-direction and power, a 3 on footprint, lock-in and longevity and a 2 on delivery.",
      "It is young, and its signup links to a beta page. Its For You feed is still driven by engagement, hashtags and your social graph, so how it handles that as it grows is an open question. Loops is licensed AGPL-3.0, and the audience is small."] },
  { slug: "peertube", name: "PeerTube", cat: "social", size: "M", scope: "system", url: "https://joinpeertube.org",
    one: "Video sharing on servers run by many people, built by a French non-profit.", replaces: "TikTok and YouTube",
    price: "Free", source: "Open source", platforms: "Web",
    tags: ["Open source", "No ads", "Non-profit"], s: [3,3,4,5,4,3],
    body: ["A library that every town shelves for itself is a different thing from one national broadcaster, and PeerTube is the library model for video. PeerTube is video-sharing software that runs on a server of your own, and each site connects to others to form a network. Framasoft, a French non-profit, develops it and says over 90% of its funding comes from donations. It depends on no advertising and does not track you, and each platform's owners build, manage and moderate their own.",
      "PeerTube scores a 5 on power, a 4 on self-direction and longevity and a 3 on footprint, lock-in and delivery.",
      "That makes it a place to keep and share video you made and not a short-video feed. The rules differ from one platform to the next, and the audience is small next to the giants."] },
  { slug: "nextcloud", name: "Nextcloud", cat: "files", size: "M", scope: "system", url: "https://nextcloud.com",
    one: "Your own file storage, calendar and contacts, on a server you choose.", replaces: "Google Drive, OneDrive",
    price: "Free to self-host, paid hosting and support", source: "Open source", platforms: "Web, Android, iOS, desktop",
    tags: ["Open source", "Self-hostable"], s: [2, 4, 4, 4, 4, 3],
    body: ["A filing cabinet in your own hallway is yours to lock, and Nextcloud is that cabinet for files. Nextcloud does what Google Drive does, syncing files across devices and sharing them by link, except the server can be yours or one run by a host you pick. The software is open source, and your files stay ordinary files you can move elsewhere.",
      "Nextcloud scores a 4 on lock-in, self-direction, power and longevity, a 3 on delivery and a 2 on footprint.",
      "If you run it yourself, updates and backups are your job, and a hosted plan swaps that for a bill. The apps lean toward doing everything."] },
  { slug: "pairdrop", name: "PairDrop", cat: "files", size: "S", scope: "gadget", url: "https://pairdrop.net",
    one: "Send a file to a nearby device from the browser, with nothing to install.", replaces: "AirDrop",
    price: "Free", source: "Open source", platforms: "Any browser",
    tags: ["Open source", "No account"], s: [4, 5, 5, 5, 3, 4],
    body: ["PairDrop puts the idea behind AirDrop into a web page. It shows the other devices on your network inside the page, you drop a file onto one, and the file travels directly between the devices. There is no account, nothing to install, and it works across Windows, Mac, Linux, Android and iOS, which is the part AirDrop never managed.",
      "PairDrop scores a 5 on lock-in, self-direction and power, a 4 on footprint and delivery and a 3 on longevity.",
      "It is a small volunteer project, so Longevity is a 3. For private files you should read its documentation first.",
      "Using it is a page you open on two devices, with a file dropped onto the other one's name."] },
  { slug: "searxng", name: "SearXNG", cat: "search", size: "M", scope: "tool", url: "https://docs.searxng.org",
    one: "A search page that asks many engines for you and keeps you out of the tracking.", replaces: "Google Search",
    price: "Free", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable", "No tracking"], s: [3, 5, 4, 4, 4, 3],
    body: ["A good research librarian will ring six other libraries and hand you one list, without telling any of them who you are. SearXNG is a metasearch engine that works the same way: it sends your query to many search engines at once and shows the combined results without passing along who you are. You can run your own copy or use one of the public instances that volunteers keep up, and it is free and open source.",
      "SearXNG scores a 5 on lock-in, a 4 on self-direction, power and longevity and a 3 on footprint and delivery.",
      "Result quality depends on the engines behind it, and public instances come and go. If you use someone else's instance you are trusting them with your queries, so running your own is the stricter choice."] },
  { slug: "organic-maps", name: "Organic Maps", cat: "maps", size: "M", scope: "tool", url: "https://organicmaps.app",
    one: "Offline maps for walking, cycling and driving, built on OpenStreetMap.", replaces: "Google Maps",
    price: "Free, with optional donations", source: "Open source", platforms: "Android, iOS",
    tags: ["Open source", "Offline", "No account"], s: [4, 4, 5, 4, 3, 4],
    body: ["A hiking map in your pocket that does not need a signal is a fine thing to have on a ridge. Organic Maps downloads regions once and then works with no signal, using OpenStreetMap data, and it runs on Android and iOS. It needs no account, shows no ads, and is good for hiking and cycling routes.",
      "Organic Maps scores a 5 on self-direction, a 4 on footprint, lock-in, power and delivery and a 3 on longevity.",
      "CoMaps, also in this directory, started as a fork of it after a dispute over how the project was run, so check which one your community prefers. Live traffic is missing, as with every tool in this category.",
      "It is free, with optional donations."] },
  { slug: "transportr", name: "Transportr", cat: "maps", size: "S", scope: "tool", url: "https://transportr.app",
    one: "Public transport trips in your city, from an app that asks for nothing.", replaces: "Google Maps transit",
    price: "Free", source: "Open source", platforms: "Android",
    tags: ["Open source", "No account"], s: [4, 4, 5, 5, 3, 3],
    body: ["A timetable is public information, and Transportr treats it that way. It plans journeys on buses, trams and trains using the public data that transit operators publish, and it is open source and ad-free. It works with a long list of regions, and coverage depends on your city.",
      "Transportr scores a 5 on self-direction and power, a 4 on footprint and lock-in and a 3 on longevity and delivery.",
      "It runs on Android only, and a volunteer team keeps it going, so Longevity is a 3.",
      "It plans trips around your city and asks you for nothing."] },
  { slug: "logseq", name: "Logseq", cat: "notes", size: "M", scope: "tool", url: "https://logseq.com",
    one: "An outliner for notes and daily journals, stored as plain files on your computer.", replaces: "Notion, OneNote",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Local files", "Outliner"], s: [4, 4, 4, 4, 3, 3],
    body: ["A commonplace book, the notebook in which readers once copied out the passages they wanted to keep, is the old ancestor of tools like Logseq. Logseq keeps your notes as Markdown or Org files in a folder you own and links them together as you write, so a day's journal turns into a map of what you know. It is open source, works offline and runs on Windows, Mac, Linux, Android and iOS.",
      "Logseq scores a 4 on footprint, lock-in, self-direction and power and a 3 on longevity and delivery.",
      "It asks you to think in bullet points, which some people love and others find tiring. Its development pace has varied."] },
  { slug: "notesnook", name: "Notesnook", cat: "notes", size: "M", scope: "system", url: "https://notesnook.com",
    one: "Notes that are encrypted before they leave your device.", replaces: "Evernote, Google Keep",
    price: "Free, with paid plans", source: "Open source apps", platforms: "Android, iOS, web, desktop",
    tags: ["Open source", "Encrypted"], s: [3, 4, 4, 4, 4, 4],
    body: ["Writing in a language only you read keeps a notebook private from anyone who finds it, and Notesnook applies the same idea to synced notes by encrypting them on your device first. Notesnook encrypts your notes on your device before they sync, so the company cannot read them, and its apps are open source on every platform. It looks and feels like a normal notes app, so it is an easy move if you are coming from Evernote, and it runs on Android, iOS, the web and the desktop.",
      "Notesnook scores a 4 on lock-in, self-direction, power, longevity and delivery and a 3 on footprint.",
      "Some features need a paid plan."] },
  { slug: "photoprism", name: "PhotoPrism", cat: "photos", size: "M", scope: "system", url: "https://photoprism.app",
    one: "A photo library you host, with search that sorts pictures by place and subject.", replaces: "Google Photos",
    price: "Free to self-host, paid memberships", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable"], s: [3, 4, 4, 4, 4, 3],
    body: ["A librarian who walks into a shoebox of unlabelled photographs and sorts them by place and person is doing for the box what PhotoPrism does for a folder. PhotoPrism indexes the photos you already have, finds places, faces and subjects, and lets you browse them from a web page on your own server. Your originals stay as plain files.",
      "PhotoPrism scores a 4 on lock-in, self-direction, power and longevity and a 3 on footprint and delivery.",
      "Setup takes some comfort with servers, and some features sit behind a paid membership. Phone backup relies on other apps."] },
  { slug: "piwigo", name: "Piwigo", cat: "photos", size: "M", scope: "tool", url: "https://piwigo.org",
    one: "A web gallery for sharing and organising a large photo collection.", replaces: "Flickr, Google Photos albums",
    price: "Free to self-host, paid hosting", source: "Open source", platforms: "Web, Android, iOS",
    tags: ["Open source", "Self-hostable"], s: [3, 4, 4, 4, 5, 3],
    body: ["A slide projector in the living room was how families shared holiday photos for decades, and a gallery you host yourself is the web's version of that evening. Piwigo has been around since the early 2000s, and it shows in a good way: a photo gallery you run yourself, with tags, albums, permissions and plugins, kept up by a community. It suits people sharing photos with family or clients, and it is free to self-host with paid hosting if you would rather not.",
      "Piwigo scores a 5 on longevity, a 4 on lock-in, self-direction and power and a 3 on footprint and delivery.",
      "It looks like a classic gallery and not a phone-first backup tool, so Delivery is a 3."] },
  { slug: "digikam", name: "digiKam", cat: "photos", size: "M", scope: "tool", url: "https://www.digikam.org",
    one: "A desktop photo manager that keeps your library on your own disk.", replaces: "Apple Photos, Lightroom Library",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Desktop", "Local files"], s: [4, 5, 5, 4, 5, 3],
    body: ["Most families have a drawer of prints and a folder of ten thousand phone photos that nobody can find anything in. digiKam organises large photo collections on your computer, with tags, ratings, face detection and metadata that follows the standards, and it runs on Windows, Mac and Linux. Your pictures stay in folders, so nothing is stuck inside it.",
      "digiKam scores a 5 on lock-in, self-direction and longevity, a 4 on footprint and power and a 3 on delivery.",
      "It is a big program with a lot of options, and it has no built-in phone backup, so Delivery is a 3.",
      "The library is the folders you already have, with the tags and ratings kept alongside them."] },
  { slug: "gmic", name: "G'MIC", cat: "effects", size: "S", scope: "gadget", url: "https://gmic.eu",
    one: "Hundreds of image filters and effects, as a plugin or on the command line.", replaces: "Instagram filters",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Plugin"], s: [4, 5, 5, 4, 4, 2],
    body: ["An Instagram filter is a recipe somebody else chose for you, and G'MIC hands you the whole recipe book. It is a library of image filters, from film looks to painterly effects, that plugs into GIMP and Krita and also runs from the command line. It is free, made by a research group, and runs on Windows, Mac and Linux.",
      "G'MIC scores a 5 on lock-in and self-direction, a 4 on footprint, power and longevity and a 2 on delivery.",
      "The interface is dense and made for people who like to experiment, so Delivery is a 2.",
      "Hundreds of filters turn up inside the editor you already use, with every setting open to you."] },
  { slug: "rawtherapee", name: "RawTherapee", cat: "effects", size: "M", scope: "tool", url: "https://rawtherapee.com",
    one: "A free raw photo editor with fine control over colour and tone.", replaces: "Lightroom, Instagram filters",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Raw editor"], s: [4, 5, 5, 4, 5, 3],
    body: ["Photographers used to develop film in a darkroom, and a raw file is the digital version of the negative. RawTherapee develops raw files from a camera with precise control over colour, tone and detail, and its edits live in small files next to your pictures. It is free and open source, and it runs on Windows, Mac and Linux.",
      "RawTherapee scores a 5 on lock-in, self-direction and longevity, a 4 on footprint and power and a 3 on delivery.",
      "It gives you many sliders and few shortcuts, so Delivery is a 3 and the learning curve is real.",
      "Your pictures stay as they were, and what you did to each one is kept in a small file beside it."] },
  { slug: "shotcut", name: "Shotcut", cat: "effects", size: "M", scope: "tool", url: "https://shotcut.org",
    one: "A free video editor with filters, transitions and effects.", replaces: "CapCut, iMovie",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Video editor"], s: [4, 5, 5, 4, 4, 3],
    body: ["Film editors used to cut reels with a blade and tape, and every digital editor since is a descendant of that bench. Shotcut edits video with filters, transitions and colour tools, and it works with nearly any file format. It is open source, runs on Windows, Mac and Linux, and has no account, no watermark and no subscription.",
      "Shotcut scores a 5 on lock-in and self-direction, a 4 on footprint, power and longevity and a 3 on delivery.",
      "It is plainer than phone editors like CapCut, and phone editing is not what it is for, so Delivery is a 3.",
      "Your finished film comes out with nothing of Shotcut's own stamped on it."] },
  { slug: "obs-studio", name: "OBS Studio", cat: "effects", size: "M", scope: "tool", url: "https://obsproject.com",
    one: "Record and stream your screen and camera, with backgrounds and a virtual camera.", replaces: "Teams backgrounds, Zoom filters",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Virtual camera"], s: [4, 5, 5, 4, 5, 3],
    body: ["A television control room cuts between cameras, captions and graphics, and OBS Studio puts one of those on your computer. It lets you combine your camera, screen and images into a scene, then record it or send it into a call through its virtual camera. That covers custom backgrounds and overlays that Teams and Zoom offer in a smaller way. It runs on Windows, Mac and Linux.",
      "OBS Studio scores a 5 on lock-in, self-direction and longevity, a 4 on footprint and power and a 3 on delivery.",
      "It was made for streamers, so the first hour is confusing for someone who only wanted a blurred background, and Delivery is a 3.",
      "Once you have a scene set up it stays set up, ready for the next call or recording."] },
  { slug: "keepassdx", name: "KeePassDX", cat: "passwords", size: "S", scope: "tool", url: "https://www.keepassdx.com",
    one: "A KeePass password vault for Android, stored in a file you own.", replaces: "Google Password Manager",
    price: "Free, with tips welcome", source: "Open source (GPL-3.0)", platforms: "Android",
    tags: ["Open source", "Local file"], s: [4, 5, 5, 5, 4, 3],
    body: ["A recipe card box sits in your kitchen and travels wherever you carry it, and a KeePass database works the same way for passwords. KeePassDX opens the KeePass database format on Android, so your password vault is a file you keep and sync however you like. It has no account and no company server, and it is the Android end of the same kind of vault that KeePassXC keeps on a computer.",
      "KeePassDX scores a 5 on lock-in, self-direction and power, a 4 on footprint and longevity and a 3 on delivery.",
      "It is Android only, and syncing between devices is your job, so Delivery is a 3.",
      "On a phone it means one file that you choose where to keep, opened by an app with no account behind it."] },
  { slug: "pass", name: "pass", cat: "passwords", size: "S", scope: "gadget", url: "https://www.passwordstore.org",
    one: "The standard Unix password manager: each password is an encrypted file.", replaces: "Google Password Manager",
    price: "Free", source: "Open source", platforms: "Linux, Mac, command line",
    tags: ["Open source", "Command line"], s: [5, 5, 5, 5, 5, 2],
    body: ["In Unix, a surprising number of problems get solved by putting something in a file and pointing a standard tool at it, and pass is that habit applied to passwords. It stores each password as a GPG-encrypted file in a folder, and you can sync the folder with git. It is tiny, old and easy to inspect, and it runs on Linux, Mac and the command line.",
      "pass scores a 5 on footprint, lock-in, self-direction, power and longevity.",
      "It lives on the command line, so Delivery is a 2 for most people. Phone and browser apps exist and are made by other volunteers.",
      "The passwords are a folder of encrypted files that you can sync, back up and inspect with tools you may already use."] },
  { slug: "linkwarden", name: "Linkwarden", cat: "collect", size: "M", scope: "tool", url: "https://linkwarden.app",
    one: "Save links and keep a copy of each page, in collections you control.", replaces: "Pinterest, Pocket",
    price: "Free to self-host, paid hosting", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable"], s: [3, 4, 4, 4, 3, 4],
    body: ["A librarian keeps a copy of a pamphlet in the stacks because the printer may close, and Linkwarden does that for web pages. Linkwarden saves bookmarks and also stores a copy of each page, so a link that dies later still opens. You organise links in collections and can share them. It is open source and works on the web and self-hosted.",
      "Linkwarden scores a 4 on lock-in, self-direction, power and delivery and a 3 on footprint and longevity.",
      "Self-hosting needs a server, and the hosted version is paid. It is a young project."] },
  { slug: "wallabag", name: "wallabag", cat: "collect", size: "M", scope: "tool", url: "https://wallabag.org",
    one: "Save articles to read later, without the tracking.", replaces: "Pocket, Instapaper",
    price: "Free to self-host, paid hosting", source: "Open source", platforms: "Web, Android, iOS",
    tags: ["Open source", "Self-hostable"], s: [3, 5, 4, 4, 4, 3],
    body: ["Tearing a recipe out of a magazine is the oldest form of read it later, and wallabag is the same gesture for web pages. wallabag saves the readable part of a web page so you can read it later on any device, and it exports your list in open formats. You can run it yourself for free or pay for hosting, and it works on the web, Android and iOS.",
      "wallabag scores a 5 on lock-in, a 4 on self-direction, power and longevity and a 3 on footprint and delivery.",
      "The interface is plain and not pretty, so Delivery is a 3."] },
  { slug: "simplex", name: "SimpleX Chat", cat: "talk", size: "M", scope: "system", url: "https://simplex.chat",
    one: "A messenger with no user IDs, not even a phone number.", replaces: "WhatsApp",
    price: "Free", source: "Open source", platforms: "Android, iOS, desktop",
    tags: ["Open source", "Encrypted"], s: [3, 3, 5, 4, 3, 3],
    body: ["SimpleX does not give anyone an identifier, so the servers cannot say who is talking to whom. Messages are end-to-end encrypted, and the apps and servers are open source on Android, iOS and desktop.",
      "SimpleX Chat scores a 5 on self-direction, a 4 on power and a 3 on footprint, lock-in, longevity and delivery.",
      "Your contacts have to be on it too, and the design takes some getting used to. Its privacy claims have had outside review."] },
  { slug: "briar", name: "Briar", cat: "talk", size: "M", scope: "tool", url: "https://briarproject.org",
    one: "A messenger that works with no internet, through Bluetooth, Wi-Fi or Tor.", replaces: "WhatsApp",
    price: "Free", source: "Open source", platforms: "Android",
    tags: ["Open source", "Peer to peer"], s: [4, 3, 5, 5, 3, 2],
    body: ["Passing a note along a row of classmates needs no teacher's help, and Briar lets phones pass messages the same way. Briar sends messages straight between phones, and over Tor when there is a connection, so there is no central server in the middle. It was built for activists and journalists and keeps working during outages. It is free, open source and runs on Android only.",
      "Briar scores a 5 on self-direction and power, a 4 on footprint, a 3 on lock-in and longevity and a 2 on delivery.",
      "Both people need the app open to talk, and Delivery is a 2."] },
  { slug: "bluesky", name: "Bluesky", cat: "social", size: "L", scope: "system", url: "https://bsky.app",
    one: "A social feed built on an open protocol, where you choose your feed.", replaces: "Instagram, X",
    price: "Free", source: "Open protocol, company-run apps", platforms: "Web, iOS, Android",
    tags: ["Open protocol", "Public benefit corp"], s: [2, 3, 3, 3, 3, 4],
    body: ["A radio dial lets you pick the station, and Bluesky's custom feeds are meant to work the same way. Bluesky runs on the AT Protocol, which in principle lets other servers and apps take part, and it lets you pick or build your own feed algorithm. It feels close to what people liked about early Twitter.",
      "Bluesky scores a 4 on delivery, a 3 on lock-in, self-direction, power and longevity and a 2 on footprint.",
      "Most of the activity still runs through the company's own servers, and the company is a public benefit corporation."] },
  { slug: "posteo", name: "Posteo", cat: "email", size: "S", scope: "system", url: "https://posteo.de",
    one: "Paid email from a Berlin company, with no ads and no tracking.", replaces: "Gmail",
    price: "From 1 euro a month", source: "Hosted service", platforms: "Web, any mail app",
    tags: ["Paid", "No ads", "Berlin"], s: [3, 4, 4, 3, 4, 4],
    body: ["A letterbox with your name on it is a simple thing, and Posteo is an email service that tries to stay that simple. Posteo is an independent email service in Berlin. A base mailbox costs 1 euro a month with 4 GB of storage, and the company says it has no ad partners, no tracking and no user profiling, and uses 100% green energy. It works with any mail app through IMAP and POP3, so you can leave when you want.",
      "Posteo scores a 4 on lock-in, self-direction, longevity and delivery and a 3 on footprint and power.",
      "You pay for it. Its privacy claims come from the company itself."] },
  { slug: "mojeek", name: "Mojeek", cat: "search", size: "S", scope: "tool", url: "https://www.mojeek.com",
    one: "A search engine with its own index and no tracking.", replaces: "Google Search",
    price: "Free", source: "Closed source", platforms: "Web",
    tags: ["No tracking", "Own index"], s: [3, 4, 4, 2, 4, 3],
    body: ["A bookshop that stocks its own choices in place of the best-seller list sells a different afternoon, and Mojeek is that bookshop for search. Mojeek is a small UK company that crawls the web itself instead of borrowing results from Google or Bing, and says it does not track searches. That gives you a different view of the web.",
      "Mojeek scores a 4 on lock-in, self-direction and longevity, a 3 on footprint and delivery and a 2 on power.",
      "Its index is much smaller than Google's, so rare queries return less, and the code is closed. Its claims come from the company."] },
  { slug: "marginalia", name: "Marginalia Search", cat: "search", size: "S", scope: "gadget", url: "https://marginalia-search.com",
    one: "A search engine for the small, personal and odd corners of the web.", replaces: "Google Search",
    price: "Free", source: "Open source", platforms: "Web",
    tags: ["Open source", "Small web"], s: [4, 5, 4, 4, 3, 2],
    body: ["Marginalia is a search engine made to find the blogs, personal sites and long texts that big engines bury under shopping pages and ads. One developer builds it, and it is open source and ad-free.",
      "Marginalia Search scores a 5 on lock-in, a 4 on footprint, self-direction and power, a 3 on longevity and a 2 on delivery.",
      "It is not made for finding a pizza place or a train time, and one person's project carries some risk for Longevity."] },
  { slug: "miniflux", name: "Miniflux", cat: "news", size: "S", scope: "tool", url: "https://miniflux.app",
    one: "A plain, fast feed reader you host yourself or pay a small fee to host.", replaces: "Google News",
    price: "Free to self-host, paid hosting", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable", "RSS"], s: [4, 5, 4, 4, 4, 3],
    body: ["Miniflux is a feed reader on a diet. It reads RSS and nothing else, with no recommendations and no clutter. It is open source, runs as a single small program on the web or your own server, and exports your subscriptions in the standard OPML format.",
      "Miniflux scores a 5 on lock-in, a 4 on footprint, self-direction, power and longevity and a 3 on delivery.",
      "It looks bare on purpose, so Delivery is a 3. Hosting is a paid option if you do not want to run it.",
      "Using it is a plain page of unread items from the sites you chose."] },
  { slug: "feedbin", name: "Feedbin", cat: "news", size: "S", scope: "tool", url: "https://feedbin.com",
    one: "A paid feed reader that also turns newsletters into feeds.", replaces: "Google News",
    price: "Paid subscription", source: "Open source", platforms: "Web, many apps",
    tags: ["Open source", "Paid", "RSS"], s: [3, 4, 4, 3, 4, 4],
    body: ["A postbox that gathers every newsletter and feed in one place is the dream of anyone with forty subscriptions, and Feedbin is a hosted version of it. Feedbin is a hosted RSS service that you pay for, so nobody has to sell ads against your reading. It can take newsletters into the same inbox, and many reader apps connect to it. Its code is published, so you have a way out if it ever goes away.",
      "Feedbin scores a 4 on lock-in, self-direction, longevity and delivery and a 3 on footprint and power.",
      "The paid plan is the business model."] },
  { slug: "newsboat", name: "Newsboat", cat: "news", size: "S", scope: "gadget", url: "https://newsboat.org",
    one: "An RSS reader that lives in your terminal.", replaces: "Google News",
    price: "Free", source: "Open source", platforms: "Linux, Mac, terminal",
    tags: ["Open source", "Command line", "RSS"], s: [5, 5, 5, 5, 4, 2],
    body: ["There is a certain pleasure in reading the news in a window that has no pictures in it. Newsboat reads RSS feeds in a terminal, with keyboard shortcuts and a text file for your subscriptions. It is tiny, it runs on Linux and Mac, and nothing leaves your machine except the feed requests.",
      "Newsboat scores a 5 on footprint, lock-in, self-direction and power, a 4 on longevity and a 2 on delivery.",
      "It is for people who live in a terminal, so Delivery is a 2 for everyone else.",
      "Subscriptions are a list in a text file, which you can edit with whatever you already edit text with."] },
  { slug: "firefox", name: "Firefox", cat: "browsers", size: "L", scope: "system", url: "https://www.firefox.com",
    one: "A full browser from a nonprofit foundation, on its own engine.", replaces: "Chrome, Edge",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Nonprofit"], s: [3, 4, 4, 3, 5, 5],
    body: ["The story of Firefox starts with Netscape, and in 1998 Netscape released its browser's code to the public. Today Firefox is open source and made by Mozilla, a nonprofit foundation, on an engine of its own, so the web does not run on a single browser engine. It syncs, it has strong privacy settings, and it works with nearly every site, on Windows, Mac, Linux, Android and iOS.",
      "Firefox scores a 5 on longevity and delivery, a 4 on lock-in and self-direction and a 3 on footprint and power. Delivery is a 5.",
      "Mozilla's browser business is a for-profit subsidiary of a nonprofit foundation, and according to Wikipedia Google paid about $585 million of Mozilla's $680 million revenue in 2024, so we left a 3 on Power for that tension.",
      "Check the current privacy settings after you install it, since defaults change."] },
  { slug: "tor-browser", name: "Tor Browser", cat: "browsers", size: "M", scope: "tool", url: "https://www.torproject.org/download/",
    one: "A browser that hides where you are by sending traffic through several relays.", replaces: "Chrome, Edge",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android",
    tags: ["Open source", "Nonprofit", "Privacy"], s: [3, 4, 5, 4, 4, 3],
    body: ["Suppose a letter reaches you through a chain of strangers, each knowing only who handed it over and who to give it to. Tor moves web traffic along a chain like that. Tor Browser sends your traffic through volunteer-run relays, so the sites you visit cannot see your address. The Tor Project, a nonprofit, makes it on top of Firefox, and it has long been used by people who need to stay unobserved. It runs on Windows, Mac, Linux and Android.",
      "Tor Browser scores a 5 on self-direction, a 4 on lock-in, power and longevity and a 3 on footprint and delivery.",
      "Pages load more slowly and some sites block it. It is a tool for specific needs."] },
  { slug: "librewolf", name: "LibreWolf", cat: "browsers", size: "S", scope: "tool", url: "https://librewolf.net",
    one: "Firefox with the tracking and telemetry removed and strict privacy on by default.", replaces: "Chrome, Edge",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Privacy"], s: [4, 5, 5, 4, 3, 3],
    body: ["Some people spend an evening switching off a browser's settings one by one, and LibreWolf is what you get when somebody does it for everyone. It is an independent, community-driven build of Firefox that aims to remove all telemetry, includes uBlock Origin and uses stricter defaults. It uses Firefox's engine, so most sites work, and it runs on Windows, Mac and Linux.",
      "LibreWolf scores a 5 on lock-in and self-direction, a 4 on footprint and power and a 3 on longevity and delivery.",
      "The strict defaults break some sites until you loosen them, and a small volunteer team keeps it up, so Longevity and Delivery are a 3 each.",
      "It feels like Firefox with the settings already tightened, and you loosen them site by site when something breaks."] },
  { slug: "mullvad-browser", name: "Mullvad Browser", cat: "browsers", size: "S", scope: "tool", url: "https://mullvad.net/en/browser",
    one: "A privacy browser made with the Tor Project, without the Tor network.", replaces: "Chrome, Edge",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Privacy"], s: [4, 5, 4, 4, 3, 3],
    body: ["Mullvad Browser tries to make you look exactly like every other user, an odd goal for software and a useful one for privacy. It comes from the Mullvad VPN company and the Tor Project, and it uses Tor Browser's methods for making every user look alike without sending traffic through the Tor network. That makes it faster, and it works with any VPN.",
      "Mullvad Browser scores a 5 on lock-in, a 4 on footprint, self-direction and power and a 3 on longevity and delivery.",
      "A company that sells a VPN makes it."] },
  { slug: "ladybird", name: "Ladybird", cat: "browsers", size: "S", scope: "tool", url: "https://ladybird.org",
    one: "A new browser built from scratch, on an engine that nobody else controls.", replaces: "Chrome, Edge",
    price: "Free", source: "Open source", platforms: "Linux and Mac (first alpha planned)",
    tags: ["Open source", "Early"], s: [4, 5, 5, 4, 3, 1],
    body: ["Building your own printing press when three presses already run the web sounds mad, and that is more or less the bet the Ladybird team is making with a browser engine. Ladybird is a team writing a browser engine from scratch, backed by a US 501(c)(3) nonprofit and funded by donations and sponsorships, with the aim of keeping the web from depending on just two or three engines. It is open source and has no tie to any ad business.",
      "Ladybird scores a 5 on lock-in and self-direction, a 4 on footprint and power, a 3 on longevity and a 1 on delivery.",
      "Its own site says the first alpha, for macOS and Linux and aimed at developers and early adopters, is still to come, and Windows support is not there yet. It is not ready for daily use, so the score rests on its design and plans."] },
  { slug: "f-droid", name: "F-Droid", cat: "apps", size: "M", scope: "system", url: "https://f-droid.org",
    one: "An Android app store with only free software, and labels for what each app does.", replaces: "Google Play",
    price: "Free", source: "Open source", platforms: "Android",
    tags: ["Open source", "Nonprofit"], s: [5, 5, 5, 4, 4, 3],
    body: ["Nobody buys a tin of soup without being able to turn it over and read the back, and F-Droid's idea is that apps should have to show theirs. It is an Android app store made by volunteers and funded by donations, and it lists only free and open source apps. It labels each app with anti-features such as Ads, Tracking and Non-Free Network Services, and it hides tracking apps by default, so you can see before you install.",
      "F-Droid scores a 5 on footprint, lock-in and self-direction, a 4 on power and longevity and a 3 on delivery.",
      "The catalogue is smaller than Google Play's and most big names are missing, so Delivery is a 3.",
      "Opening the store gives you a list of apps with their warnings printed on the front, and the ones that track you tucked out of sight until you ask."] },
  { slug: "obtainium", name: "Obtainium", cat: "apps", size: "S", scope: "gadget", url: "https://obtainium.imranr.dev",
    one: "Installs and updates Android apps directly from their makers' pages.", replaces: "Google Play",
    price: "Free", source: "Open source", platforms: "Android",
    tags: ["Open source", "No account"], s: [5, 5, 5, 5, 3, 3],
    body: ["Buying bread from the baker instead of the supermarket means one fewer middleman, and Obtainium does that for Android apps. It gets apps from where their developers publish them, such as GitHub, and keeps them updated, with no store in the middle and no account. It is licensed GPL-3.0 and is mostly the work of one maintainer on GitHub.",
      "Obtainium scores a 5 on footprint, lock-in, self-direction and power and a 3 on longevity and delivery.",
      "Some of its sources work by scraping websites, which can break, so Longevity and Delivery are a 3 each.",
      "You add the pages of the apps you want, and it watches them for new versions."] },
  { slug: "aurora-store", name: "Aurora Store", cat: "apps", size: "S", scope: "tool", url: "https://auroraoss.com",
    one: "A way into the Google Play catalogue without a Google account.", replaces: "Google Play",
    price: "Free", source: "Open source", platforms: "Android",
    tags: ["Open source", "No account"], s: [4, 4, 4, 3, 3, 4],
    body: ["Some shopkeepers let you browse through the window without stepping through the door, and Aurora Store is a window onto Google Play. Aurora Store describes itself as an unofficial free software client to Google Play, licensed GPL-3.0, and it runs on Android. It lets you get apps from the Play catalogue without the official app.",
      "Aurora Store scores a 4 on footprint, lock-in, self-direction and delivery and a 3 on power and longevity.",
      "It still depends on Google's catalogue and servers, so a change on Google's side can change how it works."] },
  { slug: "izzyondroid", name: "IzzyOnDroid", cat: "apps", size: "S", scope: "tool", url: "https://apt.izzysoft.de/fdroid/",
    one: "An F-Droid compatible repository with more open source apps.", replaces: "Google Play",
    price: "Free", source: "Open source apps", platforms: "Android",
    tags: ["Open source", "Repository"], s: [5, 5, 5, 4, 3, 3],
    body: ["IzzyOnDroid is a second shelf for F-Droid: a repository you add to it that serves around 1,400 more apps. They are official binaries built by the original developers, with extra screening.",
      "IzzyOnDroid scores a 5 on footprint, lock-in and self-direction, a 4 on power and a 3 on longevity and delivery.",
      "As far as we can tell it is run by one maintainer, so Longevity is a 3.",
      "You add it once to the store you already use, and its apps appear in the same list."] },
  { slug: "flathub", name: "Flathub", cat: "apps", size: "M", scope: "system", url: "https://flathub.org",
    one: "The main app store for Linux, built on the Flatpak format.", replaces: "Microsoft Store, Mac App Store",
    price: "Free", source: "Mostly open source", platforms: "Linux",
    tags: ["Open source", "Community"], s: [4, 4, 4, 4, 4, 4],
    body: ["On Linux, the same app used to need a different recipe for each distribution, and Flathub is the shared shop that ended that. It is a community-run app store for Linux that works across distributions, built on the Flatpak format, and each app's page shows the permissions it asks for.",
      "Flathub scores a 4 on footprint, lock-in, self-direction, power, longevity and delivery.",
      "Browsing it means a list of apps that all install the same way, each with its permissions on the page."] },
  { slug: "vlc", name: "VLC", cat: "video", size: "M", scope: "tool", url: "https://www.videolan.org/vlc/",
    one: "The cone-shaped player that plays almost any file, with no ads or account.", replaces: "Windows Media Player, streaming apps",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS and more",
    tags: ["Open source", "Nonprofit", "No account"], s: [5, 5, 5, 4, 5, 5],
    body: ["The traffic cone on VLC's icon is a leftover from student life: it refers to cones collected by the networking students' association at École Centrale Paris, where the project began in 1996 as a French academic effort, and the cone survived a redraw in 2005 and is still there. VLC plays nearly every video and audio format on nearly every kind of device, it is open source, a nonprofit has made it since the early 2000s, and it has no ads, no account and no tracking.",
      "VLC scores a 5 on footprint, lock-in, self-direction, longevity and delivery, and there is nothing to install except the player and nothing to pay. What it asks of you is some patience with how it looks, because the design looks dated, and that is the only real complaint we found.",
      "Power is a 4 because a small group steers VLC, so decisions about where it goes next rest with a few people.",
      "Owning it is about as uneventful as software gets. You install it once, open whatever odd file a friend or a camera handed you, and it plays, with no ad in the way and no prompt to make an account."] },
  { slug: "jellyfin", name: "Jellyfin", cat: "video", size: "M", scope: "system", url: "https://jellyfin.org",
    one: "A media server for your own films, shows and music.", replaces: "Netflix, Plex",
    price: "Free", source: "Open source", platforms: "Server, any device",
    tags: ["Open source", "Self-hostable"], s: [3, 5, 5, 5, 4, 3],
    body: ["Jellyfin is a video rental shop where the only customer is you and the shelf is your own collection. It streams the video and music you own to any device in your home, or beyond it, from a server you run, and it is a volunteer project that is free and has no tracking.",
      "Jellyfin scores a 5 on lock-in, self-direction and power, a 4 on longevity and a 3 on footprint and delivery.",
      "You need your own files and a computer to host them, so it is for people who already have a library, and Delivery is a 3.",
      "Your own films and music become a home catalogue that any screen in the house can play from."] },
  { slug: "navidrome", name: "Navidrome", cat: "music", size: "S", scope: "tool", url: "https://www.navidrome.org",
    one: "Your own music library, streamed to your phone from your server.", replaces: "Spotify",
    price: "Free", source: "Open source", platforms: "Server, any device",
    tags: ["Open source", "Self-hostable"], s: [4, 5, 5, 5, 4, 3],
    body: ["Plenty of people still have a box of CDs in the attic and a drive of ripped music that streaming never asked about. Navidrome serves your own music files to apps on any device, with playlists and search, from a small program on a computer you own. It speaks a common protocol, so many apps work with it.",
      "Navidrome scores a 5 on lock-in, self-direction and power, a 4 on footprint and longevity and a 3 on delivery.",
      "You need the music, which means buying or ripping it, and setup takes some comfort with servers, so Delivery is a 3.",
      "Your own collection travels in your pocket, played by whichever app you prefer, from a server in your own house."] },
  { slug: "mpv", name: "mpv", cat: "video", size: "S", scope: "gadget", url: "https://mpv.io",
    one: "A minimal video player controlled by a config file and keys.", replaces: "Streaming players",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Minimal"], s: [5, 5, 5, 5, 5, 2],
    body: ["Suppose a video player opened and showed you the video and nothing else. mpv is that player: it plays almost anything in a bare window, and you shape it with a text file and keystrokes. It runs on Windows, Mac and Linux, it is light and open source, and it has no account or tracking.",
      "mpv scores a 5 on footprint, lock-in, self-direction, power and longevity.",
      "The bare window and the config file make it a poor fit for people who want buttons, and Delivery is a 2.",
      "After a while you have a config file tuned to your taste, and your hands stay on the keyboard, which does the work the buttons would do elsewhere."] },
  { slug: "funkwhale", name: "Funkwhale", cat: "music", size: "S", scope: "tool", url: "https://funkwhale.audio",
    one: "A federated audio platform where communities host their own music.", replaces: "Spotify, SoundCloud",
    price: "Free", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Federated"], s: [3, 5, 5, 4, 3, 2],
    body: ["Funkwhale has a lot in common with a community radio station, the kind run by volunteers and linked to others across the country. It lets people and groups run servers for music, podcasts and radio, and lets servers talk to each other so you can follow and share across them. The Funkwhale Collective, a nonprofit, maintains it, with funding from the NLnet Foundation.",
      "Funkwhale scores a 5 on lock-in and self-direction, a 4 on power, a 3 on footprint and longevity and a 2 on delivery."
    ] },
  { slug: "home-assistant", name: "Home Assistant", cat: "home", size: "M", scope: "system", url: "https://www.home-assistant.io",
    one: "Runs your smart home on your own hardware, with local control.", replaces: "Google Home, Alexa",
    price: "Free", source: "Open source", platforms: "Server, Android, iOS",
    tags: ["Open source", "Local", "Nonprofit"], s: [3, 5, 5, 5, 5, 3],
    body: ["Anyone with a smart bulb knows the moment the app says it cannot reach the cloud while the bulb sits there in the same room. Home Assistant runs the automations in your own house, so lights still turn on when the internet goes down. It connects thousands of kinds of devices, it is open source, and it comes from the Open Home Foundation, which describes itself as a nonprofit dedicated to keeping smart home technology private, secure and open. It runs on a server, with apps for Android and iOS.",
      "Home Assistant scores a 5 on lock-in, self-direction, power and longevity and a 3 on footprint and delivery.",
      "It has a real learning curve, and you need a small computer to run it, so Delivery is a 3.",
      "The house runs on a box you own, and the lights still come on when the router is off."] },
  { slug: "esphome", name: "ESPHome", cat: "home", size: "S", scope: "tool", url: "https://esphome.io",
    one: "Turns cheap chips into smart home devices that you program yourself.", replaces: "Smart plugs and sensors",
    price: "Free", source: "Open source", platforms: "Chips, Home Assistant",
    tags: ["Open source", "DIY"], s: [5, 5, 5, 5, 4, 3],
    body: ["Wallace's house in The Wrong Trousers runs on a morning routine of contraptions he built himself, which tip him out of bed and put breakfast in front of him, and nobody ever suggests he needed a subscription for any of it. ESPHome lets ordinary people have a house like that, with cheaper chips than Wallace ever had and, with luck, no penguin moving into the spare room. You take inexpensive chips, describe what you want in a short config file or in a visual Device Builder, and end up with sensors and switches that work locally, without going through a vendor's cloud. It comes from the same foundation as Home Assistant.",
      "The devices are yours and the software is free and open source, and footprint, lock-in, self-direction and power all score a 5, with longevity a point lower at 4.",
      "What it asks of you is hands-on work. You still handle some hardware yourself, so Delivery is a 3, and anyone hoping for a boxed product that works on the first evening will find a project instead.",
      "The result is a sensor on the shelf that talks to your own hub and does not need anybody's servers to be switched on."] },
  { slug: "zigbee2mqtt", name: "Zigbee2MQTT", cat: "home", size: "S", scope: "tool", url: "https://www.zigbee2mqtt.io",
    one: "Frees Zigbee devices from their makers' hubs and apps.", replaces: "Vendor hubs and apps",
    price: "Free", source: "Open source", platforms: "Server, USB adapter",
    tags: ["Open source", "Local"], s: [4, 5, 5, 5, 4, 2],
    body: ["A drawer in many houses holds a separate hub for each brand of smart bulb. Zigbee2MQTT lets lights, sensors and switches from many brands talk to one adapter on your own computer, with no hub from each maker, and the devices and data stay in your home.",
      "Zigbee2MQTT scores a 5 on lock-in, self-direction and power, a 4 on footprint and longevity and a 2 on delivery.",
      "You will need an adapter and some tinkering, so Delivery is a 2.",
      "The result is one adapter in one computer that every brand of bulb talks to."] },
  { slug: "pi-hole", name: "Pi-hole", cat: "home", size: "S", scope: "tool", url: "https://pi-hole.net",
    one: "Blocks ads and trackers for every device on your network.", replaces: "Network-wide ad and tracker blocking",
    price: "Free", source: "Open source", platforms: "Small server, router",
    tags: ["Open source", "Self-hostable"], s: [4, 5, 5, 4, 5, 3],
    body: ["Think of a doorman who checks every visitor against a list of known pests before they reach the house. Pi-hole answers your home network's name lookups and refuses the ones that lead to known ad and tracking servers, so every device on the network benefits without installing anything. It runs on a small server or a router.",
      "Pi-hole scores a 5 on lock-in, self-direction and longevity, a 4 on footprint and power and a 3 on delivery.",
      "It can break some sites and needs a small always-on computer, so Delivery is a 3.",
      "Once it is running, the ads stop arriving on every device in the house, including the ones that cannot run an ad blocker."] },
  { slug: "openhab", name: "openHAB", cat: "home", size: "M", scope: "system", url: "https://www.openhab.org",
    one: "Home automation that works with many brands and runs locally.", replaces: "Google Home, Alexa",
    price: "Free", source: "Open source", platforms: "Server",
    tags: ["Open source", "Local", "Nonprofit"], s: [3, 5, 5, 5, 5, 3],
    body: ["Houses with lights, locks and heaters from different shops end up speaking different languages, and openHAB is the interpreter. openHAB is an open source home automation project, licensed EPL-2.0, that works with a large range of devices and runs on your own computer.",
      "openHAB scores a 5 on lock-in, self-direction, power and longevity and a 3 on footprint and delivery.",
      "Its setup is closer to a project than a product, so Delivery is a 3.",
      "The automation runs on a computer of your own, with no company between you and the lights."] },
  { slug: "libreoffice", name: "LibreOffice", cat: "office", size: "L", scope: "system", url: "https://www.libreoffice.org",
    one: "A full office suite for documents, spreadsheets and slides, from a foundation.", replaces: "Microsoft 365, Google Docs",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Nonprofit", "Open formats"], s: [3, 5, 4, 4, 5, 4],
    body: ["Most of us have a document somewhere that no program we own can open any more. LibreOffice writes, calculates and presents, and it saves in the open ODF format that any other program can read. The Document Foundation, a nonprofit, looks after it, it is free, and it runs on Windows, Mac and Linux.",
      "LibreOffice scores a 5 on lock-in and longevity, a 4 on self-direction, power and delivery and a 3 on footprint.",
      "It opens Microsoft files, though complex layouts can shift, and the interface looks older than Word's, so Delivery is a 4.",
      "A letter written in it today is a file that other programs can read, whichever office suite you end up using."] },
  { slug: "onlyoffice", name: "ONLYOFFICE", cat: "office", size: "M", scope: "system", url: "https://www.onlyoffice.com",
    one: "An office suite that looks like Microsoft's and works in the browser.", replaces: "Microsoft 365, Google Docs",
    price: "Free to self-host, paid plans", source: "Open source Community Edition (AGPL)", platforms: "Web, desktop, mobile",
    tags: ["Open source", "Self-hostable"], s: [3, 4, 4, 3, 4, 4],
    body: ["A translator who reads Microsoft's file formats fluently makes moving between offices painless, and ONLYOFFICE is built around being that translator. ONLYOFFICE handles Microsoft formats very well, and you can run the editors on your own server or use the desktop and mobile apps. The free Community Edition is AGPL-3.0 and recommended for up to about 20 users.",
      "ONLYOFFICE scores a 4 on lock-in, self-direction, longevity and delivery and a 3 on footprint and power.",
      "The Enterprise and Developer editions are proprietary, so Power is a 3."] },
  { slug: "collabora-online", name: "Collabora Online", cat: "office", size: "M", scope: "system", url: "https://www.collaboraonline.com",
    one: "LibreOffice in the browser, with real-time editing.", replaces: "Google Docs, Microsoft 365",
    price: "Free to self-host, paid support", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable"], s: [3, 5, 4, 3, 4, 3],
    body: ["Writing a letter together at one table takes one copy and several pens, and that is what Collabora Online does for documents. Collabora Online puts LibreOffice in a web page so several people can edit one document at once, and it plugs into Nextcloud. It is open source, and Collabora Productivity, the company behind it, sells support. It is free to self-host.",
      "Collabora Online scores a 5 on lock-in, a 4 on self-direction and longevity and a 3 on footprint, power and delivery.",
      "Setup takes a server and some care."] },
  { slug: "etherpad", name: "Etherpad", cat: "office", size: "S", scope: "tool", url: "https://etherpad.org",
    one: "A simple shared text page that several people can edit at once.", replaces: "Google Docs",
    price: "Free", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable"], s: [4, 5, 4, 4, 3, 3],
    body: ["Etherpad is the plain text page where everybody types at once and each author gets a colour, so a meeting's notes end up looking like a box of crayons. It is licensed Apache 2.0, sends no telemetry and has data export built in, and anyone can run a copy.",
      "Etherpad scores a 5 on lock-in, a 4 on footprint, self-direction and power and a 3 on longevity and delivery.",
      "It does text and not much else, and a small volunteer team runs it and is looking for more maintainers."] },
  { slug: "gnumeric", name: "Gnumeric", cat: "spreadsheets", size: "S", scope: "gadget", url: "http://www.gnumeric.org",
    one: "A fast, precise spreadsheet from the GNOME project.", replaces: "Excel, Google Sheets",
    price: "Free", source: "Open source", platforms: "Linux, Windows",
    tags: ["Open source", "Spreadsheet"], s: [5, 5, 5, 4, 4, 3],
    body: ["The story goes that before John Glenn's orbital flight in 1962, with the flight calculations done by computer, he asked for the mathematician Katherine Johnson to check the numbers by hand, a tale told in the book and film Hidden Figures. Gnumeric is a spreadsheet for people who care about that kind of trust. It is a lean spreadsheet from the GNOME project that opens large files quickly and has a good reputation for accurate calculations, it is open source, and it saves in standard formats. It runs on Linux and Windows.",
      "Gnumeric scores a 5 on footprint, lock-in and self-direction, a 4 on power and longevity and a 3 on delivery.",
      "Its site lists releases in March 2025, February 2026 and September 2026, so it is still maintained, though the pace is slow, and it is licensed GPL v2 or v3.",
      "Big files open without a long wait, and they save in formats other programs can read."] },
  { slug: "tiddlywiki", name: "TiddlyWiki", cat: "notes", size: "S", scope: "gadget", url: "https://tiddlywiki.com",
    one: "A whole notebook inside one HTML file that you own forever.", replaces: "Notion, OneNote",
    price: "Free", source: "Open source", platforms: "Any browser",
    tags: ["Open source", "Single file"], s: [5, 5, 5, 5, 5, 3],
    body: ["Leonard in Memento cannot make new memories, so he runs his life on Polaroids, scribbled notes and tattoos, and much of the film's tension comes from not knowing who wrote the notes he is trusting. TiddlyWiki is that system with the worry taken out: all of your notes in a single HTML file that you open in any browser, written by you and kept wherever you keep it, where they never depend on a company. It is open source and has been maintained since 2004.",
      "Leonard's system had one copy of everything, and a file can be copied, backed up and handed to someone else like any other. TiddlyWiki scores a 5 on footprint, lock-in, self-direction, power and longevity. The cost is learning: it looks unusual and takes some getting used to, so expect to spend a little time finding out how it likes to be used.",
      "Saving is the other thing it asks of you. Saving the file takes a little extra effort in some browsers, and Delivery is a 3 partly for that reason.",
      "You keep the one file the way you keep any document, copy it wherever you want a backup, and open it in whatever browser you happen to have."] },
  { slug: "anki", name: "Anki", cat: "collect", size: "M", scope: "tool", url: "https://apps.ankiweb.net",
    one: "Flashcards that use spaced repetition to help you remember.", replaces: "Quizlet",
    price: "Free on desktop, paid on iOS", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Open source", "Free"], s: [4, 5, 5, 4, 5, 4],
    body: ["Most people have crammed for something and found it gone a month later, and in the 1970s a German science journalist named Sebastian Leitner devised a method for that: a box of index cards divided into compartments, where a card you remembered moved forward to a compartment you checked less often and a card you missed went back to the start. Anki gives that idea a computer to do the sorting. It shows you each card just before you would forget it, and it has become a standard tool for learning languages, medicine and much else. It is open source, it runs on Windows, Mac, Linux, Android and iOS, and your decks are files you can move.",
      "Decks are files, so you can carry them somewhere else, and Anki scores a 5 on lock-in, self-direction and longevity and a 4 on footprint and power. What it asks of you is some tolerance for a plain look, since the interface is not pretty.",
      "Money enters in one place. The desktop version is free and the iOS app is paid, and the payment helps fund the project, so anyone who studies on an iPhone should expect to buy the app. Together with the plain look, that leaves Delivery at 4.",
      "A deck is a file, so a language you have been drilling for a year can come along when you change computers, and the daily routine is short: open it, answer what it shows you, and leave the scheduling to it."] },
  { slug: "datasette", name: "Datasette", cat: "collect", size: "S", scope: "tool", url: "https://datasette.io",
    one: "Turns a database file into a browsable, shareable website.", replaces: "Airtable",
    price: "Free", source: "Open source", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable"], s: [4, 5, 5, 5, 4, 3],
    body: ["Somewhere in most organisations there is a spreadsheet with tens of thousands of rows that only one person knows how to search. Datasette takes a SQLite file and gives you a page where anyone can search, filter and export the data. It is licensed Apache 2.0, easy to run on a small server, and we installed it and served a test database to check.",
      "Datasette scores a 5 on lock-in, self-direction and power and a 4 on footprint and longevity.",
      "You need a database to start with, so Delivery is a 3, and the stable release is still 0.65 while 1.0 is in alpha, so expect some change ahead.",
      "Once the file is on a small server, the answer to where a number came from is a link anyone can click."] },
  { slug: "kodi", name: "Kodi", cat: "video", size: "M", scope: "system", url: "https://kodi.tv",
    one: "A media centre for your TV that plays your own films, shows and music.", replaces: "Netflix, streaming boxes",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux, Android, iOS, tvOS",
    tags: ["Open source", "Nonprofit"], s: [3, 5, 5, 4, 5, 3],
    body: ["Nobody wants to use a mouse from the sofa, and Kodi is made for the remote in your hand. It turns a computer or small box into a media centre for the video and music you own, with a screen designed for a TV. The Kodi Foundation, a US nonprofit, looks after it, it has been going for many years, and it runs on Windows, Mac, Linux, Android, iOS and tvOS.",
      "Kodi scores a 5 on lock-in, self-direction and longevity, a 4 on power and a 3 on footprint and delivery.",
      "Kodi supplies no content of its own, and its add-ons come from many third parties, so you need to choose them carefully. Setup takes patience, and Delivery is a 3.",
      "The living-room screen shows your own library, along with whichever add-ons you chose."] },
  { slug: "newpipe", name: "NewPipe", cat: "video", size: "S", scope: "tool", url: "https://newpipe.net",
    one: "A lightweight Android app for watching YouTube without an account or ads.", replaces: "YouTube",
    price: "Free", source: "Open source", platforms: "Android",
    tags: ["Open source", "No account"], s: [4, 5, 5, 5, 3, 3],
    body: ["A phone with no Google services on it still sometimes wants to watch a video. NewPipe lets you search and watch YouTube videos with no Google account, no ads and no Google services on the phone. Subscriptions are stored on your device, and it can play audio in the background and download videos. It runs on Android.",
      "NewPipe scores a 5 on lock-in, self-direction and power, a 4 on footprint and a 3 on longevity and delivery.",
      "It is licensed GPL-3.0 and marked beta on its own page. For YouTube it parses the website or uses an internal interface, so a change on YouTube's side can break it until it is updated. It is not on Google Play, so you install it from F-Droid or from its own releases.",
      "Your subscriptions list stays on the phone, and videos can be played in the background or saved."] },
  { slug: "freetube", name: "FreeTube", cat: "video", size: "S", scope: "tool", url: "https://freetubeapp.io",
    one: "A desktop app for watching YouTube without an account.", replaces: "YouTube",
    price: "Free", source: "Open source", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "No account"], s: [4, 5, 5, 5, 3, 3],
    body: ["The video shop used to know everything you had ever rented, and FreeTube is what happens when that record stays in your own wallet. It is a desktop YouTube viewer that keeps your subscriptions, history and playlists on your own computer instead of in a Google account. It is open source, has no ads of its own, is licensed AGPL-3.0, and runs on Windows, Mac and Linux.",
      "FreeTube scores a 5 on lock-in, self-direction and power, a 4 on footprint and a 3 on longevity and delivery.",
      "It describes itself as beta, and it does not use YouTube's official APIs, which means it can break after changes, so Longevity and Delivery are a 3 each.",
      "The subscriptions list stays on your own machine."] },
  { slug: "strawberry", name: "Strawberry", cat: "music", size: "S", scope: "tool", url: "https://www.strawberrymusicplayer.org",
    one: "A music player and library organiser for large collections of files.", replaces: "Spotify, iTunes",
    price: "Free", source: "Open source", platforms: "Linux (Windows and Mac builds go to sponsors)",
    tags: ["Open source", "Local files"], s: [4, 5, 5, 5, 3, 3],
    body: ["A big music collection kept in ordinary folders will outlast any player you use on it, and Strawberry is built for that kind of collection. It plays and organises music you own, with tags, playlists, smart lists and an equaliser, and it reads nearly every audio format. It began in 2018 as a fork of Clementine, it is GPL-3.0, and it also plays internet radio and Subsonic-compatible servers.",
      "Strawberry scores a 5 on lock-in, self-direction and power, a 4 on footprint and a 3 on longevity and delivery.",
      "The official Windows and Mac releases are currently limited to sponsors, so Delivery is a 3 for most people. On Linux it is free like everything else here.",
      "Your library stays in the folders you already have, and the player is the part you can swap."] },
  { slug: "mopidy", name: "Mopidy", cat: "music", size: "S", scope: "tool", url: "https://mopidy.com",
    one: "A music server you can control from your phone, with extensions for many sources.", replaces: "Spotify Connect",
    price: "Free", source: "Open source", platforms: "Linux, Mac, server",
    tags: ["Open source", "Extensible"], s: [4, 5, 5, 5, 4, 2],
    body: ["Somewhere there ought to be a jukebox that will play any record from any shop in town, and Mopidy is a decent attempt at building one. It is a music server for people who enjoy the setting up as much as the listening. It runs on a computer and plays music from your files, internet radio and other sources through extensions, and you control it from a web page or phone app. It is open source and runs on Linux and Mac, or on a server.",
      "Mopidy scores a 5 on lock-in, self-direction and power, a 4 on footprint and longevity and a 2 on delivery.",
      "It is aimed at people who like to set things up, so Delivery is a 2.",
      "The house gets a music box with as many sources plugged into it as you have patience for."] },
  { slug: "ampache", name: "Ampache", cat: "music", size: "M", scope: "tool", url: "https://ampache.org",
    one: "A web app that streams your own music collection to any device.", replaces: "Spotify",
    price: "Free", source: "Open source", platforms: "Web, server",
    tags: ["Open source", "Self-hostable"], s: [3, 5, 5, 5, 4, 3],
    body: ["Fonzie on Happy Days could start a jukebox with a thump of his fist, and Ampache is a jukebox that asks for a little more than that. It has served personal music libraries from a web page for more than ten years, it is licensed AGPL-3.0, and the music stays on your server. Third-party apps connect through a Jellyfin-compatible interface.",
      "Ampache scores a 5 on lock-in, self-direction and power, a 4 on longevity and a 3 on footprint and delivery.",
      "You need a web server, PHP and a database, as well as your own files, so Delivery is a 3.",
      "It is a jukebox in a corner of the house that you built yourself, and keep running."] },
  { slug: "ai-horde", name: "AI Horde", cat: "ai-images", size: "S", scope: "system", url: "https://aihorde.net",
    one: "Free image generation in your browser, powered by volunteers who lend their spare graphics cards.", replaces: "Midjourney, DALL-E, Adobe Firefly",
    price: "Free", source: "Open source (AGPL-3.0)", platforms: "Web",
    tags: ["Open source", "Free", "No account", "Volunteer-run"], s: [4,4,4,5,3,3],
    body: ["Most of us have a graphics card that sits idle for twenty-three hours a day, and AI Horde puts it to work for strangers. Volunteers run worker programs on their own computers, and anyone can send them a prompt from a web page with nothing to install. A volunteer-run non-profit called Haidra operates it, the code is AGPL-3.0, and it lives on donations and a grant from NLnet.",
      "AI Horde scores a 5 on power, a 4 on footprint, lock-in and self-direction and a 3 on longevity and delivery.",
      "You can use the shared anonymous key with no sign-up, though anonymous requests wait at the back of the queue. Priority comes from kudos, a points system the project says can never be bought or sold, so the way to move up is to lend your own graphics card. You get the models the volunteers choose to host, and capacity depends on who turns up."] },
  { slug: "fooocus", name: "Fooocus", cat: "ai-images", size: "S", scope: "tool", url: "https://github.com/lllyasviel/Fooocus",
    one: "Image generation on your own computer that works from a prompt, with very few settings to learn.", replaces: "Midjourney, DALL-E",
    price: "Free", source: "Open source (GPL-3.0)", platforms: "Windows, Linux, Mac (Apple silicon)",
    tags: ["Open source", "Free", "No account", "Works offline", "Needs a GPU"], s: [3,5,5,4,2,4],
    body: ["Fooocus is for people who want to type a sentence and get a picture without learning a hundred dials. It is built on Stable Diffusion XL, aims to feel like Midjourney without the subscription, and handles the settings for you. It runs on your own machine and, after the first launch downloads its default models, works with no connection. The stated minimum is 4 GB of Nvidia graphics memory and 8 GB of system memory, which is light for this category.",
      "Fooocus scores a 5 on lock-in and self-direction, a 4 on power and delivery, a 3 on footprint and a 2 on longevity.",
      "It is free, GPL-3.0 and asks for no account. The project says it is in limited long-term support, with bug fixes only and no newer model designs planned, so it is a finished tool and Longevity is a 2. If you share it over a network with the listen or share options, the interface has no password by default, so leave those off."] },
  { slug: "invokeai", name: "InvokeAI", cat: "ai-images", size: "M", scope: "system", url: "https://invoke.ai",
    one: "A friendly image studio with a canvas, a gallery and node workflows, running on your own computer.", replaces: "Midjourney, Adobe Firefly",
    price: "Free", source: "Open source (Apache-2.0)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "Works offline", "Needs a GPU"], s: [2,4,4,4,3,4],
    body: ["A darkroom is a room built for working on one picture at a time, and InvokeAI aims to be that room for generated images. InvokeAI is for people who want to work on an image and not wire up a pipeline. It has a unified canvas for inpainting and outpainting, a gallery, and node workflows when you need them, all served from a local web page on your own machine. The code is Apache-2.0.",
      "InvokeAI scores a 4 on lock-in, self-direction, power and delivery, a 3 on longevity and a 2 on footprint.",
      "A seed round in 2023 backed a company around it, and by mid-2026 a release note described the corporate backer as having exited, with a large release built by more than thirty unpaid volunteers. The software still works and the licence protects you, but nobody can say how quickly it will keep up with new models. A few supported models, such as GPT Image, are API only and need a network connection."] },
  { slug: "draw-things", name: "Draw Things", cat: "ai-images", size: "S", scope: "tool", url: "https://drawthings.ai",
    one: "Image generation that runs entirely on your iPhone, iPad or Mac, with no connection needed.", replaces: "Midjourney, DALL-E",
    price: "Free; optional in-app purchases", source: "Partly open (engine GPL-3.0, app closed)", platforms: "iPhone, iPad, Mac, Vision Pro",
    tags: ["Free", "No account", "Works offline", "Apple only"], s: [4,3,4,3,3,4],
    body: ["A pocket sketchbook goes where you go, and Draw Things packs an image studio into the same pocket. Draw Things puts the image studio on a phone. The App Store listing says it can run 100 percent offline, with prompts and images staying on the device, and it handles text to image, inpainting, outpainting, ControlNet and on-device LoRA training. You can import community-made models and LoRAs, so you are not tied to a single model.",
      "Draw Things scores a 4 on footprint, self-direction and delivery and a 3 on lock-in, power and longevity.",
      "The model code and samplers are public under GPL-3.0, but the app is built from a private repository, and it runs on Apple hardware only. The app is free with optional purchases for a paid tier and cloud compute boosts, and the listing says it collects purchase history, user content and an identifier for app functionality."] },
  { slug: "handy", name: "Handy", cat: "dictation", size: "S", scope: "tool", url: "https://github.com/cjpais/handy",
    one: "Press a shortcut, speak, and the words appear in whatever app you are using, transcribed on your own computer.", replaces: "Otter.ai, cloud voice typing",
    price: "Free", source: "Open source (MIT)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Free", "Works offline"], s: [4,5,4,4,3,4],
    body: ["Anyone who has dictated a message to a phone and watched “meet at six” come back as something unprintable knows that speech to text is mostly a question of whose computer is listening. Handy runs the listening on yours. You press a shortcut, speak, and the text is pasted into whatever app is in front of you, using Whisper or Parakeet V3 models that run locally. The project calls itself completely offline and says your voice stays on your computer.",
      "Handy scores a 5 on lock-in, a 4 on footprint, self-direction, power and delivery and a 3 on longevity.",
      "One developer makes it, with four sponsors listed on the project page. The code is MIT licensed, but the Handy name and logo are not open source, so forks have to use their own branding. Models download over the network the first time, and the project offers a manual install for locked-down networks."] },
  { slug: "buzz", name: "Buzz", cat: "dictation", size: "S", scope: "tool", url: "https://github.com/chidiwilliams/buzz",
    one: "Transcribe and translate recordings on your own computer, with exports to subtitle formats.", replaces: "Otter.ai, cloud transcription",
    price: "No price listed; open source", source: "Open source (MIT)", platforms: "Mac (Apple silicon), Windows, Linux",
    tags: ["Open source", "Works offline"], s: [3,5,4,4,3,4],
    body: ["A recorded interview is an hour of somebody's voice and a long evening of typing it up, and Buzz exists to shorten the evening. You drop in an audio or video file, a YouTube link or the live microphone, and it transcribes on your own computer, with speaker identification, translation and exports to TXT, SRT and VTT. It is MIT licensed and says it works offline.",
      "Buzz scores a 5 on lock-in, a 4 on self-direction, power and delivery and a 3 on footprint and longevity.",
      "Macs need Apple silicon now, since the last version for Intel Macs is 1.4.5, and the Windows installer is unsigned, so expect a warning. One person's repository holds it."] },
  { slug: "vibe", name: "Vibe", cat: "dictation", size: "S", scope: "tool", url: "https://github.com/thewh1teagle/vibe",
    one: "Local audio and video transcription with batch jobs, speaker labels and a long list of export formats.", replaces: "Otter.ai, cloud transcription",
    price: "No price listed; open source", source: "Open source (MIT)", platforms: "Mac, Windows, Linux",
    tags: ["Open source", "Works offline"], s: [4,5,4,4,3,4],
    body: ["Transcribing a pile of recordings is the kind of job that gets people to sign up for a subscription they then forget to cancel. Vibe does it locally. It handles audio and video in almost every language with Whisper, Nemotron 3.5 and Parakeet TDT v3 models, runs batches, labels speakers and exports to SRT, VTT, TXT, HTML, PDF, JSON and DOCX. It is MIT licensed and runs on Mac, Windows and Linux.",
      "Vibe scores a 5 on lock-in, a 4 on footprint, self-direction, power and delivery and a 3 on longevity.",
      "The project says fully offline transcription, with no data ever leaving your device. The same list mentions summaries through the Claude API, transcribing from YouTube and automatic updates, so read the offline claim as covering the transcription itself. A single developer runs the project."] },
  { slug: "speech-note", name: "Speech Note", cat: "dictation", size: "S", scope: "tool", url: "https://github.com/mkiol/dsnote",
    one: "Notes you dictate, read aloud and translate, all processed on a Linux desktop with no network connection.", replaces: "Otter.ai, cloud dictation",
    price: "Free; donations welcome", source: "Open source (MPL 2.0)", platforms: "Linux, Sailfish OS",
    tags: ["Open source", "Free", "Works offline"], s: [4,5,4,4,3,3],
    body: ["Most dictation tools do one job and Speech Note does three. It turns speech into text, text into speech and one language into another, using engines such as Vosk, Whisper.cpp, Piper, Kokoro and Bergamot, and it says all of that processing happens entirely offline on your computer. It can insert dictated text into the active window, though on Wayland that needs ydotool, and it writes subtitles in SRT format.",
      "Speech Note scores a 5 on lock-in, a 4 on footprint, self-direction and power and a 3 on longevity and delivery.",
      "It runs on Linux desktops and Sailfish OS only, so Delivery is a 3. Models have to be downloaded before you use them, so do that before the flight. One developer makes it and asks for donations through Ko-fi or Liberapay, and the code is under the Mozilla Public Licence 2.0."] },
  { slug: "voiceink", name: "VoiceInk", cat: "dictation", size: "S", scope: "tool", url: "https://github.com/beingpax/VoiceInk",
    one: "A Mac dictation app with local models, free to build from source and paid if you want the ready-made download.", replaces: "Superwhisper, Wispr Flow",
    price: "Free trial, then paid; source is free to build", source: "Open source (GPL-3.0)", platforms: "Mac (macOS 14.4 or later)",
    tags: ["Open source", "Paid app", "Mac only"], s: [3,4,4,3,3,4],
    body: ["VoiceInk is the one in this group where the money question is out in the open. The source is GPL-3.0 and anyone can build it, and the author sells the ready-made download, with a free trial first, saying purchases pay for full-time work on the project. It runs on macOS 14.4 or later and says its local models process everything offline.",
      "VoiceInk scores a 4 on lock-in, self-direction and delivery and a 3 on footprint, power and longevity.",
      "It is Mac only, and a paid download for a program you could compile yourself is a fair arrangement that still puts a price on convenience. One developer built it over five months before opening the source."] },
  { slug: "firefox-translations", name: "Firefox Translations", cat: "translate", size: "M", scope: "tool", url: "https://support.mozilla.org/en-US/kb/website-translation",
    one: "Translate web pages inside Firefox, with the language packs and the work all on your own device.", replaces: "Google Translate, Chrome and Edge page translation",
    price: "Free", source: "Open source, built into Firefox", platforms: "Firefox on desktop, Android and iOS",
    tags: ["Open source", "Free", "Works offline"], s: [4,5,4,3,4,3],
    body: ["Most of us have a tab open in a language we read slowly, and Firefox translates it without sending the text anywhere. Translation happens entirely on your device, the language packs are a few megabytes each and download when you first need them, and once installed they work with no internet connection. Mozilla's support page contrasts this with Chrome and Edge, and says they send text to Google or Microsoft servers in the cloud for translation.",
      "Firefox Translations scores a 5 on lock-in, a 4 on footprint, self-direction and longevity and a 3 on power and delivery.",
      "You need Firefox, which is on desktop, on Android from version 126 and on iOS from version 146. It translates text only, a page in several languages may not translate fully since Firefox focuses on the main language, and language availability changes over time, so check your direction on Mozilla's list. Power is a 3 for the same reason Firefox gets one, and our Firefox review has the details."] },
  { slug: "libretranslate", name: "LibreTranslate", cat: "translate", size: "M", scope: "tool", url: "https://libretranslate.com",
    one: "A translation server you run yourself, with a web page and an API and no dependence on Google or Azure.", replaces: "Google Translate, DeepL",
    price: "Free to self-host; hosted API with a key", source: "Open source (AGPL-3.0)", platforms: "Web, self-hosted",
    tags: ["Open source", "Self-hostable", "Has an API"], s: [3,5,3,4,3,3],
    body: ["A phrasebook in your pocket works in any country without roaming, and LibreTranslate is the idea scaled up to a server. LibreTranslate is a translation service you run on your own server, with a web page for people and an API for programs, powered by the open-source Argos Translate engine. The project says it is entirely self-hosted, offline capable and does not rely on proprietary software from Google or Azure. The code is AGPL-3.0, and the repository ships Docker and Kubernetes files, so installing it is a known job for anyone who hosts things.",
      "LibreTranslate scores a 5 on lock-in, a 4 on power and a 3 on footprint, self-direction, longevity and delivery.",
      "Translation quality depends on the Argos models."] },
  { slug: "argos-translate", name: "Argos Translate", cat: "translate", size: "S", scope: "gadget", url: "https://www.argosopentech.com",
    one: "An offline translation library for Python, with a command line and a simple desktop app.", replaces: "Google Translate, DeepL",
    price: "Free; custom models cost extra", source: "Open source (MIT or CC0)", platforms: "Anywhere Python runs",
    tags: ["Open source", "Free", "Works offline"], s: [4,5,3,4,3,3],
    body: ["Plenty of cars share an engine made by a firm whose name is not on the bonnet, and Argos Translate is that engine for translation services. Argos Translate is the engine under LibreTranslate, and you can also use it directly as a Python library, from the command line or in a small desktop app. It runs offline once the language packages are installed, it can pivot through an intermediate language so Spanish to French works through English, and it is dual licensed under MIT or CC0, so you can take your pick.",
      "Argos Translate scores a 5 on lock-in, a 4 on footprint and power and a 3 on self-direction, longevity and delivery.",
      "The money side is on the project page: GitHub Sponsors, PayPal, Venmo and Bitcoin donations, one corporate sponsor, affiliate links to hosting providers, and custom models trained on your data at $1000 a language, negotiable. The maintainer is available for hire. That is a lot of small streams for what looks like a one-maintainer project, and it is a plain description of how the work gets paid for. The first download of each language package needs a connection."] },
  { slug: "translate-locally", name: "Translate Locally", cat: "translate", size: "S", scope: "tool", url: "https://github.com/XapaJIaMnu/translateLocally",
    one: "A desktop app that translates text on your own machine with small, fast models.", replaces: "Google Translate, DeepL",
    price: "Free (MIT licence)", source: "Open source (MIT)", platforms: "Windows, Linux, Mac",
    tags: ["Open source", "Free", "Works offline"], s: [4,5,4,4,3,3],
    body: ["A dictionary that comes in the same bag as the book needs no trip to the library, and Translate Locally brings translation onto the machine in front of you. Translate Locally came out of European research, and the project page says it received funding from the European Union's Horizon 2020 programme. It is a desktop app that translates text on your own machine using Marian and Bergamot, and the page describes it as fast and secure translation on your local machine.",
      "Translate Locally scores a 5 on lock-in, a 4 on footprint, self-direction and power and a 3 on longevity and delivery.",
      "Models download over the network and then run locally. The README's examples list models for Czech, German, Estonian, Icelandic, Norwegian, Spanish and English and say more are available from external repositories, so check that your pair exists before you commit. One repository owner holds the code, and the EU grant is the only funding the page mentions."] },
  { slug: "lingva", name: "Lingva Translate", cat: "translate", size: "S", scope: "gadget", url: "https://github.com/thedaviddelta/lingva-translate",
    one: "A Google Translate front end that fetches translations without your browser visiting Google.", replaces: "Google Translate",
    price: "Free", source: "Open source (AGPL-3.0)", platforms: "Web, self-hosted",
    tags: ["Open source", "Free", "No account"], s: [3,4,4,3,2,3],
    body: ["Lingva is a translation page that borrows Google's answers. It scrapes the results from Google Translate and shows them to you without your browser touching a Google service, and the project says that prevents Google from tracking you. It offers over a hundred languages, the official instance runs on Vercel, other people host instances, and you can deploy your own, including from a Docker image. The code is AGPL-3.0.",
      "Lingva Translate scores a 4 on lock-in and self-direction, a 3 on footprint, power and delivery and a 2 on longevity.",
      "The translations still come from Google, so Lingva acts as a privacy middleman between you and Google. Anything that scrapes a page depends on that page staying as it is. If you want no Google at all, the on-device tools in this category are the answer."] },
  { slug: "radicale", name: "Radicale", cat: "calendar", size: "M", scope: "system", url: "https://radicale.org",
    one: "A small calendar and contacts server that keeps everything as plain files in a folder.", replaces: "Google Calendar, Google Contacts",
    price: "Free to self-host", source: "Open source (GPLv3)", platforms: "Self-hosted server",
    tags: ["Open source", "Self-hostable", "Plain files"], s: [4,5,3,4,4,3],
    body: ["Radicale is a calendar and contacts server so plain that you could back it up with a file copy. It shares calendars and address books over CalDAV and CardDAV, handles events, to-dos, journal entries and contacts, stores everything on the file system in a simple folder structure, and says it works out of the box with no complicated setup. It is GPLv3 free software and works with many CalDAV and CardDAV clients.",
      "Radicale scores a 5 on lock-in, a 4 on footprint, power and longevity and a 3 on self-direction and delivery.",
      "It is a server, so it has no phone app of its own, and you pair it with a client such as DAVx5 on Android."] },
  { slug: "baikal", name: "Baïkal", cat: "calendar", size: "M", scope: "system", url: "https://sabre.io/baikal/",
    one: "A calendar and contacts server for CalDAV and CardDAV, now kept up by volunteers.", replaces: "Google Calendar, Google Contacts",
    price: "Free to self-host", source: "Open source (GPL-3.0)", platforms: "Self-hosted server",
    tags: ["Open source", "Self-hostable"], s: [4,5,3,4,3,3],
    body: ["A wall calendar in the hallway is shared by everyone in a house, and Baïkal is a small server that hangs that calendar on your own machine. Baïkal was created by Jérôme Schneider at Net Gusto and fruux, and its repository says it is now developed by volunteers. It is a Calendar+Contacts server under GPL-3.0 that does the same job as Radicale, with your calendars and contacts on a server you choose.",
      "Baïkal scores a 5 on lock-in, a 4 on footprint and power and a 3 on self-direction, longevity and delivery.",
      "It is a server, so you need a client app to read it."] },
  { slug: "davx5", name: "DAVx5", cat: "calendar", size: "M", scope: "tool", url: "https://www.davx5.com",
    one: "An Android app that syncs your calendars, contacts and tasks with a server you choose.", replaces: "Google account sync",
    price: "Paid or donation; see its site", source: "Open source (GPLv3)", platforms: "Android",
    tags: ["Open source", "Android only"], s: [4,5,3,4,4,4],
    body: ["Android wants to sync your calendar with Google by default, and DAVx5 is the app that points it at your own server instead. It syncs CalDAV and CardDAV data, meaning calendars, contacts and tasks, and it gives access to WebDAV files through Android's Storage Access Framework. It is GPLv3 software from bitfire, it works with self-hosted servers and has automatic configuration for easier setup, so it is a natural partner for Radicale or Baïkal.",
      "DAVx5 scores a 5 on lock-in, a 4 on footprint, power, longevity and delivery and a 3 on self-direction.",
      "The project asks you to donate or buy the app to support it. It does one job and needs a server to talk to, so on its own it does nothing, and Self-direction is a 3."] },
  { slug: "fossify-calendar", name: "Fossify Calendar", cat: "calendar", size: "M", scope: "tool", url: "https://www.fossify.org/apps/calendar/",
    one: "A plain Android calendar with no ads, no tracking and no internet permission.", replaces: "Google Calendar app",
    price: "Free", source: "Open source (GPL-3.0)", platforms: "Android",
    tags: ["Open source", "Free", "No ads", "Android only"], s: [5,4,5,4,3,3],
    body: ["Fossify Calendar does not ask Android for the internet permission, so it could not phone home if it wanted to. It has day, week, month, year and event-list views, recurring events, reminders, holidays, widgets and calendar import and export, and the project says it has no ads or tracking. The code is GPL-3.0 and the app is on F-Droid and Google Play.",
      "Fossify Calendar scores a 5 on footprint and self-direction, a 4 on lock-in and power and a 3 on longevity and delivery.",
      "Fossify does not run a sync service, so calendar data syncs through accounts or providers already set up on the device, and for a calendar of your own you would pair it with DAVx5 and a server. The repository page says it syncs with Google Calendar, Outlook, Nextcloud, Exchange and more, while the website says it runs no sync service, so check how syncing works for your setup."] },
  { slug: "etar", name: "Etar", cat: "calendar", size: "S", scope: "tool", url: "https://f-droid.org/packages/ws.xsoh.etar/",
    one: "A material-design calendar for Android that shows whatever calendars your phone already syncs.", replaces: "Google Calendar app",
    price: "Free", source: "Open source (GPL-3.0 only)", platforms: "Android",
    tags: ["Open source", "Free", "Android only"], s: [4,4,4,4,4,3],
    body: ["A diary can have a cover that suits you, and Etar is a different cover for the calendar already on an Android phone. Etar calls itself a material designed open source calendar for everyone, and it works as a front end to Android's own calendar storage, showing all the calendars your phone already syncs. It is licensed GPL v3 only, it shares calendars as ICS files and imports and exports from an SD card, and its latest F-Droid version, 1.0.57, is from July 2026.",
      "Etar scores a 4 on footprint, lock-in, self-direction, power and longevity and a 3 on delivery.",
      "It has no CalDAV of its own, so syncing a server calendar means pairing it with a sync app such as DAVx5. Its permission list is long, including reading contacts and adding or changing events and emailing guests without the owner's knowledge, so give it a look before you install."] },
  { slug: "proton-calendar", name: "Proton Calendar", cat: "calendar", size: "M", scope: "system", url: "https://proton.me/calendar",
    one: "An end-to-end encrypted calendar from Proton, where Proton says it cannot read your event details.", replaces: "Google Calendar",
    price: "Free plan; paid plans", source: "Open source web app; Android app code was not yet public", platforms: "Web, iOS, Android, Mac, Windows, Linux",
    tags: ["Encrypted", "Hosted", "Free plan"], s: [3,3,4,3,3,4],
    body: ["Appointments say a lot about a life, and a calendar that encrypts event titles treats them that way. Proton Calendar encrypts your event titles, descriptions, locations and attendees end to end, and Proton says not even it can read the details. It also encrypts invitee information so that Proton does not know who is on an invitation, uses Curve25519 elliptic curve cryptography, and signs events so that nobody, Proton included, has altered your events or data history. The web app is fully open source and both apps are described as independently audited.",
      "Proton Calendar scores a 4 on self-direction and delivery and a 3 on footprint, lock-in, power and longevity.",
      "It is one company's service, so a change at Proton changes your calendar."] },
  { slug: "jitsi-meet", name: "Jitsi Meet", cat: "meet", size: "M", scope: "tool", url: "https://jitsi.org",
    one: "Free video meetings in a browser or app, with no account needed and a server you can host yourself.", replaces: "Zoom, Google Meet, Teams",
    price: "Free", source: "Open source (Apache-2.0)", platforms: "Web, iOS, Android",
    tags: ["Open source", "Free", "No account"], s: [3,4,4,3,4,4],
    body: ["A picnic blanket needs no booking, and Jitsi is the same sort of video call: spread it out, share the link and whoever comes sits down. Jitsi Meet is the video call you start by sharing a link, and the site's own words are completely free video conferencing for web and mobile. The code is Apache-2.0, built by the Jitsi team at 8x8 and a community, with apps on the App Store, Google Play and F-Droid. A post the site quotes from the Tor Project says no account is needed.",
      "Jitsi Meet scores a 4 on lock-in, self-direction, longevity and delivery and a 3 on footprint and power.",
      "8x8 owns the Jitsi trademark and sells a hosted version, Jitsi as a Service, so a company that earns from it keeps the project going and holds its trademark, and we counted both facts, one for Longevity and one for Power."] },
  { slug: "bigbluebutton", name: "BigBlueButton", cat: "meet", size: "M", scope: "tool", url: "https://bigbluebutton.org",
    one: "An open-source virtual classroom with slides, polls, whiteboards and breakout rooms.", replaces: "Zoom, Teams for classes",
    price: "Free to self-host", source: "Open source (LGPL-3.0)", platforms: "Web, self-hosted (Ubuntu 22.04)",
    tags: ["Open source", "Self-hostable"], s: [3,4,3,3,3,3],
    body: ["Teachers who want more than a grid of faces get a lot from BigBlueButton, and its repository describes it as an open-source virtual classroom designed to help teachers teach and learners learn. It handles audio, video, slides, chat, screen sharing, polling, whiteboards, shared notes, breakout rooms and recording, and it can be used beyond education. The licence is LGPL-3.0.",
      "BigBlueButton scores a 4 on lock-in and a 3 on footprint, self-direction, power, longevity and delivery.",
      "You run it yourself, and the page names Ubuntu 22.04 and an install script that it says takes about 30 minutes. BigBlueButton Inc owns the trademark, the page says nothing about funding, and it makes no encryption claims, so we make none either."] },
  { slug: "element-call", name: "Element Call", cat: "meet", size: "M", scope: "tool", url: "https://github.com/element-hq/element-call",
    one: "Group video calls on the open Matrix network, from the makers of Element.", replaces: "Zoom, Google Meet",
    price: "Free (AGPL) or a paid commercial licence", source: "Open source (AGPL-3.0 or commercial)", platforms: "Web, inside Element apps",
    tags: ["Open source", "Encrypted", "Open protocol"], s: [3,4,3,3,3,3],
    body: ["A telephone exchange connects any two houses on compatible lines, and Element Call is a call that rides the same exchange as Element's chat. Element Call puts group video calls on Matrix, the open standard that Element already uses for chat. It is built on MatrixRTC with LiveKit carrying the media, lists end-to-end encryption as a key feature, and runs as a web app or as a widget inside Element Web and Element X on iOS and Android.",
      "Element Call scores a 4 on lock-in and a 3 on footprint, self-direction, power, longevity and delivery.",
      "Element dual licenses it, AGPL-3.0 for free or a paid commercial licence, so the open version is real and the company also sells another route. Every self-hosted setup needs its own LiveKit server, and that takes some skill. The project labels its component build experimental."] },
  { slug: "galene", name: "Galène", cat: "meet", size: "S", scope: "tool", url: "https://galene.org",
    one: "A videoconference server light enough to run on a small machine.", replaces: "Zoom, Google Meet",
    price: "Free", source: "Open source (MIT)", platforms: "Self-hosted server, browser client",
    tags: ["Open source", "Self-hostable"], s: [5,4,3,4,3,3],
    body: ["A village hall is cheaper to run than a stadium, and Galène is the village hall of video conferencing. Galène is the work of Juliusz Chroboczek, and the project describes it as a fully-featured videoconferencing system that is easy to deploy and needs very moderate server resources. It is MIT licensed, you build it with Go and run one binary, and you define a group in a JSON file and open it in a browser.",
      "Galène scores a 5 on footprint, a 4 on lock-in and power and a 3 on self-direction, longevity and delivery.",
      "One person's repository holds the code, so Longevity is a 3. The quick start uses a self-signed certificate and tells you to ignore the warning, so plan to set up a proper one."] },
  { slug: "jami", name: "Jami", cat: "meet", size: "M", scope: "tool", url: "https://jami.net",
    one: "Peer-to-peer calls and messages with no central server, from a GNU project.", replaces: "Zoom, WhatsApp calls",
    price: "Free", source: "Open source (GPLv3 or later)", platforms: "Linux, Android, Android TV, Windows, Mac, iOS",
    tags: ["Open source", "Free", "No ads"], s: [4,4,4,4,4,3],
    body: ["Two tin cans joined by a string need no telephone company, and Jami is a long way from that, though the instinct is the same: let two people talk directly. Jami is a GNU project backed by the Free Software Foundation and licensed under GPLv3 or later, and the footer credits Savoir-faire Linux. It offers messaging, audio and video calls, group chats, screen sharing and a SIP client, and it says it is completely peer-to-peer, with no server relaying data between users and end-to-end encryption with perfect forward secrecy.",
      "Jami scores a 4 on footprint, lock-in, self-direction, power and longevity and a 3 on delivery.",
      "Those are the project's own claims. You need a Jami account, and the site says no personal information is needed to create one. It lives on donations and promises no advertising. The catch that comes with any calling tool applies here too: everyone you call needs it as well."] },
  { slug: "aider", name: "Aider", cat: "code", size: "S", scope: "tool", url: "https://github.com/aider-ai/aider",
    one: "A terminal tool that pairs you with the language model of your choice, on new or old codebases.", replaces: "GitHub Copilot",
    price: "Free; you pay your model provider", source: "Open source (Apache-2.0)", platforms: "Terminal (installs with pip)",
    tags: ["Open source", "Free", "Bring your own model"], s: [4,5,5,4,3,4],
    body: ["Pair programming has a reputation for needing two chairs and one patient friend, and Aider swaps the friend for whichever language model you like. You run it in a terminal inside your project, ask for a change in plain words, and it edits the files. The project says it can connect to almost any model, local ones included, so the model is a setting and not a marriage.",
      "Aider scores a 5 on lock-in and self-direction, a 4 on footprint, power and delivery and a 3 on longevity.",
      "The code is Apache-2.0 and sits under the Aider-AI organization, with no individual named and no funding listed beyond GitHub's own sponsor button. Installing means pip and a terminal, so people who have never opened one will find it steep."] },
  { slug: "cline", name: "Cline", cat: "code", size: "M", scope: "tool", url: "https://github.com/cline/cline",
    one: "An open-source coding agent for your editor, terminal or desktop that asks before it changes anything.", replaces: "GitHub Copilot",
    price: "Free; you pay your model provider", source: "Open source (Apache-2.0)", platforms: "VS Code, JetBrains, terminal, Mac and Windows desktop",
    tags: ["Open source", "Free", "Bring your own model"], s: [3,5,5,3,4,4],
    body: ["Giving an agent the keys to your project feels a bit like lending your car to a teenager, so it helps that Cline is built around asking first. It can edit files and run terminal commands across a VS Code extension, a JetBrains plugin, a command line tool and a desktop app for Mac and Windows, and the page lists Ollama and LM Studio for local models next to any OpenAI-compatible endpoint.",
      "Cline scores a 5 on lock-in and self-direction, a 4 on longevity and delivery and a 3 on footprint and power.",
      "The code is Apache-2.0 and the copyright line reads Cline Bot Inc, so a company makes it. The surface area is wide, with connectors for Telegram, Slack, Discord, Google Chat, WhatsApp and Linear on top of the editors, and that costs a point on Footprint and another on Power."] },
  { slug: "opencode", name: "OpenCode", cat: "code", size: "M", scope: "tool", url: "https://opencode.ai",
    one: "The open source coding agent for the terminal, desktop and your editor, with any model provider you like.", replaces: "GitHub Copilot",
    price: "Free; paid model access optional", source: "Open source (MIT)", platforms: "Terminal, Mac, Linux, Windows (beta desktop app)",
    tags: ["Open source", "Free", "Bring your own model"], s: [4,5,4,3,4,4],
    body: ["Plenty of coding tools arrive with a monthly plan and an opinion about which model you should want, and OpenCode skips both. The docs say you can use any model provider by adding its API keys, and it runs from a terminal, a desktop app that is still marked beta, or an editor extension. Install paths run from npm and Homebrew to Docker.",
      "OpenCode scores a 5 on lock-in, a 4 on footprint, self-direction, longevity and delivery and a 3 on power.",
      "The licence is MIT and the copyright line reads opencode, while the docs footer credits Anomaly, a company, so we treat a company as the maker. The docs mention OpenCode Zen, a model service with billing. The docs recommend WSL on Windows."] },
  { slug: "kilo-code", name: "Kilo Code", cat: "code", size: "M", scope: "tool", url: "https://kilo.ai",
    one: "An open-source coding agent for VS Code, JetBrains and the terminal that charges model prices with no markup.", replaces: "GitHub Copilot",
    price: "Free; model usage at provider prices", source: "Open source (MIT)", platforms: "VS Code, JetBrains, terminal, web",
    tags: ["Open source", "Free", "Bring your own model"], s: [3,5,4,3,4,4],
    body: ["Forks of forks make open source feel like a family tree at a wedding, and Kilo Code is a cousin twice over: the repository says its command line tool is a fork of OpenCode. It runs as a VS Code extension, a JetBrains plugin and a terminal tool, with a cloud agent in the browser, and the page says model usage is billed at the provider's rate with no markup.",
      "Kilo Code scores a 5 on lock-in, a 4 on self-direction, longevity and delivery and a 3 on footprint and power.",
      "The code is MIT licensed and a company, Kilo-Org, runs the project, so Power is a 3. The repository is busy, with more than 33,000 commits."] },
  { slug: "zed", name: "Zed", cat: "code", size: "L", scope: "system", url: "https://zed.dev",
    one: "A fast code editor where the AI features are optional and can be switched off with one setting.", replaces: "GitHub Copilot",
    price: "Free; paid plans for Zed's AI service", source: "Open source (GPL-3.0-or-later)", platforms: "Mac, Linux, Windows",
    tags: ["Open source", "AI optional", "Native app"], s: [4,4,5,3,4,4],
    body: ["Most editors that added AI did it the way a restaurant adds a screen to every table, and Zed lets you take the screen away. Its blog explains a disable_ai setting that turns the AI off, and says that if you do not want AI in your workflow, it will not be there. The editor comes from the people behind Atom and Tree-sitter and runs on Mac, Linux and Windows.",
      "Zed scores a 5 on self-direction, a 4 on footprint, lock-in, longevity and delivery and a 3 on power.",
      "The source is GPL-3.0-or-later with some Apache-2.0 parts, and the README says Zed Industries is a for-profit company, so Power is a 3. For its own AI service Zed says code and prompts are discarded after each request, never stored and never used for training, and that it has zero-retention agreements with Anthropic. Those are the company's words, and the same post offers your own API keys or local models as the other route."] },
  { slug: "anythingllm", name: "AnythingLLM", cat: "local-ai", size: "M", scope: "tool", url: "https://github.com/Mintplex-Labs/anything-llm",
    one: "A desktop or Docker app for chatting with your documents using local or cloud models.", replaces: "ChatGPT, Claude",
    price: "Free; hosted instance sold separately", source: "Open source (MIT)", platforms: "Mac, Windows, Linux, Docker, Android",
    tags: ["Open source", "Free", "Works with local models"], s: [4,5,5,3,4,4],
    body: ["Drop a stack of PDFs onto the desktop, ask a question, and watch an assistant answer from your own files without anything leaving the house, and the project's README sells it with a line about owning your intelligence and not renting it. AnythingLLM runs on Mac, Windows and Linux or in Docker, and it can use local models on your CPU or GPU or connect to cloud ones.",
      "AnythingLLM scores a 5 on lock-in and self-direction, a 4 on footprint, longevity and delivery and a 3 on power.",
      "The code is MIT licensed and Mintplex Labs, a company, makes it and also sells a hosted instance. The README describes anonymous telemetry through PostHog that is on by default, with an opt-out in the settings or an environment variable, and it says even then you will still see outbound connections to the providers you chose, to its model download host and to GitHub. Multi-user mode, white-labelling and the embeddable widget exist only in the Docker version, according to the page."] },
  { slug: "librechat", name: "LibreChat", cat: "local-ai", size: "M", scope: "tool", url: "https://www.librechat.ai",
    one: "A self-hosted chat site that puts many AI providers behind one login you run yourself.", replaces: "ChatGPT, Claude",
    price: "Free to self-host; you pay model providers", source: "Open source (MIT)", platforms: "Self-hosted (Docker, Helm)",
    tags: ["Open source", "Self-hostable", "Many providers"], s: [3,5,4,4,4,4],
    body: ["Office IT departments hand out one chat window per model and then wonder why nobody can find anything, and LibreChat is the fix for people who would rather have one. You host it yourself, with Docker, Docker Compose or Helm, and it puts agents, tools and code execution from many providers behind a single interface, with the page saying you can use it completely local or in the cloud.",
      "LibreChat scores a 5 on lock-in, a 4 on self-direction, power, longevity and delivery and a 3 on footprint.",
      "The code is MIT licensed under the LibreChat-AI organization, and a sponsor link points to its main author, so a few people keep it going and no company is named on the page. Self-hosting is real work, and the software itself costs nothing. The README has no telemetry statement of its own, and its optional tracing through OpenTelemetry and Langfuse is something you switch on."] },
  { slug: "open-webui", name: "Open WebUI", cat: "local-ai", size: "M", scope: "tool", url: "https://openwebui.com",
    one: "A polished self-hosted AI interface whose licence now carries a branding clause.", replaces: "ChatGPT, Claude",
    price: "Free; enterprise licences available", source: "Source available (custom licence)", platforms: "Self-hosted",
    tags: ["Self-hostable", "Custom licence", "Works with Ollama"], s: [3,4,4,2,4,4],
    body: ["Open WebUI is the interface many people meet first when they install Ollama, and the story of its licence is worth knowing before you build on it. The project's docs say code up to and including version 0.6.5 stays BSD-3-Clause, and that from 0.6.6 it is permissively licensed with a branding clause that the docs say is not an OSI-approved open source licence.",
      "Open WebUI scores a 4 on lock-in, self-direction, longevity and delivery, a 3 on footprint and a 2 on power.",
      "The clause says you may not remove or change the Open WebUI name, logo or marks in any deployment, unless you have 50 or fewer users in 30 days, hold a written exception as a substantive contributor, or have an enterprise licence. Co-branding and white-labelling for a business or SaaS need that enterprise licence, and the docs say new contributions fall under the new terms only if the contributor signs a new CLA. For one person or a household none of that bites, and for an organization it is the first thing to read, so Power is a 2."] },
  { slug: "chatbox", name: "Chatbox", cat: "local-ai", size: "S", scope: "tool", url: "https://github.com/chatboxai/chatbox",
    one: "A desktop chat client that keeps your conversations on your own device and talks to the model you choose.", replaces: "ChatGPT, Claude",
    price: "Free trial with a daily quota; hosted plans from $3.99 a month", source: "Open source (GPLv3)", platforms: "Windows, Mac, Linux; web, iOS and Android mentioned",
    tags: ["Open source", "Desktop app", "Works with local models"], s: [4,5,5,3,3,4],
    body: ["A chat client is a modest idea, a window that lets you talk to whichever model you like, and Chatbox is a good example of keeping it modest. The README says your data remains on your device, and that it is open-sourced under the GPLv3 licence. Desktop builds exist for Windows, Mac and Linux, and the page mentions a web version and native iOS and Android apps.",
      "Chatbox scores a 5 on lock-in and self-direction, a 4 on footprint and delivery and a 3 on power and longevity.",
      "The README is titled Chatbox Community Edition."] },
  { slug: "khoj", name: "Khoj", cat: "local-ai", size: "M", scope: "tool", url: "https://khoj.dev",
    one: "A self-hostable AI second brain that answers from your notes and the web with a model you choose.", replaces: "ChatGPT, Claude",
    price: "Free to start; cloud and enterprise options", source: "Open source (AGPL-3.0)", platforms: "Browser, Obsidian, Emacs, desktop, phone, WhatsApp",
    tags: ["Open source", "Self-hostable", "Works with local models"], s: [3,5,4,3,3,4],
    body: ["Everyone has a notes folder they swear they will search properly one day, and Khoj is an assistant that finally reads it. You can reach it from a browser, Obsidian, Emacs, a desktop app, a phone or WhatsApp, point it at local or online models, and let it answer from your documents or the web. The page says it is open source and self-hostable, always.",
      "Khoj scores a 5 on lock-in, a 4 on self-direction and delivery and a 3 on footprint, power and longevity.",
      "The licence is AGPL-3.0 and the project calls itself community-sustained while pointing to a newer project called Pipali, so we gave Longevity a 3 until that picture is clearer. A cloud app and enterprise options exist alongside the free version."] },
  { slug: "piper", name: "Piper", cat: "tts", size: "S", scope: "gadget", url: "https://github.com/OHF-Voice/piper1-gpl",
    one: "A fast, local neural text-to-speech engine you install with one command.", replaces: "ElevenLabs",
    price: "Free", source: "Open source (GPL-3.0)", platforms: "Python, C/C++, web server, Docker",
    tags: ["Open source", "Free", "Works offline"], s: [5,4,4,4,3,4],
    body: ["Anyone who has used a GPS voice that mangled a street name knows the pleasure of a text to speech engine that does not sound like a hostage video, and Piper is the small one people reach for. The README calls it a fast and local neural text-to-speech engine that embeds espeak-ng for phonemization, you install it with pip, and it offers a Python and C/C++ API, a web server and Docker files.",
      "Piper scores a 5 on footprint, a 4 on lock-in, self-direction, power and delivery and a 3 on longevity.",
      "The code is GPL-3.0 and lives with the Open Home Foundation, whose README says it is looking for maintainers for Piper, so Longevity is a 3. It links to a separate voices document, so check that your language has a voice before you plan around it. It is a tool for people who are comfortable with Python or a command line, and not an app with a window."] },
  { slug: "kokoro", name: "Kokoro", cat: "tts", size: "S", scope: "gadget", url: "https://huggingface.co/hexgrad/Kokoro-82M",
    one: "A small open-weight text-to-speech model with Apache-licensed weights that runs on modest hardware.", replaces: "ElevenLabs",
    price: "Free", source: "Open weights (Apache-2.0)", platforms: "Python (pip), needs espeak-ng",
    tags: ["Open weights", "Free", "Works offline"], s: [5,5,4,4,3,4],
    body: ["Bigger usually sounds better in speech models, and Kokoro makes a pointed argument against that with 82 million parameters. Its model card says the weights are Apache-licensed, that you can deploy them in real use cases, and that version 1.0 from January 2025 handles 8 languages and 54 voices. You run it with a few lines of Python after installing the kokoro package and espeak-ng.",
      "Kokoro scores a 5 on footprint and lock-in, a 4 on self-direction, power and delivery and a 3 on longevity.",
      "The model card credits the StyleTTS 2 architecture from Li and colleagues and says it was trained by a person who goes by @rzvzn on Discord, so a very small group holds this together and Longevity is a 3. It warns that sites with kokoro in their domain are not affiliated with it. A pip install and a bit of Python is the entry price."] },
  { slug: "chatterbox", name: "Chatterbox", cat: "tts", size: "M", scope: "tool", url: "https://github.com/resemble-ai/chatterbox",
    one: "An MIT-licensed text-to-speech model with voice cloning, from a company that sells voice AI.", replaces: "ElevenLabs",
    price: "Free", source: "Open source (MIT)", platforms: "Python, runs on CUDA, CPU or Apple silicon",
    tags: ["Open source", "Free", "Voice cloning"], s: [3,5,4,3,4,4],
    body: ["Cloning a voice from ten seconds of audio used to sound like a heist film premise, and now it is a pip install. Chatterbox from Resemble AI is MIT licensed and runs locally on CUDA, CPU or Apple silicon, with an English-only Turbo and Nano and a multilingual version that covers 23 or more languages, from Arabic to Swahili. Nano is aimed at CPUs and the page says it runs at 3 times realtime on 8 cores.",
      "Chatterbox scores a 5 on lock-in, a 4 on self-direction, longevity and delivery and a 3 on footprint and power.",
      "Every file it generates carries Resemble AI's Perth watermark, and the page says it is imperceptible and survives MP3 compression and editing, with a script to check for it. That serves a purpose and it also means the company's mark travels with your output, so Power is a 3. The only usage rule on the page is the line telling you not to use the model to do bad things."] },
  { slug: "espeak-ng", name: "eSpeak NG", cat: "tts", size: "S", scope: "gadget", url: "https://github.com/espeak-ng/espeak-ng",
    one: "A compact speech synthesizer that covers more than a hundred languages and accents.", replaces: "ElevenLabs",
    price: "Free", source: "Open source (GPL-3.0 or later)", platforms: "Linux, BSD, Android, Windows, Mac",
    tags: ["Open source", "Free", "Tiny"], s: [5,5,4,4,4,3],
    body: ["The voice that read your bus times in 1998 is still around, and it runs in a few megabytes on nearly anything. eSpeak NG uses formant synthesis, and the project says that lets it stay small and run at high speeds, and it covers more than 100 languages and accents. The licence is GPL version 3 or later, with some Apache-2.0 and BSD-2-Clause parts.",
      "eSpeak NG scores a 5 on footprint and lock-in, a 4 on self-direction, power and longevity and a 3 on delivery.",
      "It grew from an engine written by Jonathan Duddington, passed through Reece Dunn's version in 2010 and became eSpeak NG in late 2015. Formant voices sound more robotic than neural ones, so Delivery is a 3, and its quiet strength is that other tools use it, with Piper embedding it for phonemization and Kokoro asking for it as a dependency."] },
  { slug: "sherpatts", name: "SherpaTTS", cat: "tts", size: "S", scope: "gadget", url: "https://f-droid.org/packages/org.woheller69.ttsengine/",
    one: "An Android text-to-speech engine that uses Piper or Coqui voices and reads aloud with no connection.", replaces: "ElevenLabs",
    price: "Free", source: "Open source (GPL-3.0 only)", platforms: "Android 10 or newer",
    tags: ["Open source", "Free", "Works offline"], s: [4,5,4,4,3,4],
    body: ["Your phone already has a voice that reads articles aloud, and SherpaTTS is how you give it a better one. It is an Android text-to-speech engine based on Next-gen Kaldi that uses Piper or Coqui voices, and it downloads the voice you pick from Hugging Face on first launch. After that the F-Droid page says text to speech works entirely offline.",
      "SherpaTTS scores a 5 on lock-in, a 4 on footprint, self-direction, power and delivery and a 3 on longevity.",
      "One developer, listed as woheller69, makes it under GPL-3.0 only, and version 3.4 arrived on 21 July 2026. F-Droid tags it with a Non-Free Network Services anti-feature for the Hugging Face download, and the permission list includes full network access, running at startup and keeping the phone awake. The page says internet is needed only for the download."] },
  { slug: "open-interpreter", name: "Open Interpreter", cat: "code", size: "M", scope: "tool", url: "https://github.com/openinterpreter/openinterpreter",
    one: "A terminal coding agent tuned to get strong results from cheaper open models, with commands run in a sandbox.", replaces: "Claude Code, Codex",
    price: "Free; you pay your model provider", source: "Open source (Apache-2.0)", platforms: "Mac, Linux, Windows",
    tags: ["Open source", "Free", "Bring your own model"], s: [4,5,4,4,3,4],
    body: ["Open Interpreter began as a Python project that let a model run code on your computer, and it has since been rebuilt from scratch, a good lesson in how fast this field moves. The current repository describes it as a coding agent for open models like Kimi K3 and GLM 5.3, a fork of OpenAI's Codex that imitates other agents' harnesses to get better results from low-cost models. You switch harnesses with /harness and models with /model.",
      "Open Interpreter scores a 5 on lock-in, a 4 on footprint, self-direction, power and delivery and a 3 on longevity.",
      "The code is Apache-2.0 and runs on Mac, Linux and Windows, with commands executed in a native sandbox on all three and state kept under ~/.openinterpreter on your machine. The page says the original Python version lives on only as a community fork. It works with hosted providers that need credentials and with any OpenAI-compatible provider."] },
  { slug: "nanobot", name: "nanobot", cat: "agents", size: "S", scope: "tool", url: "https://github.com/HKUDS/nanobot",
    one: "A small self-hosted Python assistant that works through a web page, a terminal or your chat apps.", replaces: "Hosted AI assistants and agents",
    price: "Free; you pay your model provider", source: "Open source (MIT)", platforms: "Mac, Linux, Windows; Docker",
    tags: ["Open source", "Free", "Works with local models"], s: [4,5,5,4,4,4],
    body: ["Most people want an assistant that waits in the chat apps they already use and does not need a data center, and nanobot is built for that. The README calls it an ultra-lightweight, open-source, self-hosted personal AI agent framework in Python, and it works from a browser page, a terminal, or Telegram, Discord, Slack, WeChat, Feishu, Teams, email, Mattermost and Linear. It can use local models through Ollama or vLLM, and it keeps memory, schedules jobs and calls tools for files, the shell, the web and MCP.",
      "nanobot scores a 5 on lock-in and self-direction and a 4 on footprint, power, longevity and delivery.",
      "The code is MIT licensed and the maintainers listed are Xubin Ren and Yongru Chen of the HKUDS organization. The first-run web page binds to localhost by default and is not exposed to your network. It needs Python 3.11 or newer, and like any agent it acts with the logins you give it, so keep its access narrow."] },
  { slug: "nanoclaw", name: "NanoClaw", cat: "agents", size: "S", scope: "tool", url: "https://github.com/qwibitai/nanoclaw",
    one: "A small assistant that runs each agent in its own Linux container and keeps credentials outside it.", replaces: "Hosted AI assistants and agents",
    price: "Free; you pay your model provider", source: "Open source (MIT)", platforms: "Mac, Linux, Windows via WSL2; needs Docker",
    tags: ["Open source", "Free", "Containers"], s: [3,4,3,3,3,4],
    body: ["Giving an assistant your logins has the energy of handing a stranger your house keys, and NanoClaw answers by putting each agent in a container that can only see what you mount. The README says credentials stay outside the container, with a gateway injecting them into outbound requests, and it contrasts that with OpenClaw's application-level allowlists in a single Node process.",
      "NanoClaw scores a 4 on lock-in and delivery and a 3 on footprint, self-direction, power and longevity.",
      "The code is MIT licensed under the nanocoai organization, and the README is written in the first person without naming an author. By default it uses Claude Code through Anthropic's Agent SDK, and other providers, including local models through Ollama, are add-on skills. Setup needs Docker and Node, and fetching the prebuilt image needs a free account, so the maintainers see your email address and when you ask for an image. It also reports anonymous setup diagnostics, and NANOCLAW_NO_DIAGNOSTICS=1 turns them off."] },
  { slug: "ironclaw", name: "IronClaw", cat: "agents", size: "M", scope: "tool", url: "https://github.com/nearai/ironclaw",
    one: "A Rust assistant that runs untrusted tools in WebAssembly sandboxes and says it collects no telemetry.", replaces: "Hosted AI assistants and agents",
    price: "Free; you pay your model provider", source: "Open source (Apache-2.0 or MIT)", platforms: "Mac, Linux, Windows",
    tags: ["Open source", "Free", "No telemetry"], s: [4,5,4,4,3,4],
    body: ["Security people like to say an agent should be treated as an intern with root, and IronClaw is built by people who took that seriously. The README describes a Rust reimplementation inspired by OpenClaw, where untrusted tools run in WebAssembly sandboxes with capability-based permissions, secrets are injected at the host boundary and never exposed to the tools, and every tool execution lands in an audit log.",
      "IronClaw scores a 5 on lock-in, a 4 on footprint, self-direction, power and delivery and a 3 on longevity.",
      "It is dual licensed, Apache-2.0 or MIT at your option, and the page states no telemetry, analytics or data sharing, with all data stored locally under your home folder. The maker is the nearai organization on GitHub, and the page describes no company service you depend on. Onboarding asks you to choose a model provider and enter its API key."] },
  { slug: "moltis", name: "Moltis", cat: "agents", size: "S", scope: "tool", url: "https://github.com/moltis-org/moltis",
    one: "A single Rust program that runs a persistent assistant on your own hardware, with every command sandboxed.", replaces: "Hosted AI assistants and agents",
    price: "Free; you pay your model provider", source: "Open source (MIT)", platforms: "Mac, Linux, Docker; Windows not mentioned",
    tags: ["Open source", "Free", "One binary"], s: [4,5,4,4,3,4],
    body: ["A Raspberry Pi in a drawer is the dream host for a personal agent, and Moltis aims straight at it with one binary that the README says runs on a Mac Mini, a Raspberry Pi or any server you own. It handles voice, memory, MCP tools and channels such as Telegram, WhatsApp, Discord and Teams, and the page says every command runs in a sandboxed container and never on your host.",
      "Moltis scores a 5 on lock-in, a 4 on footprint, self-direction, power and delivery and a 3 on longevity.",
      "The code is MIT licensed and the moltis-org organization publishes it, with a maintainer who writes in the first person and a site at moltis.org. The page lists OpenAI Codex, GitHub Copilot and local providers, and it describes optional tracing through Langfuse and OpenTelemetry. The repository has 3,832 commits, and Windows is not mentioned."] },
  { slug: "verityped", name: "Verityped", cat: "writing", size: "S", scope: "tool", url: "https://verityped.com", disclosure: "author",
    one: "A plain writing page with no AI in it that records every keystroke, so a reader can replay how the piece was written.", replaces: "Microsoft Word",
    price: "Free for writers, $149 a year for people who collect writing", source: "Closed editor, open file format", platforms: "Web browser, online or offline",
    tags: ["No AI","Open file format","No account needed"], s: [4,5,4,3,3,4],
    body: ["In the film The Lives of Others, a playwright in East Berlin types on a smuggled machine, because the secret police can tell from a page which typewriter made it. Verityped is for writers with the opposite wish, who want the page traced back to them. It is a plain editor in the browser that saves each keystroke with its time and turns away anything pasted, dropped or filled in by an extension, so a reader can play the writing back from the empty page to the last full stop.",
      "Verityped scores a 5 on lock-in, a 4 on footprint, self-direction and delivery and a 3 on power and longevity. After one visit the editor and the checker open with no connection at all, and it can be installed like an app. You can start without an account, and your drafts stay in your own browser until you sign in, after which they are encrypted on your device before they are stored. Word, PDF, Markdown and plain text exports are free. The proof itself is a .typed file, which is readable text with the history underneath, in a published format that comes with a short checker anyone can run. Change one letter and the check fails.",
      "The history shows how the words arrived, and the site is frank that it cannot show whose hands were on the keyboard or whether the text was copied by eye from another screen. It also keeps the sentences you deleted and the times you left the page, and it cannot be switched off, which is easier to accept when the record is your own idea than when a teacher or an editor asks for it. The editor's code is not public, and the service was introduced on 1 December 2026, so it has little track record. Teachers, editors and hiring teams get one free workspace for up to 30 writers, and more than that costs $149 a year.",
      "Writing in it is slower in the places where you would normally paste, since a quotation has to be typed out like the rest. What you have at the end is a document and the hour it took you, mistakes included, in one small file you can hand to somebody who doubts you."] },
  { slug: "zettlr", name: "Zettlr", cat: "writing", size: "S", scope: "tool", url: "https://www.zettlr.com",
    one: "A Markdown writing app that follows a piece from early notes to a journal submission.", replaces: "Microsoft Word",
    price: "Free, supported by donations", source: "Open source (GPL-3.0)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Markdown", "Citations"], s: [3, 5, 4, 4, 4, 3],
    body: ["Plenty of writers draft in one program, keep their references in another and fight a template at the end, and Zettlr tries to hold the whole trip in one app, from early notes to a journal submission or a book manuscript. The About text on its repository says the project began in 2017 as an attempt to build a Markdown editor and grew toward the features of a word processor.",
      "Zettlr scores a 5 on lock-in, a 4 on self-direction, power and longevity and a 3 on footprint and delivery. Your writing is Markdown, which is plain text any editor can open. The code is GPL-3.0, the main repository shows about 13,800 stars with its latest update on 15 October 2026, and the site says the software is free and supported by donations, with no hidden costs. It runs on Windows, macOS and Linux.",
      "Exports use a profile system powered by Pandoc, with presentation formats that include Beamer, reveal.js and PowerPoint, and the app works with Zotero, JabRef and Juris-M and supports over 9,000 citation styles. PDF export relies on LaTeX, with a Simple PDF option for people who cannot install a LaTeX distribution, and HTML export is there too. The footer credits Hendrik Erz with the copyright for 2017 to 2026.",
      "A long project here is a folder of Markdown files and a citation library, and an export step at the end turns them into whatever the journal or the publisher asks for."] },
  { slug: "apostrophe", name: "Apostrophe", cat: "writing", size: "S", scope: "gadget", url: "https://apps.gnome.org/Apostrophe/",
    one: "A clean, distraction-free Markdown editor from the GNOME app catalogue.", replaces: "Microsoft Word",
    price: "Free", source: "Open source (GPL-3.0 or later)", platforms: "Linux",
    tags: ["Open source", "Markdown", "GNOME"], s: [4, 5, 4, 4, 3, 3],
    body: ["Some writing tools hand you a toolbar of forty buttons, and Apostrophe hands you a page. Its catalogue page asks you to focus on your writing with a clean, distraction-free Markdown editor, and that is a fair summary of the app, with dark, light and sepia themes, a spellchecker, document statistics and a live preview of the rendered text.",
      "Apostrophe scores a 5 on lock-in, a 4 on footprint, self-direction and power and a 3 on longevity and delivery. Your text stays Markdown, and the page says you can export to PDF, Word or LibreOffice, LaTeX and HTML slideshows. The page footer gives the license as GPL-3.0 or later, and it names the maintainer as Manuel Genovés, with the latest version listed as 3.5.",
      "It installs from Flathub.",
      "You open a blank page, write in Markdown and export when somebody needs a Word file or a PDF."] },
  { slug: "calligra-words", name: "Calligra Words", cat: "writing", size: "M", scope: "tool", url: "https://calligra.org/",
    one: "A word processor and desktop publisher from the KDE project, saving in ODT.", replaces: "Microsoft Word",
    price: "Free", source: "Open source (GPL-2.0 or later)", platforms: "Linux (other platforms linked, not listed)",
    tags: ["Open source", "KDE", "ODT"], s: [4, 4, 3, 4, 4, 3],
    body: ["A newspaper layout desk once worked by pasting columns of type into frames on a board, and Calligra Words keeps something of that habit, since its page calls it a word processor and desktop publisher with frame-based editing and the ability to embed documents. KDE develops it, as one of the applications in the Calligra suite beside Sheets and Stage.",
      "Calligra Words scores a 4 on footprint, lock-in, power and longevity and a 3 on self-direction and delivery. The page lists ODT, the open document format, as a supported format, and the license as GPL-2.0 or later. The latest release shown is 26.08.3, dated 5 November 2026, and version 4.0.0 in August 2024 moved the suite fully to Qt6 and KF6 with a redesigned interface, followed by Flatpak support in 4.0.1.",
      "The page shows an install button for Linux. The suite page notes that some older components are no longer part of Calligra.",
      "The word processor installs through your Linux software store, saves in an open format and gets a point release every few months."] },
  { slug: "typst", name: "Typst", cat: "writing", size: "M", scope: "tool", url: "https://typst.app",
    one: "A markup-based typesetting system aiming to be as powerful as LaTeX and easier to learn.", replaces: "Microsoft Word",
    price: "Free web app; Pro $7.99 a month; compiler free", source: "Open source (Apache-2.0 compiler)", platforms: "Web, plus a command line compiler for Windows, Mac and Linux",
    tags: ["Open source compiler", "Markup", "Web app"], s: [4, 4, 3, 3, 4, 4],
    body: ["LaTeX has typeset theses and mathematics papers for decades, and plenty of graduate students remember the night they learned what a missing brace does to a bibliography. Typst's repository describes it as a new markup-based typesetting system designed to be as powerful as LaTeX while being easier to learn and use, and compiling a file such as file.typ produces file.pdf.",
      "Typst scores a 4 on footprint, lock-in, longevity and delivery and a 3 on self-direction and power. The compiler is Apache-2.0 licensed, the repository shows about 57,200 stars, and it installs through Homebrew, winget, Cargo, Nix or Docker. The web app has a free plan with 200MB of storage and up to 100 files per project, Pro costs $7.99 a month with 2GB and 1,000 files per project, and running the whole web app on your own servers is the custom-priced On-Premises plan.",
      "The company behind it, Typst, was incorporated in Berlin in 2023, and its about page lists a team of five. The company describes the open compiler as the core of its commercial software.",
      "Writing in it means text files, a compiler on your path or a project in the browser, and a PDF at the end."] },
  { slug: "ia-writer", name: "iA Writer", cat: "writing", size: "M", scope: "tool", url: "https://ia.net/writer",
    one: "A plain-text Markdown writing app for Mac, Windows, iPhone, iPad and Android, bought once.", replaces: "Microsoft Word",
    price: "$49.99 Mac, $29.99 Windows, $49.99 iPhone and iPad", source: "Paid app", platforms: "Mac, Windows, iPhone, iPad, Android",
    tags: ["One-time price", "Markdown", "Plain text"], s: [4, 5, 4, 2, 3, 4],
    body: ["A manuscript typed on a typewriter had one format, which was typing, and iA Writer's home page makes a similar promise: 100% plain text, write first, style later, with writing separated from formatting. It calls itself the industry standard Markdown text editor, and the page says you can copy as HTML or export to PDF or Word when you need to.",
      "iA Writer scores a 5 on lock-in, a 4 on footprint, self-direction and delivery, a 3 on longevity and a 2 on power. The pricing page lists one-time payments of $49.99 on Mac, $29.99 on Windows and $49.99 on iPhone and iPad, and says subscriptions are not available on those platforms. It mentions Android subscriptions without a price, and offers a free trial where possible, with no length given.",
      "iA Writer is a paid app with a free trial. The pages mention iCloud sync, and Markdown files can be exported to PDF, HTML or Word.",
      "You pay once per platform, and your writing stays in plain text files that any editor can open."] },
  { slug: "lyx", name: "LyX", cat: "writing", size: "M", scope: "tool", url: "https://www.lyx.org",
    one: "A document processor that works from the structure of a document and produces PDF through LaTeX.", replaces: "Microsoft Word",
    price: "Free", source: "Open source", platforms: "Linux, Windows, Mac",
    tags: ["Open source", "LaTeX", "Structured documents"], s: [4, 4, 2, 4, 4, 4],
    body: ["Most word processors make a heading by making some text bigger, and LyX asks you to say that it is a heading and lets the layout follow. Its site calls it a document processor that encourages an approach to writing based on the structure of your documents, and pairs the power of TeX and LaTeX with a point-and-click editor.",
      "LyX scores a 4 on footprint, lock-in, power, longevity and delivery and a 2 on self-direction. The site says it runs on Linux and Unix, Windows and Mac OS X, produces printed documents and richly cross-referenced PDF, and is released under a free software and open source license. The latest release shown is LyX 2.5.3, dated 17 September 2026.",
      "The learning curve is real, because you are working with the ideas of LaTeX through a friendlier window.",
      "You think in chapters, sections and citations and let the program set the type."] },
  { slug: "grist", name: "Grist", cat: "spreadsheets", size: "M", scope: "tool", url: "https://www.getgrist.com",
    one: "A spreadsheet that works like a relational database, free to host yourself.", replaces: "Excel, Google Sheets",
    price: "Free; Pro $10 per user a month ($8 billed yearly); free self-hosted edition", source: "Open source (Apache-2.0)", platforms: "Web, self-hosted",
    tags: ["Open source", "Spreadsheet", "Self-hostable"], s: [3, 4, 4, 4, 4, 4],
    body: ["Anyone who has watched a spreadsheet grow into a tangle of linked tabs knows the moment it should have been a database, and Grist is built for that moment. Its site calls it a relational spreadsheet-database, and it keeps the grid you know while letting tables link to each other. Grist Labs, a New York company according to the repository, makes it.",
      "Grist scores a 4 on lock-in, self-direction, power, longevity and delivery and a 3 on footprint. The core code is Apache-2.0 and the repository shows about 12,000 stars. Documents are stored in SQLite, which the site cites for portability and backups, and a REST API and webhooks are there. The pricing page lists a free plan with 5,000 records per document and 10 team members, Pro at $10 per user a month or $8 billed yearly, and Business at $30 or $24. The self-hosted community edition costs nothing, and qualifying self-hosters can get a free activation key for the paid edition.",
      "The site says Grist is one of the open source foundations of La Suite, the French government's digital workspace."] },
  { slug: "baserow", name: "Baserow", cat: "spreadsheets", size: "M", scope: "tool", url: "https://baserow.io",
    one: "An open-source database with a spreadsheet look, for teams that outgrew the grid.", replaces: "Airtable, Excel",
    price: "Free to 3,000 rows; Premium $10 per user a month billed yearly", source: "Open source (MIT)", platforms: "Web, self-hosted",
    tags: ["Open source", "Database", "Self-hostable"], s: [3, 4, 4, 4, 4, 4],
    body: ["Teams tend to reach a point where a spreadsheet has become the company's database and everyone is afraid to sort a column, and Baserow aims at that point. It calls itself a data collaboration platform for teams and presents your tables as a spreadsheet that can also build apps and automate work.",
      "Baserow scores a 4 on lock-in, self-direction, power, longevity and delivery and a 3 on footprint. The site says it is open source under the MIT license and lists self-hosting through Docker, Cloudron, AWS and Helm, as well as a hosted cloud. The pricing page lists a free plan with 3,000 rows per workspace, Premium at $10 per user a month billed yearly or $12 monthly with 50,000 rows, and Advanced at $18 or $22 with 250,000 rows."] },
  { slug: "nocodb", name: "NocoDB", cat: "spreadsheets", size: "M", scope: "tool", url: "https://nocodb.com",
    one: "A spreadsheet-style front end you point at your own database.", replaces: "Airtable, Excel",
    price: "Free; Plus $12 per seat a month billed yearly", source: "Source available (Sustainable Use License)", platforms: "Web, self-hosted with Docker",
    tags: ["Source available", "Database", "Self-hostable"], s: [3, 4, 4, 3, 4, 4],
    body: ["A spreadsheet is a pleasant way to look at a table, and NocoDB lets you look at a real database that way. It describes itself as a no-code platform for building database solutions with a spreadsheet-style interface, with grid, kanban, gallery, form and calendar views, and it can sit on your own Postgres or MySQL.",
      "NocoDB scores a 4 on lock-in, self-direction, longevity and delivery and a 3 on footprint and power. The repository shows about 65,500 stars and names the Sustainable Use License, a fair-code license that limits how others can use the code, so we call it source available and not open source. The site calls itself Fair Source. The repository gives Docker installs with SQLite or PostgreSQL and says prebuilt binaries are no longer published.",
      "NocoDB Inc. makes it."] },
  { slug: "visidata", name: "VisiData", cat: "spreadsheets", size: "S", scope: "gadget", url: "https://www.visidata.org",
    one: "A terminal tool for exploring and reshaping tables of data at speed.", replaces: "Excel",
    price: "Free; optional support through Patreon and GitHub Sponsors", source: "Open source (GPL-3.0)", platforms: "Not listed",
    tags: ["Open source", "Terminal", "Tabular data"], s: [5, 5, 4, 4, 4, 2],
    body: ["Spreadsheet users know the dread of opening a huge CSV and watching the program freeze, and VisiData opens it in the terminal in a blink. Its site calls it a command-line interactive multitool for tabular data, with instant histograms, terminal scatterplots, saved sessions and batch pipelines.",
      "VisiData scores a 5 on footprint and lock-in, a 4 on self-direction, power and longevity and a 2 on delivery, because a terminal is not where most spreadsheet people want to work. It reads CSV, Excel, JSON, SQLite, HDF5 and many more, and writes CSV, JSON, SQLite, Markdown and others. It is GPL-3.0 and Saul Pwanson holds the copyright for 2017 to 2026."] },
  { slug: "marp", name: "Marp", cat: "slides", size: "S", scope: "tool", url: "https://marp.app",
    one: "Slides written in Markdown and exported to HTML, PDF or PowerPoint.", replaces: "PowerPoint, Google Slides",
    price: "Free", source: "Open source (MIT)", platforms: "Windows, Mac, Linux through VS Code or the command line",
    tags: ["Open source", "Markdown", "Slides"], s: [5, 5, 4, 4, 4, 3],
    body: ["Most people have sat through a talk where the speaker spent more time fighting the slide software than talking, and Marp takes the software out of it. Its site calls it a Markdown presentation ecosystem and describes the tool as essentially a converter, so you write text, separate slides with a horizontal rule and export.",
      "Marp scores a 5 on footprint and lock-in, a 4 on self-direction, power and longevity and a 3 on delivery. The site says the team builds all its tools under the MIT license, that exports go to HTML, PDF and PowerPoint, and that conversion uses Google Chrome or Chromium. Three themes ship by default and you can restyle with CSS. Marp for VS Code and a command-line tool are the main ways to use it.",
      "The marp-team organization maintains it, and the site lists copyright for 2019 to 2026."] },
  { slug: "slidev", name: "Slidev", cat: "slides", size: "M", scope: "tool", url: "https://sli.dev",
    one: "Presentation slides for developers, written in Markdown with live code.", replaces: "PowerPoint, Google Slides",
    price: "Free", source: "Open source (MIT)", platforms: "Web, runs on a machine with Node",
    tags: ["Open source", "Markdown", "Slides"], s: [4, 5, 4, 4, 4, 3],
    body: ["A conference talk about code tends to include screenshots of code that nobody in the back row can read, and Slidev exists to fix that. The site calls it presentation slides for developers and documents support for Monaco, KaTeX and Mermaid, so code runs and renders in the slides themselves.",
      "Slidev scores a 5 on lock-in, a 4 on footprint, self-direction, power and longevity and a 3 on delivery. The site says it is released under the MIT license and credits Anthony Fu with the copyright for 2020 to 2025, and shows version 53.1.0.",
      "It needs a developer's tools on your machine."] },
  { slug: "revealjs", name: "reveal.js", cat: "slides", size: "M", scope: "tool", url: "https://revealjs.com",
    one: "An open-source HTML presentation framework that runs in any browser.", replaces: "PowerPoint, Google Slides",
    price: "Free; Slides.com editor is a paid service", source: "Open source (MIT)", platforms: "Any web browser",
    tags: ["Open source", "HTML", "Slides"], s: [5, 5, 4, 4, 4, 4],
    body: ["A deck that is a web page can be put on a server and opened from a phone in the middle of a meeting, and that is the whole idea of reveal.js. Its site calls it an open source HTML presentation framework that lets anyone with a web browser build presentations for free, with nested slides, Markdown, Auto-Animate, speaker notes and LaTeX built in.",
      "reveal.js scores a 5 on footprint and lock-in, a 4 on self-direction, power, longevity and delivery. Presentations export to PDF, and the same creator runs Slides.com, a paid visual editor for it that the site asks you to support. Hakim El Hattab created and maintains the project with community contributions. reveal.js is MIT licensed, with the copyright held by Hakim El Hattab.",
      "Writing in it means writing HTML or Markdown, which suits some people and loses others, and several other tools in this category are built on top of it."] },
  { slug: "quarto", name: "Quarto", cat: "slides", size: "M", scope: "tool", url: "https://quarto.org",
    one: "A publishing system that turns Markdown and code into slides, papers and websites.", replaces: "PowerPoint, Google Slides",
    price: "Free", source: "Open source (MIT)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Publishing", "Slides"], s: [4, 5, 4, 4, 4, 4],
    body: ["A researcher who has pasted the same chart into three decks knows the appeal of a tool that rebuilds the chart from the code every time, and that is what Quarto does. Its site calls it an open-source scientific and technical publishing system that combines Python, R, Julia or Observable code with Markdown, and Posit supports it.",
      "Quarto scores a 5 on lock-in, a 4 on footprint, self-direction, power, longevity and delivery. Its presentations guide lists three slide formats, Reveal.js, PowerPoint and Beamer, and calls Reveal.js the most capable by far. The repository shows the MIT license and about 6,100 stars, and its setup covers Linux, macOS and Windows.",
      "Slides are one output among many, so it is more tool than a casual deck needs."] },
  { slug: "presenterm", name: "presenterm", cat: "slides", size: "S", scope: "gadget", url: "https://github.com/mfontanini/presenterm",
    one: "A Markdown slideshow that runs in your terminal.", replaces: "PowerPoint, Google Slides",
    price: "Free", source: "Open source (BSD-2-Clause)", platforms: "Terminal; installs through Homebrew, Nix, Scoop, winget, Cargo",
    tags: ["Open source", "Terminal", "Slides"], s: [5, 5, 4, 4, 3, 3],
    body: ["Slides in a terminal sound like a joke until you watch someone run code live in one, and presenterm is built for that. The repository calls it a markdown terminal slideshow tool, with themes, code highlighting, column layouts, speaker notes and snippet execution, and images in terminals such as kitty, iTerm2 and WezTerm.",
      "presenterm scores a 5 on footprint and lock-in, a 4 on self-direction and power and a 3 on longevity and delivery. It is BSD-2-Clause licensed, the repository shows about 8,800 stars, and it exports to PDF and HTML. The account mfontanini owns the repository, so we read that as one person's project."] },
  { slug: "hedgedoc", name: "HedgeDoc", cat: "office", size: "M", scope: "tool", url: "https://hedgedoc.org",
    one: "A self-hosted Markdown editor where several people write one page at once.", replaces: "Google Docs",
    price: "Free", source: "Open source (AGPL-3.0)", platforms: "Web, self-hosted",
    tags: ["Open source", "Markdown", "Self-hostable"], s: [4, 5, 4, 4, 4, 3],
    body: ["A shared page that every colleague can open in a browser, without an account on someone else's service, is a small but real freedom, and HedgeDoc was called CodiMD before it was renamed. Its site describes an open-source, web-based, self-hosted collaborative Markdown editor for notes, graphs and presentations.",
      "HedgeDoc scores a 5 on lock-in, a 4 on footprint, self-direction, power and longevity and a 3 on delivery. It is AGPL-3.0, offers real-time collaboration, a permission system, revisions you can revert to and a presentation mode powered by reveal.js, and the site says it runs on a Raspberry Pi. The project offers a bundle and a Docker image for self-hosting.",
      "The site offers a demo and calls its reliability limited."] },
  { slug: "la-suite-docs", name: "La Suite Docs", cat: "office", size: "M", scope: "tool", url: "https://github.com/suitenumerique/docs",
    one: "A collaborative editor built by the French and German governments, as an alternative to Notion and Google Docs.", replaces: "Google Docs, Notion",
    price: "Free", source: "Open source (MIT)", platforms: "Web, self-hosted with Kubernetes or Docker Compose",
    tags: ["Open source", "Government-built", "Self-hostable"], s: [3, 5, 4, 4, 4, 3],
    body: ["Governments are slow to build software and quick to buy it, so it stands out when two of them write a document editor in the open. The repository describes La Suite Docs as an open-source collaborative editor for writing, organizing and sharing documents in real time, and says it is a joint initiative led by France's DINUM and Germany's ZenDiS, with the Netherlands being onboarded.",
      "La Suite Docs scores a 5 on lock-in, a 4 on self-direction, power and longevity and a 3 on footprint and delivery. The repository shows the MIT license and about 16,800 stars, and it lists live cursors, comments, subpages, offline editing, and import and export for .docx, .md and .odt. PDF export relies on BlockNote XL packages under the GPL, so an MIT-only build leaves it out.",
      "Self-hosting runs on Kubernetes or Docker Compose, with community routes for Nix and YunoHost."] },
  { slug: "wordpress", name: "WordPress", cat: "websites", size: "M", scope: "system", url: "https://wordpress.org",
    one: "The free publishing software behind a large share of the web, which you run on your own host.", replaces: "Squarespace, Wix",
    price: "Free software; hosting and a domain cost extra", source: "Open source (GPL-2.0 or later)", platforms: "Web, self-hosted on PHP with MySQL or MariaDB",
    tags: ["Open source", "Self-hostable", "Website builder"], s: [3, 4, 4, 3, 5, 4],
    body: ["WordPress began in 2003 as a fork of an older blogging program called b2/cafelog, started by Mike Little and Matt Mullenweg, and a fork is a fitting origin for software whose licence lets anyone take a copy and carry on. The page at wordpress.org lists four freedoms under the GPL, to run it for any purpose, to study and change it, to redistribute it and to distribute your modified versions, and says the mission is to democratize publishing.",
      "WordPress scores a 5 on longevity, a 4 on lock-in, self-direction and delivery and a 3 on footprint and power. The download is free and currently offers version 7.1.4, and the page recommends PHP 8.3 or newer with MySQL 8.4 or MariaDB 10.11 or newer, so you need a host that provides that or the skill to set it up yourself. Themes change how a site looks and plugins add features such as shops, forms and memberships.",
      "The untidy part is who steers the project. Since September 2024 WP Engine, a company that hosts WordPress sites, and Automattic, the company led by Matt Mullenweg, have been in a legal fight over trademarks and over WordPress.org, and in December 2024 a federal judge ordered WordPress.org to restore WP Engine's access while the case went on. On 24 September 2026, according to webhosting.today, the judge revived four antitrust claims against Automattic and dismissed its trademark counterclaims in its own right, with a jury trial scheduled for October 2027. Those are allegations and rulings in a live case, and the software itself stays free under the GPL either way.",
      "The site sits on a server you pay for or run, with a database you can copy and a list of updates that you or your host keeps up with."] },
  { slug: "publii", name: "Publii", cat: "websites", size: "S", scope: "tool", url: "https://getpublii.com",
    one: "A free desktop app for building a static website on your own computer.", replaces: "Squarespace, Wix",
    price: "Free; themes come in free and premium versions", source: "Open source (GPL-3.0)", platforms: "Windows, Mac, Linux",
    tags: ["Open source", "Static site", "Desktop app"], s: [5, 5, 4, 4, 3, 4],
    body: ["A printed poster costs the printer nothing extra each time someone looks at it, and a static website works the same way, because the pages are made once and handed out exactly as they are. Publii's site calls itself a free, open-source desktop CMS for static websites, so you write and manage the site on your own computer and publish the finished files to a host.",
      "Publii scores a 5 on footprint and lock-in, a 4 on self-direction, power and delivery and a 3 on longevity. The repository carries the GPL-3.0 licence with TidyCustoms as the copyright holder, has about 7,300 stars and shows version 0.47.9. The app runs on Windows, macOS and Linux and publishes to GitHub Pages, GitLab Pages, Netlify, Amazon S3, Google Cloud or an FTP or SFTP server, or you can export the files by hand.",
      "Themes come free and premium, and plugins extend what a site can do. The site files sit in a folder on your machine and go up to a host you chose, and there is no login page to keep patched."] },
  { slug: "silex", name: "Silex", cat: "websites", size: "M", scope: "tool", url: "https://www.silex.me",
    one: "A free visual builder for static websites, run by a French non-profit.", replaces: "Squarespace, Wix",
    price: "Free, with hosting included on the official instance", source: "Open source (AGPL-3.0)", platforms: "Web, or self-hosted",
    tags: ["Open source", "Non-profit", "Visual builder"], s: [4, 5, 4, 5, 3, 3],
    body: ["Most website builders are shops that rent you a stall, and Silex is closer to a community workshop where the tools belong to the people who use them. Its site describes a visual editor with CMS integration and hosting included, all as a free and open-source platform, and says all features are free of charge.",
      "Silex scores a 5 on lock-in and power, a 4 on footprint and self-direction and a 3 on longevity and delivery. The software is licensed AGPL and the repository describes it as an online tool for visually creating static sites with dynamic data, with about 3,000 stars. Silex Labs, a French non-profit based in Paris, maintains it, and it is an OW2 project funded by the NGI0 Commons Fund.",
      "You can start at v3.silex.me with nothing to install, or follow the documentation to self-host, and managed hosting and advice are arranged by joining the chat. Using it feels like drawing a page in a browser and getting a plain static site out the other end."] },
  { slug: "webstudio", name: "Webstudio", cat: "websites", size: "M", scope: "tool", url: "https://webstudio.is",
    one: "An open-source visual website builder that describes itself as a Webflow alternative.", replaces: "Squarespace, Wix, Webflow",
    price: "Free; Pro $15 a month billed yearly", source: "Open source (AGPL-3.0-or-later)", platforms: "Web, or self-hosted",
    tags: ["Open source", "Visual builder", "Self-hostable"], s: [4, 4, 4, 4, 3, 4],
    body: ["The counter on Webstudio's home page says its sites served 7.48 terabytes of pages in the last 30 days, across 229,800 projects, which is a lot of traffic for a builder that calls itself open source and community-driven. It is a visual editor that gives you control over CSS, and it can pull content from a headless CMS, a CRM or a database.",
      "Webstudio scores a 4 on footprint, lock-in, self-direction, power and delivery and a 3 on longevity. The core is licensed AGPL-3.0-or-later, while an optional animation package is proprietary and sits under an end-user licence from Webstudio, Inc. The repository has about 8,900 stars. Webstudio Cloud is the managed option, hosted on Cloudflare, and the page says you can export your site and deploy it anywhere, through the command-line tool, to GitHub Pages, Netlify, Cloudflare Pages or Vercel.",
      "The Free plan costs nothing and Pro is $15 a month billed yearly, with 100,000 monthly page views included and $20 per 100,000 beyond that. Team is $35 a month. You design in the browser and ship the result wherever you like."] },
  { slug: "neocities", name: "Neocities", cat: "websites", size: "S", scope: "tool", url: "https://neocities.org",
    one: "Free web hosting for independent sites, in the spirit of the 1990s home page.", replaces: "Squarespace, Wix",
    price: "Free; Supporter $5 a month", source: "Open source backend", platforms: "Web",
    tags: ["Hosting", "Static site", "No ads"], s: [5, 5, 4, 5, 4, 3],
    body: ["Yahoo closed GeoCities in 2009, taking with it a huge pile of hand-made home pages, and Neocities arrived in 2013 to bring that kind of site back. Its page says it hosts 1,834,900 web sites, that it has no investors and no advertising, and that supporters and donations have paid for it since 2013.",
      "Neocities scores a 5 on footprint, lock-in and power, a 4 on self-direction and longevity and a 3 on delivery. You write the pages yourself, either in the in-browser HTML editor or by uploading files from your own editor, and the Supporter plan adds a command-line tool, WebDAV and SFTP. The backend code is published on GitHub, where it has about 1,900 stars.",
      "Free accounts get 1 GB of storage and 200 GB of bandwidth. Supporter costs $5 a month for 50 GB and 3,000 GB, and adds custom domains with SSL, multiple sites and no limits on upload file types. A site here is a folder of files you made, looked after by a small host."] },
  { slug: "bear-blog", name: "Bear Blog", cat: "websites", size: "S", scope: "tool", url: "https://bearblog.dev",
    one: "A minimal blogging platform with no trackers, no scripts and no stylesheets.", replaces: "Squarespace blogs",
    price: "Free, with a paid upgrade", source: "Source-available (Bear Blog License 2.0)", platforms: "Web",
    tags: ["Blog", "No trackers", "Minimal"], s: [5, 3, 3, 4, 3, 4],
    body: ["The home page promises no trackers, no javascript and no stylesheets, just your words, and says posts come to about 2.7 kb a page. Bear Blog is a blogging platform built and maintained by Herman Martinus, with free themes, RSS and Atom feeds, custom domains and email newsletters.",
      "Bear Blog scores a 5 on footprint, a 4 on power and delivery and a 3 on lock-in, self-direction and longevity. The source is on GitHub, where it has about 5,200 stars, under the Bear Blog License 2.0, which lets you modify and share the code but forbids offering it as a hosted or managed service. The README says it is not possible to individually self-host a Bear Blog.",
      "The docs cover custom CSS themes, a discovery feed, private blogs, analytics, comments and a guide to migrating an existing blog, and the paid upgrade comes as a subscription or a lifetime purchase. Your readers get a blog that loads instantly and looks the way plain text looks."] },
  { slug: "carrd", name: "Carrd", cat: "websites", size: "S", scope: "tool", url: "https://carrd.com",
    one: "One-page sites for profiles, landing pages and email signups, from $19 a year.", replaces: "Squarespace, Wix",
    price: "Free for three sites; Pro from $19 a year", source: "Closed source", platforms: "Web",
    tags: ["One page", "Cheap", "Closed source"], s: [4, 3, 4, 4, 3, 4],
    body: ["A one-page site is the business card of the web, and Carrd sells ten of them for $19 a year. Its home page calls Carrd simple, responsive and free, with up to three sites per account and all the core features at no cost.",
      "Carrd scores a 4 on footprint, self-direction, power and delivery and a 3 on lock-in and longevity. Pro adds custom domains with SSL, forms that connect to services such as Mailchimp and Kit, embeds, analytics through Google Analytics, Plausible or Matomo, and the removal of the Made with Carrd footer. Pro Plus, from $49 a year for 25 sites, adds redirects and password protection, and it is the plan that lets you download a site as a zip of unminified HTML, CSS and JS. Carrd Inc. runs it, and there is a 7-day free trial of Pro.",
      "A year of it costs less than lunch and covers a handful of small pages, each one built in a browser editor."] },
  { slug: "rembg", name: "rembg", cat: "remove-bg", size: "S", scope: "tool", url: "https://github.com/danielgatis/rembg",
    one: "A command, library and server that cuts the background out of an image on your own machine.", replaces: "remove.bg",
    price: "Free", source: "Open source (MIT)", platforms: "Windows, Mac, Linux, with Python 3.11 to 3.13 or Docker",
    tags: ["Open source", "Command line", "Runs locally"], s: [4, 5, 3, 4, 4, 4],
    body: ["Anyone who has tried to trace a head of curly hair with a lasso tool knows why this job was once sold by the picture, and rembg is the free version, a command that takes an image and hands back the same picture with the background gone. The repository describes it as usable from the command line, as a Python library, as an HTTP server or as a Docker container.",
      "rembg scores a 5 on lock-in, a 4 on footprint, power, longevity and delivery and a 3 on self-direction. The code is MIT licensed with copyright held by Daniel Gatis from 2020, and the repository has about 25,300 stars and 562 commits. It needs Python 3.11 to 3.13 and downloads models to a folder in your home directory on first use. It can load U2-Net, IS-Net, several BiRefNet variants and others, and PhotoRoom is listed as a sponsor.",
      "The catch is in the models. The repository says model weights carry their own licences, and the default one, bria-rmbg, needs a paid agreement for commercial use. Two cloud backends, withoutBG and Atlas Cloud, are also supported and send your images to external servers. You open a terminal, point it at a folder of pictures and get a cutout for each one in seconds."] },
  { slug: "withoutbg", name: "withoutBG", cat: "remove-bg", size: "S", scope: "tool", url: "https://withoutbg.com",
    one: "Open model weights and a Mac app for removing backgrounds locally, with a paid API beside them.", replaces: "remove.bg",
    price: "Free to run locally; hosted API with 50 free credits", source: "Open source SDK (Apache-2.0), open weights under their own terms", platforms: "Mac app, Python, Docker, web",
    tags: ["Open weights", "Runs locally", "Paid API"], s: [4, 5, 4, 3, 4, 4],
    body: ["Many services give you a free taste and sell you the rest, and withoutBG publishes its model weights and sells a hosted API next to them. The site says you can run the open model with Python, Docker or a macOS app with no API key, and that the weights are published in ONNX format on Hugging Face.",
      "withoutBG scores a 5 on lock-in, a 4 on footprint, self-direction, longevity and delivery and a 3 on power. The Python SDK is Apache-2.0 and has about 1,300 stars on GitHub, and the repository says the open model carries further terms, the withoutBG Open Model License, Meta's DINOv3 licence for the backbone weights and MIT for BiRefNet. The Mac app does drag-and-drop batches and offers a local API for tools such as GIMP and Blender, and there is a GIMP 3 plugin.",
      "The hosted Pro Model API runs in Frankfurt, gives new accounts 50 free credits and then charges for credit packs or a subscription, and the Pro Model Self-Host licence costs €3,600 plus VAT as a one-off fee. The site says API images are processed in memory and discarded and are not used for training. On a Mac, the app cuts out a whole folder of photos without a network."] },
  { slug: "backgroundremover", name: "backgroundremover", cat: "remove-bg", size: "S", scope: "tool", url: "https://github.com/nadermx/backgroundremover",
    one: "A command-line tool that removes backgrounds from images and from video.", replaces: "remove.bg",
    price: "Free", source: "Open source (MIT, models Apache-2.0)", platforms: "Linux, Windows, Docker, with Python, PyTorch and ffmpeg",
    tags: ["Open source", "Command line", "Video"], s: [3, 5, 3, 4, 4, 4],
    body: ["Cutting a subject out of a video frame by frame is called rotoscoping, and it used to be a job for a patient animator. backgroundremover does it with one command, and its README lists .mp4, .mov, .webm, .ogg and .gif inputs and transparent .mov, .webm or .gif outputs alongside plain images.",
      "backgroundremover scores a 5 on lock-in, a 4 on power, longevity and delivery and a 3 on footprint and self-direction. The code is MIT licensed, the models are Apache 2.0, and the repository has about 8,200 stars and 190 commits. You install it with pip and it needs Python, PyTorch and ffmpeg 4.4 or newer, runs on a CUDA graphics card when there is one and on the processor otherwise, and can also run as a local HTTP server.",
      "Johnathan Nader maintains it and built it to power BackgroundRemoverAI.com, and the README lists Lucas Nestler, Tim Scarfe and Daniel Gatis as other copyright holders. You install a few developer tools once, and from then on you can point it at a folder of clips."] },
  { slug: "imgly-background-removal", name: "IMG.LY Background Removal", cat: "remove-bg", size: "M", scope: "gadget", url: "https://github.com/imgly/background-removal-js",
    one: "A JavaScript library that removes backgrounds inside the browser tab.", replaces: "remove.bg",
    price: "Free under AGPL-3.0; other licences on request", source: "Open source (AGPL-3.0)", platforms: "Browser, Node.js",
    tags: ["Open source", "Library", "For developers"], s: [4, 4, 2, 3, 3, 4],
    body: ["Most background removers take your photo somewhere else to do the work, and this one is a library that does it in the browser tab. IMG.LY publishes it as an npm package that removes image backgrounds directly in the browser, with a separate Node.js package for servers.",
      "IMG.LY Background Removal scores a 4 on footprint, lock-in and delivery, a 3 on power and longevity and a 2 on self-direction. It is licensed AGPL-3.0, the repository says IMG.LY can be contacted about other licensing options, and it has about 7,400 stars. The company IMG.LY maintains it.",
      "It is a building block rather than an app, so using it means writing a web page around it. It suits someone who wants cutouts inside their own tool without sending pictures to anyone."] },
  { slug: "backgroundkiller", name: "Background Killer", cat: "remove-bg", size: "S", scope: "tool", url: "https://backgroundkiller.com", disclosure: "author",
    one: "A free background remover that runs in your browser and never sends your photo anywhere.", replaces: "remove.bg",
    price: "Free", source: "Open source (MIT code)", platforms: "Web, in any modern browser",
    tags: ["Runs in the browser", "No account", "Free"], s: [4, 5, 5, 4, 4, 4],
    body: ["A photo booth strip leaves no copy with anyone but you, and the idea behind Background Killer is the same: the cutout model, about 47 MB, downloads to your browser on the first visit and runs on your own computer, so the photo never leaves it. Pigrosoft, a small software company in Berlin, makes it, and the page says there are no credits, accounts or watermarks.",
      "Background Killer scores a 5 on lock-in and self-direction, and a 4 on footprint, power, longevity and delivery. You download the cutout as a PNG or WebP at the original pixel size, and batches of 20 or more images come as a zip. The README explains how to host it yourself, and the code is MIT licensed, while the name, logo and artwork stay with Pigrosoft, and the cutout model is ISNet from the DIS project under Apache 2.0.",
      "The privacy page lists Cloudflare as the host and a counter the site built itself that combines the visitor's address with a daily secret, and it says the site sets no cookies and contacts no analytics company. It describes how to check in your browser's network tab that nothing is uploaded, and the site keeps working offline once the page has loaded, with an Install app option in Chrome, Edge and Safari. The About page says Pigrosoft funds it from its other products, that cutouts are free for commercial work, and that the site is plain files with no build step, so you can run your own copy from a zip. Very large images can fail on older phones because of memory limits."] },
  { slug: "libreelec", name: "LibreELEC", cat: "tv", size: "S", scope: "system", url: "https://libreelec.tv",
    one: "A tiny operating system that boots a spare PC or Raspberry Pi straight into Kodi.", replaces: "Google TV",
    price: "Free", source: "Open source (GPLv2)", platforms: "PCs and ARM boards, including Raspberry Pi",
    tags: ["Open source", "Nonprofit", "Appliance"], s: [5, 5, 4, 4, 4, 3],
    body: ["A smart TV is a computer you can never reinstall, and LibreELEC is its opposite: an operating system so small that its whole job is to boot a box straight into Kodi and get out of the way. It describes itself as just enough operating system, it is a non-profit fork of OpenELEC begun in March 2016, and it runs on AMD64, ARMhf, ARMv7 and ARM64 hardware, which covers an old PC and a Raspberry Pi alike.",
      "LibreELEC scores a 5 on footprint and lock-in, a 4 on self-direction, power and longevity and a 3 on delivery. It is licensed GPLv2, and its release table lists 12.2.1 on 3 November 2025 with Kodi 21.3.",
      "It does one thing, so you set up the box yourself, write the image to a card or drive, and add your own sources through Kodi. There is no account to make and nothing is advertised to you on the first screen.",
      "The TV shows your library and your add-ons, kept up to date by a team that works in the open. Compare it with Google TV, and see Kodi for the app it wraps."] },
  { slug: "osmc", name: "OSMC", cat: "tv", size: "S", scope: "system", url: "https://osmc.tv",
    one: "A Kodi-based operating system with its own Vero box, paid for by donations and hardware sales.", replaces: "Google TV",
    price: "Free software, with Vero hardware sold separately", source: "Open source", platforms: "Raspberry Pi and the Vero range",
    tags: ["Open source", "Hardware option", "Appliance"], s: [4, 5, 4, 3, 4, 4],
    body: ["Kodi on a Raspberry Pi works well enough, but somebody still has to build the box, and OSMC is the project that sells you the box as well. It is a Kodi-based operating system that runs on Raspberry Pi and on its own Vero devices, with the Vero V as the flagship, and it says donations pay for hardware, hosting and development and that the software is free and will always remain free.",
      "OSMC scores a 5 on lock-in, a 4 on footprint, self-direction, longevity and delivery and a 3 on power. Its November 2025 update brought Kodi 21.3 and Dolby Vision support for the Vero V, and you apply updates from the My OSMC menu on the device itself.",
      "The hardware has a price, and OSMC wrote in that update that rising memory costs, driven by demand for AI, had ended its Black Friday discount and made prices hard to hold steady. It also said that US shipments restarted in early September after a pause over tariffs, and that the listed price is the final price.",
      "A small box under the TV updates itself, looked after by a team that explains its own prices. Compare it with Google TV, and see LibreELEC for the same idea on hardware you already own."] },
  { slug: "plasma-bigscreen", name: "Plasma Bigscreen", cat: "tv", size: "M", scope: "system", url: "https://community.kde.org/Plasma_Bigscreen",
    one: "KDE's television interface, revived in 2025 and still a work in progress.", replaces: "Google TV",
    price: "Free", source: "Open source (KDE)", platforms: "Raspberry Pi and other computers on Linux",
    tags: ["Open source", "KDE", "Work in progress"], s: [3, 5, 5, 4, 2, 1],
    body: ["In July 2025 a KDE developer found a television interface that nobody was looking after, spent about a week on it, and had it running a browser, Kodi and SuperTuxKart from a Raspberry Pi 5 on postmarketOS. That is Plasma Bigscreen, KDE's shell for large displays that you steer with a remote, and it was ported to Plasma 6 before it fell out of the main release cycle and out of most distributions.",
      "Plasma Bigscreen scores a 5 on lock-in and self-direction, a 4 on power, a 3 on footprint, a 2 on longevity and a 1 on delivery. KDE's wiki lists HDMI-CEC support, and the revival gave it a flatter home screen with app search and a settings sidebar.",
      "The article that covered the revival called it a working but unfinished prototype that still needs a virtual keyboard you can drive with arrows, better support for modern TV remotes, more contributors and a way back into the Plasma release cycle. For now you compile it from source or use KDE's nightly repositories.",
      "Your television runs a full open desktop stack, and the price is being an early adopter. Compare it with Google TV, and with LibreELEC if you want something that is finished today."] },
  { slug: "webos-ose", name: "webOS Open Source Edition", cat: "tv", size: "M", scope: "system", url: "https://www.webosose.org",
    one: "LG's open source edition of the system it has put in its televisions since 2013.", replaces: "Google TV",
    price: "Free", source: "Open source (Apache 2.0 repositories)", platforms: "Raspberry Pi",
    tags: ["Open source", "LG", "For developers"], s: [3, 5, 4, 3, 3, 1],
    body: ["LG has put webOS in its televisions since 2013, and since 2018 anyone can build the open source edition of it for a Raspberry Pi. Palm made webOS for the Palm Pre, HP bought it and opened part of it in 2011, and LG now runs the open source edition as a Linux-based system whose web apps use Enact, a React-based framework.",
      "webOS Open Source Edition scores a 5 on lock-in, a 4 on self-direction, a 3 on footprint, power and longevity and a 1 on delivery. InfoQ reported 85 repositories under the Apache 2.0 licence on its GitHub account, and the first release targeted the Raspberry Pi 3, with version 2.0 in November 2019 adding the Raspberry Pi 4.",
      "It suits people who build things, and it arrives as source code more than as a media box. The early build instructions run through the build-webos repository and a make command, and Raspberry Pi's magazine reported that no official pre-built image had been released then, with a forum member hosting an unofficial one.",
      "You get a real television operating system that you can read, change and run on a cheap board. Compare it with Google TV, and with LibreELEC if you want to watch something tonight."] },
  { slug: "flauncher", name: "FLauncher", cat: "tv", size: "S", scope: "tool", url: "https://github.com/svrooij/flauncher",
    one: "A plain, ad-free grid of apps to replace the Google TV home screen.", replaces: "The Google TV home screen",
    price: "Free", source: "Open source (GPL-3.0)", platforms: "Android TV and Google TV",
    tags: ["Open source", "No ads", "Launcher"], s: [4, 5, 4, 3, 2, 3],
    body: ["Open a Google TV and the first thing you meet is a large section advertising shows on services you may not subscribe to, with the apps pushed into a smaller row below. FLauncher swaps that for a grid of your apps that you can reorder, hide and sort into your own categories, and Popular Science picked it first when it wrote about replacing the stock home screen.",
      "FLauncher scores a 5 on lock-in, a 4 on footprint and self-direction, a 3 on power and delivery and a 2 on longevity. It is built with Flutter, licensed GPL-3.0, lists no ads among its features, and the repository has 118 commits and 88 stars as a GitHub copy of the original project on GitLab.",
      "The README warns that it may be unstable and says it has been tested on a Chromecast with Google TV. The safer install uses the Button Mapper app to send the remote's Home button to FLauncher, while the stronger one disables the default launcher over adb, at your own risk.",
      "It is the same TV with a home screen that holds only your apps. Compare it with Google TV, whose own help page says it sometimes shows ads."] },
  { slug: "jellyfin-androidtv", name: "Jellyfin for Android TV", cat: "tv", size: "S", scope: "tool", url: "https://github.com/jellyfin/jellyfin-androidtv",
    one: "The Jellyfin app for Android TV, Nvidia Shield and Fire TV, showing your own library on the big screen.", replaces: "Streaming apps",
    price: "Free", source: "Open source (GPL-2.0)", platforms: "Android TV, Nvidia Shield, Fire TV",
    tags: ["Open source", "Needs a server", "Your own library"], s: [4, 5, 4, 4, 4, 3],
    body: ["A TV app is only a window, and what you see through it depends on the server behind it. Jellyfin for Android TV is the window for a Jellyfin server you run yourself, and its page describes it as a client for Android TV, Nvidia Shield and Amazon Fire TV devices, so a stick you already own can play your films, shows and music.",
      "Jellyfin for Android TV scores a 5 on lock-in, a 4 on footprint, self-direction, power and longevity and a 3 on delivery. It is licensed GPL-2.0, has about 4,700 stars and 10,381 commits, and installs from Google Play, the Amazon Appstore, F-Droid or the download archive at repo.jellyfin.org.",
      "It needs a Jellyfin server somewhere, on a computer at home or a small box, so the first evening goes on setting that up. The server is the other half of this, and it has its own entry under Jellyfin.",
      "A library that belongs to you gets a remote-friendly screen, on hardware that costs little. Compare it with Google TV, and see Kodi for the all-in-one route."] },
  { slug: "antura", name: "Antura", cat: "kids-languages", size: "S", scope: "tool", url: "https://github.com/vgwb/Antura",
    one: "An open source literacy and language game for kids, born as a game for Syrian children and now teaching five languages.", replaces: "Lingokids",
    price: "Free", source: "Open source (BSD 2-clause code, CC BY 4.0 art)", platforms: "iOS, Android, desktop",
    tags: ["Open source", "Literacy", "Several languages"], s: [3, 5, 5, 4, 4, 3],
    body: ["Learning an alphabet is one of the first walls a child hits at school, and Antura is a game built to get over it, grown out of the Antura Edu App 4 Syria game. The repository calls today's version the award winning open source literacy and language learning game for kids, and it teaches Arabic, Darija, English, French and Polish, along with some culture of France and Poland.",
      "Antura scores a 5 on lock-in and self-direction, a 4 on power and longevity and a 3 on footprint and delivery. The code is released under the BSD 2-clause licence and the art and media under Creative Commons Attribution 4.0, and the repository has 4,616 commits, 126 stars and 60 forks. It is a Unity 6 project that runs on iOS, Android and desktop computers, which makes for a bigger download than a web page.",
      "The README says the project is under heavy development for version 3.0, planned for release in 2026, and the repository invites collaborators. You install an app and hand a child a game that was designed around reading and writing first."] },
  { slug: "gcompris", name: "GCompris", cat: "kids-languages", size: "M", scope: "tool", url: "https://gcompris.net",
    one: "The KDE community's suite of more than 100 educational activities for children aged 2 to 10, with reading and letters among them.", replaces: "Lingokids",
    price: "Free", source: "Open source (AGPL)", platforms: "Windows, Android, GNU/Linux, Raspberry Pi",
    tags: ["Open source", "KDE", "Ages 2 to 10"], s: [4, 5, 4, 5, 4, 4],
    body: ["A parent handing a child the family laptop wants something better than a browser game wrapped in ads, and GCompris is that kind of software, made by the KDE community and described as a high quality educational suite for ages 2 to 10. It has more than 100 activities across reading, arithmetic, science, geography and computer skills, and the interface comes in about 40 languages.",
      "GCompris scores a 5 on lock-in and power, a 4 on footprint, self-direction, longevity and delivery. The software is released under the GNU Affero General Public License and the site is licensed Creative Commons Attribution-ShareAlike 4.0. The current version is 26.2, with installers for Windows, packages for Android from the Play Store and F-Droid, standalone Linux packages plus Flathub and Snap, and a build for Raspberry Pi. The latest macOS build is version 4.3, because the project says it lacks the infrastructure to build and test newer ones.",
      "It is a general suite, so the language part is its reading activities, letters and words, and not a course in a second language. The project asks for support through donations, including a Patreon page, and there is a companion app for teachers on Linux and Windows. The result is something a child can open on a family laptop with no account and nothing sent anywhere."] },
  { slug: "eduactiv8", name: "eduActiv8", cat: "kids-languages", size: "S", scope: "tool", url: "https://www.eduactiv8.org",
    one: "A free, offline set of short activities for children aged 3 to 10, written by a parent and kept up since 2011.", replaces: "Lingokids",
    price: "Free", source: "Open source (GPLv3)", platforms: "Windows, macOS, Linux, Raspberry Pi",
    tags: ["Open source", "Offline", "No tracking"], s: [4, 5, 4, 5, 4, 3],
    body: ["A parent who wants something decent for a child to do at the computer sometimes ends up writing it, and eduActiv8 began that way in 2011 as pySioGame before being renamed in 2017. It now offers short, focused activities for ages 3 to 10 across maths, language, logic and memory, grouped by age with difficulty you can adjust by hand.",
      "eduActiv8 scores a 5 on lock-in and power, a 4 on footprint, self-direction and longevity and a 3 on delivery. The code is GPLv3 and the repository has 441 commits and 49 stars. The site promises no ads, no pop-ups, no accounts and progress kept on the device with no cloud and no tracking, and it works fully offline once downloaded. The interface is translated into more than 20 languages by volunteers.",
      "Its language activities are letter flashcards, alphabet ordering, word building and word mazes, with letter tracing and touch typing alongside. Compiled versions are offered for Windows and macOS and on Linux you run it from source. A Ko-fi page takes optional contributions."] },
  { slug: "lingoplaytime", name: "LingoPlaytime", cat: "kids-languages", size: "S", scope: "tool", url: "https://lingoplaytime.com", disclosure: "author",
    one: "Language games for toddlers in bilingual and multilingual families, with felt and cardboard pictures and no accounts.", replaces: "Lingokids",
    price: "Free, with an iPad app planned", source: "Source available (PolyForm Noncommercial code, CC BY-NC-SA content)", platforms: "Web, in any modern browser",
    tags: ["Source available", "No accounts", "Works offline"], s: [4, 5, 3, 3, 4, 4],
    body: ["A two-year-old does not care about a curriculum, and every tap in LingoPlaytime does something at once, with the games built around tapping and mashing so the youngest players always get an answer. Pigrosoft, a small software company in Berlin, makes it, and the work is credited to a parent and educator there. Children hear real words in 18 languages, up to four at a time, and their own name too, and the games range from a word train and a farm to a piano and a soup pot.",
      "LingoPlaytime scores a 5 on lock-in, a 4 on footprint, longevity and delivery and a 3 on self-direction and power. It is plain static files with no server code and no accounts. The child's name, age group and languages stay in the browser's local storage and the privacy page says they never reach the site. A Forget everything button wipes them, and a button in the settings saves the settings and the words the child has met as a JSON file. Saving for offline takes about 20 MB plus 7 to 11 MB per language, which the home page puts at about 40 MB for two languages, and the site ships a web app manifest so a browser can install it. There are no ads or tracking cookies, and the sounds are played from files on its own site.",
      "The settings are held to open, and there a parent can pick a voice for each language. The code is under the PolyForm Noncommercial licence and the artwork, blog, word lists and recordings under Creative Commons BY-NC-SA 4.0, which the site calls source available and not open source because both forbid commercial use. You can host your own copy, translate it and add a language for noncommercial use. Eleven of the 18 languages have voices pre-recorded with open text-to-speech software, Kokoro for English, Italian, Portuguese and Chinese and Piper for the rest, and the other seven use the voice built into the device, and the word bank lists every word with its picture. The site says every game has been played and tested with a toddler, the maker's own son, and only the German has been checked by a native speaker. Pigrosoft keeps the right to charge for its own versions, and a paid iPad app is planned with no price yet."] },
];

const BENCH = [
  { slug: "microsoft-excel", name: "Microsoft Excel", cat: "spreadsheets", size: "XL", scope: "tool", url: "https://www.microsoft.com/en-us/microsoft-365/excel",
    one: "The spreadsheet that set the standard, free in the browser and rented on the desktop.", replaces: "The tool the spreadsheets here are measured against",
    price: "Free in the browser; Microsoft 365 Personal $99.99 a year", source: "Closed source", platforms: "Windows, Mac, iOS, Android, web",
    tags: ["Benchmark", "Closed source", "Subscription"], s: [2, 2, 3, 1, 3, 5],
    body: ["Plenty of businesses run on one enormous workbook that only one person understands, and that workbook is almost always an Excel file. Excel is the spreadsheet other spreadsheets are compared with, and Microsoft's page says Excel for the web is free for anyone to use online, with 5 GB of cloud storage on the free plan for one person.",
      "The desktop apps come with Microsoft 365, and the page lists Personal at $9.99 a month or $99.99 a year, Family at $12.99 a month or $129.99 a year, and business plans from $7.00 per user a month. Paid plans renew automatically. Excel does its job superbly, so Delivery is a 5, and Power is a 1 because Microsoft sets the price and the terms. Compare it with the tools in Spreadsheets."] },
  { slug: "microsoft-powerpoint", name: "Microsoft PowerPoint", cat: "slides", size: "XL", scope: "tool", url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
    one: "The slide program that gave the world the bullet point, rented by the year.", replaces: "The tool the slide tools here are measured against",
    price: "Free in the browser; Microsoft 365 Personal $99.99 a year", source: "Closed source", platforms: "Windows, Mac, iOS, Android, web",
    tags: ["Benchmark", "Closed source", "Subscription"], s: [2, 2, 3, 1, 3, 4],
    body: ["For most people a presentation is a .pptx file, and the habit of building slides out of bullet points owes a lot to PowerPoint. Microsoft's page says PowerPoint for the web is free for anyone, for one person, with real-time sharing, basic templates and 5 GB of storage, and that sharing live needs the file saved in OneDrive.",
      "The desktop apps are part of Microsoft 365, which the page lists at $9.99 a month or $99.99 a year for Personal and $12.99 or $129.99 for Family, with business plans from $7.00 per user a month. The page pushes Copilot features and an AI-driven design tool. PowerPoint delivers a polished result, so Delivery is a 4, and Power is a 1 because the subscription and the terms are Microsoft's to set. Compare it with the tools in Slides."] },
  { slug: "microsoft-word", name: "Microsoft Word", cat: "writing", size: "XL", scope: "tool", url: "https://www.microsoft.com/en-us/microsoft-365/word",
    one: "The word processor that set the standard, and still sets the terms.", replaces: "The tool the writing apps are measured against",
    price: "Subscription, or one-time Office purchase", source: "Closed source", platforms: "Windows, Mac, iOS, Android, web",
    tags: ["Benchmark", "Closed source", "Subscription"], s: [2,2,3,1,3,4],
    body: ["Most of us call every document a “Word file”, and that habit says what Word did to the market. It set the standard for word processing and by the mid-1990s already held most of it. The .docx format is an open international standard that other programs read, but formatting often shifts when a document leaves Word, and the software itself is proprietary.",
      "Microsoft sells it mostly through a Microsoft 365 subscription that includes its Copilot AI features. A one-time Office purchase still exists, but those perpetual versions miss features added to the subscription. Word does its job superbly, so Delivery is a 4, and Power is a 1 because Microsoft sets the price and the terms. Compare it with the tools in Writing."] },
  { slug: "whatsapp", name: "WhatsApp", cat: "talk", size: "XL", scope: "system", url: "https://www.whatsapp.com",
    one: "The chat app three billion people can't easily leave.", replaces: "The tool the chat apps are measured against",
    price: "Free", source: "Closed source", platforms: "Android, iOS, Windows, Mac, web",
    tags: ["Benchmark", "Closed source", "Needs a phone number"], s: [2,1,2,2,2,5],
    body: ["Most families have one group chat that nobody dares to leave, and for about three billion people that chat lives in WhatsApp. That scale is both its strength and its trap. Messages are end-to-end encrypted with the Signal protocol, which is a real protection, but you need a phone number to join, the app is run by Meta, and what Meta can see about who talks to whom is a long-running worry. Backups are encrypted only if you switch that on, and Meta's AI assistant now sits inside the app.",
      "Leaving costs you your whole circle, because taking your conversations with you is hard and the company has pursued unofficial clients in the past. In the EU the Digital Markets Act requires it to let other services connect, so that grip may loosen. For nearly everyone it simply works, and Delivery is its one top score."] },
  { slug: "adobe-creative-cloud", name: "Adobe Creative Cloud", cat: "design", size: "XL", scope: "system", url: "https://www.adobe.com/creativecloud.html",
    one: "The creative suite that set the standard, rented by the month.", replaces: "The tools the design, photo and video apps are measured against",
    price: "Subscription", source: "Closed source", platforms: "Windows, Mac, iPad, web",
    tags: ["Benchmark", "Closed source", "Subscription"], s: [2,2,2,1,1,4],
    body: ["Ask a designer, photographer or video editor what they work in and the answer is usually one of the apps in Creative Cloud: Photoshop, Illustrator, Premiere Pro and many others under one subscription. The apps are excellent and the industry trades in their formats, so Delivery is a 4.",
      "The software is rented, so your access ends when the payments do. Adobe's own terms say that on an annual plan paid monthly, cancelling after the first 14 days costs 50% of the remaining balance, and after you cancel the account drops to a free membership with 5 GB of cloud storage. In June 2024 the US Federal Trade Commission sued Adobe over how it disclosed cancellation fees and how hard it was to cancel, and Adobe said it would contest the claims. Those are allegations, and we left them out of the score. In March 2026 the US Justice Department announced a proposed settlement of $150 million, half as civil penalties and half as free services, which would require Adobe to disclose the early termination fee up front and make cancelling easy. Compare it with the design tools in the directory."] },
  { slug: "chatgpt", name: "ChatGPT", cat: "local-ai", size: "XL", scope: "system", url: "https://chatgpt.com",
    one: "The assistant that made generative AI mainstream, and a closed service all the way down.", replaces: "The tool the AI assistants are measured against",
    price: "Free; paid plans", source: "Closed source", platforms: "Web, Windows, Mac, iOS, Android",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,3,1,2,4],
    body: ["ChatGPT launched at the end of November 2022 as a free research preview, and within days a great many people were asking it to write their emails. ChatGPT does an enormous range of things well, from drafting to coding to answering questions, and Delivery is a 4. It is a hosted service that runs entirely on OpenAI's servers, so you need an account, a connection and OpenAI's continued goodwill, and you cannot run it yourself.",
      "OpenAI's help pages say that for Free, Plus and Pro users it may use your content to train its models, with an opt-out in the settings. Thumbs up and thumbs down feedback can send the whole conversation into training even after you opt out, and temporary chats are exempt while they stay temporary. The agent features it sells act through your accounts, so using them means trusting one company with a great deal. Compare it with the assistants you can run yourself."] },
  { slug: "claude", name: "Claude", cat: "local-ai", size: "XL", scope: "system", url: "https://claude.ai",
    one: "Anthropic's assistant, a capable hosted service you cannot run yourself.", replaces: "The tool the AI assistants are measured against",
    price: "Free; paid plans", source: "Closed source", platforms: "Web, Windows, Mac, iOS, Android",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,3,2,2,4],
    body: ["A reference librarian who answers any question at the desk is a lovely thing as long as you know who pays the librarian, and Claude, like ChatGPT, is a librarian on its maker's payroll. Claude is a capable assistant for writing, analysis and coding, and Delivery is a 4. Like ChatGPT it is a closed service that runs on its maker's servers, needs an account and cannot be run on your own machine.",
      "It scores a point higher than ChatGPT on Power mostly because of how it handles your data. Anthropic's consumer terms ask Free, Pro and Max users to choose whether their chats may be used to improve Claude, with five years of retention if you say yes and 30 days if you say no, and commercial and API use sit outside that choice. This site was built with help from Claude, so weigh this review with that in mind. It is a hosted product from one company, and the open tools in this category exist to fill that gap."] },
  { slug: "google-drive", name: "Google Drive", cat: "files", size: "XL", scope: "system", url: "https://drive.google.com",
    one: "Free cloud storage that ties your files to one Google account.", replaces: "The tool the file and sync apps are measured against",
    price: "Free to 15 GB, then paid", source: "Closed source", platforms: "Web, Windows, Mac, Android, iOS",
    tags: ["Benchmark", "Closed source", "Free tier"], s: [2,3,2,1,2,5],
    body: ["Drive is where files go when someone says “just put it in the folder”, and Delivery is a 5 because they show up on every device and sharing just works. It also puts your files in one company's hands. The 15 GB of free storage is shared with Gmail and Google Photos, Google holds the encryption keys and so can access your content, and client-side encryption is limited to certain Workspace business plans. Docs, Sheets and Slides use Google's own formats unless you export them.",
      "Leaving is possible but takes effort, and Drive has had rough patches. A 2023 bug in Drive for desktop made some files disappear, a 2023 class action alleges Google deleted files from paying users without enough notice, and free storage has not grown since 2013. Compare it with the sync tools in the directory, which keep your files on devices you own."] },
  { slug: "google-maps", name: "Google Maps", cat: "maps", size: "XL", scope: "system", url: "https://maps.google.com",
    one: "The map most of us use, and one that also learns where we go.", replaces: "The tool the map apps are measured against",
    price: "Free", source: "Closed source", platforms: "Web, Android, iOS",
    tags: ["Benchmark", "Closed source", "Free"], s: [3,2,3,1,3,5],
    body: ["Plenty of us stopped asking for directions the day Google Maps arrived in the pocket. It is used by over a billion people a month and is hard to beat for routes, businesses, reviews and live traffic, so Delivery is a 5. You can download maps for offline use, and Google has been moving Timeline data onto your device: Timeline is off by default, stored on the device, with an optional encrypted backup. Its traffic data is built from crowdsourced locations, which Google says are anonymous.",
      "The map itself is built on data you cannot take with you, and Google raised prices sharply for developers in 2018 with six weeks' notice, so anyone building on it has felt the lack of control. Compare it with the offline, community-run maps in the directory."] },
  { slug: "google-search", name: "Google Search", cat: "search", size: "XL", scope: "system", url: "https://www.google.com",
    one: "The search engine that sets the default for the web, and sells attention to pay for it.", replaces: "The tool the search and news apps are measured against",
    price: "Free", source: "Closed source", platforms: "Web, Android, iOS",
    tags: ["Benchmark", "Closed source", "Ad-funded"], s: [4,3,2,1,3,3],
    body: ["Google handled about 90% of global searches in 2025, “google it” became a verb, and it finds what most people want quickly. In August 2024 a US federal judge ruled that Google held an illegal monopoly over search and search advertising, and found it kept its lead by paying phone makers and browser developers to make it the default. Its revenue comes from ads, and reporters citing internal documents from that case described the product as bloated and overmonetised.",
      "AI Overviews, which reached US users in May 2024, put a generated answer above the results and drew criticism for errors that Google called isolated examples. Google has also been criticised for long-lived cookies that can track searches. It is free and fast, and it shows how a tool can be dominant for good reasons and still leave you few alternatives."] },
  { slug: "google-photos", name: "Google Photos", cat: "photos", size: "XL", scope: "system", url: "https://photos.google.com",
    one: "Effortless photo backup, with your library living in a Google account.", replaces: "The tool the photo apps are measured against",
    price: "Free to 15 GB, then paid", source: "Closed source", platforms: "Web, Android, iOS",
    tags: ["Benchmark", "Closed source", "Free tier"], s: [2,3,3,1,2,5],
    body: ["Google Photos is where a decade of phone pictures quietly ends up, and the automatic backup and search are excellent, so Delivery is a 5. The cost is dependence. Free storage is 15 GB shared across your Google account, backups in original quality count toward it, and Google warns that if you are inactive in Photos for two years or more your content may be deleted.",
      "Google offers an export tool, but your library, albums and face groupings live with Google, and the service is paid for by a company whose business is advertising. Compare it with the encrypted photo tools in the directory."] },
  { slug: "kindle", name: "Amazon Kindle", cat: "books", size: "XL", scope: "system", url: "https://www.amazon.com/kindle",
    one: "The easiest way to buy and read a book, on terms that keep the book Amazon's.", replaces: "The tool the ebook apps are measured against",
    price: "Books and devices sold separately", source: "Closed source", platforms: "Kindle devices, iOS, Android, web",
    tags: ["Benchmark", "Closed source", "Copy protection"], s: [3,1,2,1,1,5],
    body: ["A bookshop that lends you the book is a different kind of shop from one that sells it, and a Kindle store sits closer to lending than most buyers notice. Kindle makes buying and reading a book as easy as it can be, with a huge store, syncing across devices and a good reading experience, so Delivery is a 5. Coverage of Amazon's terms says you are buying a licence to read Kindle books and do not own the books, in formats and with copy protection built around Amazon's own apps and devices.",
      "In February 2025 Amazon removed the option to download Kindle books to a computer and transfer them by USB, which had been the route many readers used to keep their own copies. Your shelf lasts as long as Amazon allows it to. Compare it with the ways of keeping your own books in the directory."] },
  { slug: "pinterest", name: "Pinterest", cat: "collect", size: "XL", scope: "system", url: "https://www.pinterest.com",
    one: "A lovely place to collect ideas, run as an advertising business.", replaces: "The tool the collecting apps are measured against",
    price: "Free", source: "Closed source", platforms: "Web, iOS, Android",
    tags: ["Benchmark", "Closed source", "Ad-funded"], s: [3,2,2,1,2,3],
    body: ["A cork board of magazine clippings is where many a wedding was planned, and Pinterest is that board with advertisers' pins mixed in. Pinterest is a pleasant way to collect visual ideas, and many people love it for that. It requires registration to use, shows promoted pins from advertisers, and its terms give it a broad, sublicensable licence over what you post, though you keep ownership. Copies of content shared with others can remain after you delete your account.",
      "Its business is advertising, with revenue of about US$3.65 billion in 2024, and it has leaned on AI tools to steer discovery. Compare it with the collecting tools in the directory."] },
  { slug: "google-password-manager", name: "Google Password Manager", cat: "passwords", size: "XL", scope: "tool", url: "https://passwords.google.com",
    one: "Passwords built into Chrome and Android, tied to your Google account.", replaces: "The tool the password managers are measured against",
    price: "Free", source: "Closed source", platforms: "Chrome, Android, iOS",
    tags: ["Benchmark", "Closed source", "Free"], s: [3,3,3,1,2,4],
    body: ["Google Password Manager is built into Chrome and Android and needs no setup, so a great many people use it without ever deciding to. When you are signed in to Chrome your passwords are saved to your Google Account, sync across devices and appear at passwords.google.com, and when you are not signed in they stay on your device. You can export your passwords from its settings.",
      "The trade-off is that it puts the keys to all your accounts inside one Google account, owned by a company whose business is advertising, and it works best inside Google's own browser. Compare it with the password managers in the directory."] },
  { slug: "gmail", name: "Gmail", cat: "email", size: "XL", scope: "system", url: "https://workspace.google.com/products/gmail/",
    one: "Excellent email that anchors your whole Google life.", replaces: "The tool the email apps are measured against",
    price: "Free; paid storage", source: "Closed source", platforms: "Web, Android, iOS",
    tags: ["Benchmark", "Closed source", "Free"], s: [2,3,2,1,3,5],
    body: ["Plenty of us have had the same Gmail address longer than the same job. It is excellent mail: it filters spam well, stays up and works everywhere. It also anchors your whole Google life, with 15 GB of free storage shared with Drive and Photos, and an address that only Google can host unless you pay for Workspace and your own domain. Until 2017 Google scanned message text to target ads, and its terms still let it analyse mail to power its own features.",
      "You can leave in principle, because Gmail supports IMAP and POP and Google lets you export your data, but your address, your contacts and years of logins stay behind with the old account. Google also has a record of retiring services, such as Inbox in 2019 and the basic HTML view in 2024. Gmail is hard to fault on delivery and hard to trust on power."] },
  { slug: "instagram", name: "Instagram", cat: "social", size: "XL", scope: "system", url: "https://www.instagram.com",
    one: "Where a huge number of people share photos and short video, paid for by advertising.", replaces: "The tool the social apps are measured against",
    price: "Free", source: "Closed source", platforms: "Web, iOS, Android",
    tags: ["Benchmark", "Closed source", "Ad-funded"], s: [1,2,1,0,1,2],
    body: ["A shop window shows its best things in front, and Instagram is a window the whole world dresses at once. Instagram is free because advertising pays for it, and eMarketer projected that it would account for 50.3% of Meta's US ad revenue in 2025, about $32 billion. The feed leans on infinite scroll, autoplay, notifications and recommendations based on what you did before, and that mix is what our Self-direction question looks at. It does connect people and works on nearly any phone, so Delivery is a 2 and not lower.",
      "US states are suing Meta, and a federal trial over whether these features were built to hook children was under way in August, with no verdict reported. Meta denies it and points to its Teen Accounts. Those are allegations, and we left them out of the score, which rests on the design and the business model as they stand today. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Social feeds."] },
  { slug: "tiktok", name: "TikTok", cat: "social", size: "XL", scope: "system", url: "https://www.tiktok.com",
    one: "A feed of short videos chosen for you by an algorithm, paid for by advertising.", replaces: "The tool the social apps are measured against",
    price: "Free", source: "Closed source", platforms: "Web, iOS, Android",
    tags: ["Benchmark", "Closed source", "Ad-funded"], s: [1,1,1,0,1,2],
    body: ["A radio station that learns which songs you will not switch off is the picture TikTok's For You feed suggests. TikTok is built around a For You feed that chooses short videos for you, and advertising pays for it. In January 2026 a US joint venture led by Oracle, Silver Lake and MGX took over its US operations, with ByteDance keeping a 19.9% stake. US user data and the retrained algorithm are hosted in Oracle's cloud. That changes who holds the data and leaves the way the feed works as it was. It is very good at what it does, so Delivery is a 2.",
      "Arizona's attorney general sued TikTok this month over infinite scrolling, autoplay and reward loops that she says maximise compulsive use among minors, and other states have filed similar cases. Those are allegations, and we left them out of the score, which rests on how the product is built and paid for. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Social feeds."] },
  { slug: "snapchat", name: "Snapchat", cat: "effects", size: "XL", scope: "system", url: "https://www.snapchat.com",
    one: "A camera app built around filters, lenses and messages that disappear, paid for by advertising.", replaces: "The tool the photo effects apps are measured against",
    price: "Free", source: "Closed source", platforms: "iOS, Android, web",
    tags: ["Benchmark", "Closed source", "Ad-funded"], s: [2,2,2,1,2,5],
    body: ["A note passed in class that dissolves after one reading is the appeal of Snapchat's first idea, messages that disappear. Snapchat opens on the camera, and the lenses are what most people know it for. They are well made and fun, so Delivery is a 5. Snap earns most of its money from advertising, and Snapstreaks reward daily use, which is the kind of design our Self-direction question looks at.",
      "Your memories and friends live in the app. Snap faces lawsuits, and those are allegations that we left out of the score. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Photo and video effects."] },
  { slug: "google-news", name: "Google News", cat: "news", size: "XL", scope: "tool", url: "https://news.google.com",
    one: "A news page that picks and orders stories for you, from a company that earns its money from ads.", replaces: "The tool the news readers are measured against",
    price: "Free", source: "Closed source", platforms: "Web, Android, iOS",
    tags: ["Benchmark", "Closed source", "Ad-funded"], s: [2,3,2,1,3,4],
    body: ["A newsagent's rack shows the front pages of many papers, and Google News is a rack where the shelf order is chosen for you. Google News gathers stories from many publishers in one place and is easy to use, so Delivery is a 4. A ranking system chooses what appears and in what order, and its For You section uses what you have read and searched before, and that is the kind of design our Self-direction question looks at.",
      "Google earns most of its money from advertising, and one company's ranking decides much of what many people see first, so Power is a 1. You can leave, since the stories live on publishers' sites, though your reading history stays with Google. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in News and feeds."] },
  { slug: "chrome", name: "Google Chrome", cat: "browsers", size: "XL", scope: "system", url: "https://www.google.com/chrome/",
    one: "The most used browser, made by an advertising company.", replaces: "The tool the browsers here are measured against",
    price: "Free", source: "Closed source", platforms: "Windows, Mac, Linux, Android, iOS",
    tags: ["Benchmark", "Closed source"], s: [2, 3, 3, 1, 3, 5],
    body: ["A house that comes with the furniture already in it is easy to move into, and Chrome comes with half the web's habits installed. Chrome is fast, works with nearly every site and syncs across your devices, so Delivery is a 5. It is the most used browser in the world, and the company that makes it earns most of its money from advertising, so Power is a 1.",
      "Chrome is built on the open source Chromium project, though Chrome itself is closed, and your bookmarks and history sync to a Google account. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Browsers."] },
  { slug: "google-play", name: "Google Play", cat: "apps", size: "XL", scope: "system", url: "https://play.google.com",
    one: "The store that comes with most Android phones.", replaces: "The tool the app stores here are measured against",
    price: "Free", source: "Closed source", platforms: "Android, web",
    tags: ["Benchmark", "Closed source"], s: [2, 2, 2, 1, 3, 5],
    body: ["A shopping mall lets many shops trade under one roof with the landlord setting the rules, which is how Google Play stands to the apps on Android. Google Play comes installed on most Android phones and has nearly every app you could want, so Delivery is a 5. Google sets the rules for what can be listed and keeps a share of what developers earn.",
      "Google has announced plans to require developers to register even when apps are installed outside the store. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in App stores."] },
  { slug: "spotify", name: "Spotify", cat: "music", size: "XL", scope: "system", url: "https://www.spotify.com",
    one: "The most used music streaming service, paid for by ads and subscriptions.", replaces: "The tool the music apps here are measured against",
    price: "Free with ads, or paid", source: "Closed source", platforms: "Web, iOS, Android, desktop",
    tags: ["Benchmark", "Closed source"], s: [2, 1, 2, 1, 3, 5],
    body: ["Walk into a record shop with nearly every song behind the counter, ask for anything, and hear it on the spot, on the condition that the records stay in the shop. Spotify gives you almost any song instantly, with excellent recommendations, so Delivery is a 5. You do not own what you play, and the songs, playlists and listening history sit in the service, so Lock-in is a 1.",
      "Recommendations and autoplay decide much of what many people hear next, and ads pay for the free tier. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Music."] },
  { slug: "amazon-alexa", name: "Amazon Alexa", cat: "home", size: "XL", scope: "system", url: "https://alexa.amazon.com",
    one: "A voice assistant and smart home service that runs through Amazon's cloud.", replaces: "The tool the smart home tools here are measured against",
    price: "Free with a device", source: "Closed source", platforms: "Echo devices, iOS, Android",
    tags: ["Benchmark", "Closed source"], s: [2, 2, 2, 1, 3, 4],
    body: ["A butler who is paid by the shop he orders from would be a strange hire, and a speaker that answers to Amazon asks you to consider something similar. Alexa is easy to use, and the devices are cheap, so Delivery is a 4. Your voice requests are handled in Amazon's cloud, and the system works best with Amazon's own services, so Lock-in and Power are low.",
      "Amazon earns from selling devices and from services around them. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Home & network."] },
  { slug: "microsoft-365", name: "Microsoft 365", cat: "office", size: "XL", scope: "system", url: "https://www.microsoft.com/microsoft-365",
    one: "The office suite that most workplaces run on, sold by subscription.", replaces: "The tool the office tools here are measured against",
    price: "Paid subscription", source: "Closed source", platforms: "Windows, Mac, web, mobile",
    tags: ["Benchmark", "Closed source"], s: [2, 2, 2, 1, 3, 5],
    body: ["Most offices run on the same three file extensions, and Microsoft 365 is the shop that sells the tools for making them. Word and Excel set the standard that most workplaces expect, and files open nearly everywhere, so Delivery is a 5. You pay by subscription, and the apps save to the cloud by default, so leaving takes more work.",
      "Microsoft's formats are published, though complex files do not always open the same elsewhere. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Office, Spreadsheets and Slides."] },
  { slug: "youtube", name: "YouTube", cat: "video", size: "XL", scope: "system", url: "https://www.youtube.com",
    one: "The biggest video site, paid for by advertising and subscriptions.", replaces: "The tool the video apps are measured against",
    price: "Free with ads, or paid", source: "Closed source", platforms: "Web, iOS, Android, TV",
    tags: ["Benchmark", "Closed source", "Ad-funded"], s: [2,3,2,1,3,5],
    body: ["A television with a channel for every hobby is what YouTube feels like, and the schedule is chosen by a machine. YouTube has nearly everything, works on nearly every device and is easy to use, so Delivery is a 5. Advertising pays for it, and its recommendations and autoplay choose much of what plays next, and that is the kind of design our Self-direction question looks at.",
      "Your subscriptions, history and playlists live in a Google account, though Google offers a way to export them. Creators depend on one company's rules and payments, so Power is a 1. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Video."] },
  { slug: "adobe-firefly", name: "Adobe Firefly", cat: "ai-images", size: "XL", scope: "system", url: "https://firefly.adobe.com",
    one: "Adobe's image generator, built to be safe for commercial use and built into Creative Cloud.", replaces: "The tool the AI image makers are measured against",
    price: "Free daily generations; paid plans", source: "Closed source", platforms: "Web, Creative Cloud apps",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,3,2,2,4],
    body: ["Adobe says Firefly was trained on licensed and public domain material, which is a pitch about the pantry as much as the meal. Firefly makes good pictures and slots into the apps many designers already use, so Delivery is a 4. Adobe says its own Firefly image models are trained on licensed content, including Adobe Stock, openly licensed material and public domain work, and that the results can be used commercially. That is a clearer answer on training data than most of the category gives, and it is the main thing it has going for it.",
      "It is a hosted service behind an Adobe ID, so it only works with a connection and an account. Adobe's page says you can start for free with daily generations and that paid subscriptions add more, and the same page lists partner models inside Firefly, such as GPT Image, FLUX and Google's Nano Banana, which carry their own questions because they are not Adobe's. Every generated image carries a small label saying it was made with Firefly. We list it as a yardstick for the open tools and do not recommend it."] },
  { slug: "midjourney", name: "Midjourney", cat: "ai-images", size: "L", scope: "system", url: "https://www.midjourney.com",
    one: "The image generator many people picture first, sold by subscription and run entirely on its servers.", replaces: "The tool the AI image makers are measured against",
    price: "Paid plans from $10 a month; no free trial", source: "Closed source", platforms: "Web, Discord",
    tags: ["Benchmark","Closed source","Hosted","Subscription"], s: [2,2,3,1,2,4],
    body: ["Midjourney is run like a studio that shows off admired pictures and keeps the paintbrushes locked up, so the pictures are yours to look at and the machinery is rented. It makes some of the most admired pictures in the category, so Delivery is a 4. It is also a service you rent. Its own help pages would not load for this review, so the details here come from a third-party pricing guide dated October 2026 and are worth checking: generating requires a paid plan, from about $10 a month, there is no free trial on the website or in Discord, and the private Stealth mode is reserved for the Pro and Mega plans, so images made on cheaper plans are public.",
      "The same guide says Midjourney's terms, effective May 2026, give the company a perpetual licence to reproduce and distribute your prompts and the images you make, and that you can keep using what you create after you cancel. The company is also being sued: Disney and Universal filed a copyright case against it in June 2025. We list it as a yardstick for the open tools and do not recommend it."] },
  { slug: "otter", name: "Otter.ai", cat: "dictation", size: "XL", scope: "system", url: "https://otter.ai",
    one: "A cloud service for transcribing meetings and recordings.", replaces: "The tool the dictation and transcription apps are measured against",
    price: "Free and paid plans", source: "Closed source", platforms: "Web",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,3,1,2,4],
    body: ["Somebody always draws the short straw of taking the minutes, and Otter is a way to hand that straw to a machine. Otter is a hosted service for turning recordings and meetings into text, so your audio goes to its servers to be transcribed. Its privacy policy lists “training our proprietary AI technology on de-identified audio recordings and on transcriptions” among the purposes it processes data for, with consent or legitimate interests as the legal basis, and it notes that these recordings and transcripts may contain personal information.",
      "The same policy says data labeling providers use the data Otter shares to create training and evaluation data, and that AI, cloud, platform support and analytics providers can also handle it. It gives no specific retention period, only storage for as long as necessary or as the law requires. Power is a 1 because a company holds your recordings and sets the terms. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Dictation & transcription."] },
  { slug: "google-translate", name: "Google Translate", cat: "translate", size: "XL", scope: "system", url: "https://translate.google.com",
    one: "The translator most people start with, with a history that saves to your account when you are signed in.", replaces: "The tool the translation apps are measured against",
    price: "Free", source: "Closed source", platforms: "Web, iOS, Android",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [3,3,3,1,3,4],
    body: ["Google Translate is where most people start when a sign or a menu is in a language they cannot read, and Google's help pages describe downloading languages to use offline. Its help says that when you are signed in, your translations automatically save to the cloud, you can review that history on your My Activity page, and your saved translations sync across your devices and can be exported to Google Sheets. You can clear history in the app or on the web.",
      "Google's documentation for its paid Cloud Translation API says it does not use content sent to that API to train its translation features. That statement covers the paid API, a different product from the consumer app. Power is a 1 because one advertising company decides how the service works and what it keeps. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Translation."] },
  { slug: "google-calendar", name: "Google Calendar", cat: "calendar", size: "XL", scope: "system", url: "https://calendar.google.com",
    one: "The calendar most of us share a schedule through, kept inside one big company's account.", replaces: "The tool the calendar apps are measured against",
    price: "Free", source: "Closed source", platforms: "Web, iOS, Android",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,3,2,1,3,5],
    body: ["Google Calendar is where invitations go to arrive, and the schedule for a whole family or company often lives there. Google's help page says content on a personal account is private to you unless you share it, that on a work or school account your administrator may be able to view your calendar, and that Google accesses private content only with your permission or when required by law. It says it processes calendar content for spam filtering, virus detection, malware protection and search within your account, and that data is encrypted in transit and at rest.",
      "The same page says Google does not use information in apps where you primarily store personal content for advertising. Power is a 1 because one company sets the terms and the schedules of everyone you invite sit in its account. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Calendar."] },
  { slug: "zoom", name: "Zoom", cat: "meet", size: "XL", scope: "system", url: "https://zoom.us",
    one: "The video meeting service that set the standard, run as a subscription.", replaces: "The tool the video call tools are measured against",
    price: "Free and paid plans", source: "Closed source", platforms: "Web, desktop, mobile",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,3,1,3,5],
    body: ["In spring 2020 a great many people learned to say you are on mute, and Zoom became the room where schools, offices and family birthdays met. Zoom is a hosted service, so every meeting runs through its servers. Its blog on AI data governance says it does not use any customer audio, video, chat, screen sharing, attachments or other communications-like customer content to train its or third-party AI models, and that safeguards apply to federated AI too. That is Zoom's own statement.",
      "Power is a 1 because one company runs the service and sets the terms, and the tools in this category take the other approach. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Video calls."] },
  { slug: "github-copilot", name: "GitHub Copilot", cat: "code", size: "XL", scope: "system", url: "https://github.com/features/copilot",
    one: "The AI coding assistant built into GitHub and your editor, run by a company that owns the place your code lives.", replaces: "The tool the coding assistants are measured against",
    price: "Free and paid plans", source: "Closed source", platforms: "Editors and GitHub",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,3,1,3,4],
    body: ["A passenger who suggests the next turn before you reach the junction is the idea behind a coding assistant like Copilot. Copilot sits where many developers already work, and that is its great strength and the reason its data policy matters. In a March 2026 update GitHub said that from April 24 it would use interaction data from Copilot Free, Pro and Pro+ for model training unless you opt out under Privacy in your settings. It lists that data as the inputs and outputs, code snippets and context, including code around your cursor, file names, repository structure and your feedback, and says private repository content is excluded only at rest, so Copilot still processes it while you work. Business and Enterprise plans are not affected.",
      "GitHub says the data may be shared with its affiliates, Microsoft among them, and not with third-party model providers, and that earlier opt-outs stay in force. Power is a 1 because one company hosts the service, sets the terms and owns the platform around it. We read the policy post and not the full terms. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Coding agents."] },
  { slug: "elevenlabs", name: "ElevenLabs", cat: "tts", size: "XL", scope: "system", url: "https://elevenlabs.io",
    one: "The hosted voice service people reach for when they want speech that sounds human, paid for in data or money.", replaces: "The tool the text-to-speech tools are measured against",
    price: "Free and paid plans", source: "Closed source", platforms: "Web and API",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,3,1,3,5],
    body: ["A voice actor who can sit in your pocket and read anything aloud would have sounded like a strange promise a generation ago, and ElevenLabs is the commercial version of it. ElevenLabs makes speech that is hard to tell from a person, and that is the reason people use it. It runs on its own servers, so you send your text to the company every time. Its help center says it uses certain data you provide to improve the quality of its audio models for everyone, and that you can switch that off under Terms and privacy, then Data use, with the Improve the models for everyone toggle, and the change covers new data only.",
      "The same page says that by default it does not train on any data from its Enterprise customers. Power is a 1 because one company runs the voices and the terms, and Delivery is a 5 because the voices are good. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Text to speech."] },
  { slug: "openai-codex", name: "OpenAI Codex", cat: "code", size: "XL", scope: "system", url: "https://github.com/openai/codex",
    one: "OpenAI's coding agent for the terminal, with an open-source command line tool that works best with a ChatGPT login.", replaces: "The tool the coding agents are measured against",
    price: "Included with ChatGPT plans; or API pricing", source: "Open source command line tool (Apache-2.0)", platforms: "Mac, Linux, Windows",
    tags: ["Benchmark", "Open source CLI", "Hosted models"], s: [3,4,3,2,4,4],
    body: ["Codex is the odd one among the giants, because the command line tool is Apache-2.0 licensed and sits in a public repository where you can read it. OpenAI's README calls it a coding agent that runs locally on your computer, with builds for Mac, Linux and Windows and installs through npm or Homebrew. The page recommends signing in with a ChatGPT Plus, Pro, Business, Edu or Enterprise plan, and offers an API key as the other route, with extra setup.",
      "The code is open and the models are not, so the agent does its thinking on OpenAI's servers. Power is a 2 because the open tool still leans on one company's accounts and models. We read the repository page and nothing else. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Coding agents."] },
  { slug: "claude-code", name: "Claude Code", cat: "code", size: "XL", scope: "system", url: "https://code.claude.com",
    one: "Anthropic's coding agent for the terminal and editors, a closed tool that talks to Anthropic's servers.", replaces: "The tool the coding agents are measured against",
    price: "Included with Claude plans; or API pricing", source: "Closed source", platforms: "Terminal, editors, desktop, web",
    tags: ["Benchmark", "Closed source", "Hosted models"], s: [3,2,3,1,4,4],
    body: ["A contractor working in your house needs a key, and an agent working in your project is the same deal, which makes the question of where your data goes unusually concrete. Claude Code does real work in a real project, and its docs are unusually open about where your data goes. Anthropic says that on Free, Pro and Max plans it will train new models on your data, Claude Code included, when the setting that allows it is on, with five years of retention if it is on and 30 days if it is off. Team, Enterprise and API use fall under commercial terms with no training and a standard 30 days. Usage metrics go out by default on the Claude API and can be turned off with DISABLE_TELEMETRY, and sending feedback with /feedback uploads the conversation.",
      "Use is governed by Anthropic's Consumer or Commercial Terms and the page carries an all rights reserved notice, so it is not open source. Anyone who bundles it in a product has to run the binary unmodified, and each end user needs their own credentials. Power is a 1 because one company runs the models and sets the terms. This site was built with help from Claude, so weigh this review with that in mind. As of October 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Coding agents."] },
  { slug: "miro", name: "Miro", cat: "whiteboards", size: "XL", scope: "system", url: "https://miro.com",
    one: "The online whiteboard many teams use for workshops, sold per seat.", replaces: "The tool the whiteboards here are measured against",
    price: "Free plan; paid from $8 per member per month, billed yearly", source: "Closed source", platforms: "Web",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,1,3,1,1,3],
    body: ["The story goes that the Post-it note grew out of a glue that barely stuck, and Miro is that note with a wall that never runs out: a shared canvas in a browser where a team drops sticky notes, arrows, frames and templates and moves them around together. On its free plan you can create as many boards as you like, but according to Miro's own help page only the three most recent stay editable, and older ones turn view-only until you delete a board, copy one or upgrade.",
      "Miro scores a 3 on self-direction and delivery, a 2 on footprint and a 1 on lock-in, power and longevity. Its export page lists images, PDF and CSV, with the free plan limited to small images and PDFs, CSV carrying only the text from notes, tables, cards and shapes, and no backup file mentioned that you could load back into an editor. An export API that produces a ZIP with the board as SVG, PDF or HTML plus JSON files for comments and collaborators is part of the Enterprise plan, and its documentation describes it as made for archiving.",
      "The pricing page lists Starter at $8 per member per month, Business at $20 and Enterprise by quote, all billed yearly, with private boards, visitor editing and high resolution exports on the paid plans, and boards on the free plan are visible to the whole team. Miro's help article says it does not use AI interactions to train or fine-tune models and describes an admin setting called Use data for Miro AI improvements that can be switched off.",
      "In practice it is a wall your whole team can stand at, as long as the three boards you care about stay on top of the pile and someone keeps paying for the rest. As of November 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Whiteboards & diagrams."] },
  { slug: "google-analytics", name: "Google Analytics", cat: "analytics", size: "XL", scope: "system", url: "https://marketingplatform.google.com/about/analytics/",
    one: "Google's free analytics service for websites, made by an advertising company.", replaces: "The tool the analytics tools here are measured against",
    price: "Free", source: "Closed source", platforms: "Web",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,2,2,1,2,3],
    body: ["A shopkeeper with a hand clicker at the door can tell you how many people came in and nothing about who they were, and Google Analytics is that clicker wired to one of the largest advertising companies. It measures visits to a website or app, and Google's help pages say it collects first-party cookies, data about the device and browser, the IP address, and on-site or in-app activity, though they say IP addresses are not logged or stored.",
      "Google Analytics scores a 3 on delivery, a 2 on footprint, lock-in, self-direction and longevity and a 1 on power. By default its tags set two cookies, _ga and _ga_ followed by a container ID, and both last two years, though an admin can change that from immediately up to 25 months. Google says it does not share Analytics data without the customer's authorization and acts as a data processor under GDPR, and it describes sharing settings that customers control, with the caveat that data may still be used as needed to maintain and protect the service.",
      "Customers may also choose to use the data for personalization or advertising. Retention can be shortened or lengthened, and deleting one person's data through the User Deletion API or the User Explorer report does not delete the aggregate data tied to that person, such as the pages they visited.",
      "In practice it is a free dashboard with a long reach, set up by pasting a tag into your pages, and it lives in an account at a company that sells advertising. As of November 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Website analytics."] },
  { slug: "mailchimp", name: "Mailchimp", cat: "email-marketing", size: "XL", scope: "system", url: "https://mailchimp.com",
    one: "The best-known email marketing service, owned by Intuit.", replaces: "The tool the email tools here are measured against",
    price: "Free plan, then paid plans", source: "Closed source", platforms: "Web",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,3,2,1,3,3],
    body: ["A mailing list on a hosted service is a bit like a shop in a rented mall: the foot traffic is real and so is the lease. Mailchimp is the mall most small senders know, and Intuit announced in September 2021 that it would buy it for about $12 billion, a deal that closed on 1 November 2021, with the press release citing 800,000 paying customers.",
      "Mailchimp scores a 3 on lock-in, longevity and delivery, a 2 on footprint and self-direction and a 1 on power. The free plan allows 250 contacts and up to 500 sends a month or 250 a day, one seat and one audience, with no automation flows, no scheduling and Mailchimp branding left on. From Berlin its pricing page showed Essentials at €24.12 and Standard at €40.95 a month for 501 to 1,500 contacts, rising to €100.10 and €122.85 at 5,001 to 10,000, with Premium from €318.51, all after a 14-day trial.",
      "You can take your data with you, and not all at once: an account export arrives as one ZIP of contacts, campaign HTML, templates and reports, limited to one export every 24 hours and sometimes taking up to a day. Deleted audiences are not kept, and landing pages and ad content are not part of the export. The contacts and campaigns can be re-imported.",
      "In practice it is a polished dashboard with a long reach and a price that follows your list. As of November 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Email marketing."] },
  { slug: "patreon", name: "Patreon", cat: "donations", size: "XL", scope: "system", url: "https://www.patreon.com",
    one: "The best-known site for paying the people who make things, run by a company that takes a share.", replaces: "The tool the donation tools here are measured against",
    price: "10% of income for new pages, plus processing", source: "Closed source", platforms: "Web, iOS and Android",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2,3,2,1,3,4],
    body: ["A busker's case on a busy street collects from people who were already walking past, and Patreon is a case that follows the busker home. Its pricing page says it is free to start and takes 10% of the income you earn, and its creator fees overview says that standard 10% plan applies to pages published after 4 August 2025. Pages older than that stay on a legacy plan, and the same overview lists them as Founders at 5%, Pro at 8% and Pro plus Merch at 11%, with the Founders plan closed to new creators since 7 May 2019 and the other two closed since 4 August 2025.",
      "Patreon scores a 4 on delivery, a 3 on lock-in and longevity, a 2 on footprint and self-direction and a 1 on power. The pricing page lists subscriptions, membership tiers, one-time payments, newsletters, native video and livestreaming, free trials and discounts and podcast hosting, and says Patreon handles payments and taxes. The fees overview adds payment processing, and its table for legacy pages lists 2.9% plus $0.30 on card payments above $3 with a US dollar payout and 5% plus $0.10 on payments of $3 or less, along with a 2.5% fee on any payment made in a currency different from your payout currency, a payout fee that depends on method and currency, and Apple's 30% charge on purchases made in the iOS app. Sales of posts and digital products carry a platform fee of 5% to 12% depending on the plan.",
      "The standard plan includes a hosted page, monthly and annual memberships, digital product sales, video hosting of up to 100 hours a month once you have paying fans, community chats and polls, and audience insights. The overview says an older page moves onto it when you unpublish the page, even briefly, when Patreon unpublishes it for any reason, or when you republish after 4 August 2025.",
      "The pricing page lists exportable email lists. In practice it is the place where supporters already have an account, with a tenth of your income going to the platform. As of November 2026 this is our opinion, based on public sources, and if you spot an error, write to hello@toolsforconviviality.org and we will check it and correct it. Compare it with the tools in Donations & memberships."] },
  { slug: "manus", name: "Manus", cat: "agents", size: "XL", scope: "system", url: "https://manus.im",
    one: "A hosted agent that takes a goal and hands back the finished work, and one whose owners changed twice in a year.", replaces: "The tool the personal agents are measured against",
    price: "Free plan; paid plans from $20 a month", source: "Closed source", platforms: "Web, Mac, Windows, iOS, Android",
    tags: ["Benchmark", "Closed source", "Hosted agent"], s: [2, 2, 2, 1, 1, 4],
    body: ["Most people who hand a task to an agent want to describe the job and come back to a result, and Manus is built for exactly that. Its own comparison page says it takes a goal and plans, executes and delivers a finished result, runs tasks in a secure sandbox, and works through a web app and desktop and mobile apps, and it lists a free plan with paid plans from $20 a month.",
      "The ownership story is the part that matters here. Press reports said Meta agreed to buy Manus for about $2 billion, and on 11 August 2026 Manus announced it was returning to independent operations after Chinese regulators intervened. According to a summary of that announcement, data created by certain users since 29 December 2025 was to be deleted, with free backups available until 23 August 2026 and a restoration portal opening afterwards, and Manus said this was a regulatory step and not a security incident. Reports of a Tencent-led buyback came from unnamed sources.",
      "Manus scores a 4 on Delivery because it does the job it advertises. It scores a 1 on Power and on Longevity, since the company can change hands and the terms with it, and a 2 on footprint, lock-in and self-direction, because your tasks and files live on its servers and a backup window came with a deadline. Compare it with the tools in Personal agents."] },
  { slug: "notion", name: "Notion", cat: "notes", size: "XL", scope: "system", url: "https://www.notion.com",
    one: "The notes, wiki and database workspace that millions of teams keep their thinking in.", replaces: "The tool the notes apps are measured against",
    price: "Free; Plus $10 and Business $20 per member per month", source: "Closed source", platforms: "Web, desktop and mobile apps",
    tags: ["Benchmark", "Closed source", "Hosted"], s: [2, 2, 2, 1, 3, 4],
    body: ["Plenty of teams run on a wiki that began as one person's tidy page, and Notion is where many of those pages grew up, with notes, documents, databases and project boards all held in one hosted workspace. Notion Labs, Inc. runs it from San Francisco, and everything lives on its servers, so your notes are only as available as the company and your connection allow.",
      "The pricing page lists a free plan with 7 days of page history and 5 MB files, Plus at $10 and Business at $20 per member per month with 30 and 90 days of history and 5 GB files, and says yearly billing saves up to 20%. A workspace with several members is limited in how many blocks it can hold on the free plan. Notion AI is a limited trial on Free and Plus, and Business includes its agent.",
      "Leaving is possible but clumsy. The help page says you can export pages as PDF, HTML or Markdown, databases as CSV, and a whole workspace from Settings, but the file arrives by email link that expires after 7 days, can take up to 30 hours to build, and cannot be uploaded again to recreate the workspace. Callouts export as HTML because Markdown has no equivalent. Notion delivers very well, so Delivery is a 4, and Power is a 1 because the company sets the terms and the price. Compare it with the tools in Notes."] },
  { slug: "squarespace", name: "Squarespace", cat: "websites", size: "XL", scope: "tool", url: "https://www.squarespace.com",
    one: "The design-led website builder whose name many people use for the whole idea.", replaces: "The tool the website builders here are measured against",
    price: "From $19 a month billed yearly", source: "Closed source", platforms: "Web",
    tags: ["Benchmark", "Closed source", "Subscription"], s: [2, 2, 3, 1, 3, 4],
    body: ["Squarespace has sponsored so many podcasts and videos that for many people its name stands for the idea of making your own website. In 2024 it agreed to be taken private by the investment firm Permira in a deal Permira announced at $6.9 billion.",
      "Its pricing page lists Basic at $19 a month, Core at $29, Plus at $49 and Advanced at $99, all billed yearly with 30% off the monthly price, and a 14-day free trial with no card needed. Every plan includes hosting and unlimited bandwidth, and the plans differ in store features, with a 2% fee on online store sales on Basic and none above it, and card rates through Squarespace Payments that fall from 2.9% plus $0.30 on Basic to 2.5% plus $0.30 on Advanced.",
      "Leaving takes work. Squarespace's help page says an export can only be a file in WordPress format, that it carries layout pages, one blog page with its posts and up to 1,000 comments per post, and text and image blocks, and that store pages, portfolio pages, drafts, style settings and custom CSS stay behind. Trial sites cannot be exported, and content cannot move from one Squarespace site to another. Squarespace scores a 4 on Delivery for its polished sites and a 1 on Power, since the price and the platform are the company's to set. Compare it with the tools in Websites."] },
  { slug: "wix", name: "Wix", cat: "websites", size: "XL", scope: "tool", url: "https://www.wix.com",
    one: "A drag-and-drop site builder with a free plan, where the site has to stay on Wix.", replaces: "The tool the website builders here are measured against",
    price: "Free with Wix branding; from $17 a month billed yearly", source: "Closed source", platforms: "Web",
    tags: ["Benchmark", "Closed source", "Subscription"], s: [2, 1, 3, 1, 3, 4],
    body: ["Suppose you spent a year decorating a rented flat under rules that said nothing could leave the building, and you have the shape of the deal Wix offers. Creating a site is free, and the help page says a Wix site has to be hosted and operated on Wix's servers, because its architecture does not support external hosting.",
      "The plans page lists Light at $17 a month, Core at $29, Business at $39 and Business Elite at $159, all as yearly prices, with 2 GB, 50 GB, 100 GB and unlimited storage and room for 2, 5, 10 and 100 collaborators. Prices vary by location, and a Premium plan lets you connect your own domain and remove Wix branding. Most plans include a voucher for one year of a free domain, which only works on a new domain bought from Wix.",
      "The one workaround Wix describes is embedding the site somewhere else, and it says it cannot provide support for that and may lose control of how the site looks or works. Wix scores a 1 on Lock-in and a 4 on Delivery, since it gets a working site up with little effort. Compare it with the tools in Websites."] },
  { slug: "remove-bg", name: "remove.bg", cat: "remove-bg", size: "XL", scope: "tool", url: "https://www.remove.bg",
    one: "The one-click background remover that is leaving the web to live inside Canva.", replaces: "The tool the background removers here are measured against",
    price: "Standalone site closes on 1 December 2026", source: "Closed source", platforms: "Web, mobile app, API",
    tags: ["Benchmark", "Closed source", "Closing"], s: [2, 2, 3, 1, 1, 4],
    body: ["Removing the background from a photo used to mean tracing around the subject for an hour with a pen tool, and remove.bg made it one upload. Its home page now carries a notice that its background removal is moving to Canva and that the standalone website will no longer be available from 1 December 2026 at 9:00am CET.",
      "Canva acquired remove.bg in 2021, according to AlternativeTo. The page describes bulk editing of up to 500 images per minute, integrations with Figma, Photoshop and Zapier, a mobile app and an AI background generator, and the site links to API documentation. Photos go to remove.bg's servers to be processed.",
      "remove.bg scores a 4 on Delivery, a 3 on Self-direction, a 2 on Footprint and Lock-in and a 1 on Power and Longevity, because the decision to close the site belongs to Canva and the standalone product will not outlast the year. Compare it with the tools in Remove backgrounds."] },
  { slug: "lingokids", name: "Lingokids", cat: "kids-languages", size: "L", scope: "tool", url: "https://lingokids.com",
    one: "A subscription app of more than 4,000 games, songs and shows for ages 2 to 8, with Disney and Blippi inside.", replaces: "The app the kids' language games here are measured against",
    price: "$13.49 a month or $161.88 a year on its website, after a 7-day trial", source: "Closed source", platforms: "iOS, Android, Amazon, web",
    tags: ["Benchmark", "Closed source", "Subscription"], s: [2, 2, 1, 2, 3, 4],
    body: ["Lingokids began as an English-learning app and has grown into something closer to a children's television channel with homework, with its App Store page promising more than 4,000 games, songs and shows, Disney, Blippi and Pocoyo characters, and activities made with NASA and Oxford University Press. The company says it is kidSAFE certified and ad-free, and the app is made by Monkimun Inc for ages 2 to 8.",
      "Lingokids scores a 4 on Delivery, a 3 on Longevity, a 2 on Footprint, Lock-in and Power and a 1 on Self-direction. The app is 253 MB, closed source, and Plus costs $13.49 a month or $161.88 a year when you subscribe on its website, after a 7-day free trial, with App Store and Google Play prices set by those stores. Its own reply to a reviewer says the free Basic version includes 10 games that refresh regularly.",
      "Plus adds progress reports, up to four child profiles and offline play. The App Store listing says the developer may use identifiers to track you across other companies' apps and websites, and lists purchases, contact info, user content, usage data and diagnostics as data linked to you. Compare it with the tools in Language apps for kids."] },
  { slug: "google-tv", name: "Google TV", cat: "tv", size: "XL", scope: "system", url: "https://tv.google",
    one: "The Google home screen and apps platform built into many smart TVs and streaming boxes.", replaces: "The software the TV alternatives here are measured against",
    price: "Included with the TV or streamer", source: "Closed source", platforms: "Smart TVs and streaming boxes that ship with it",
    tags: ["Benchmark", "Closed source", "Advertising"], s: [3, 2, 1, 1, 3, 5],
    body: ["Switch on a Google TV and the screen is arranged by what Google, advertisers and your watch history have to say, with your apps in the smaller print. Google's help page says the home screen is shaped by your location and language, what is popular, the services you have added, your watchlist, searches, purchases and watch activity, and that the platform sometimes shows ads, labelled as advertisements, for which it is paid by the advertiser.",
      "Google TV scores a 5 on delivery, a 3 on footprint and longevity, a 2 on lock-in and a 1 on self-direction and power. It comes with the device, so there is nothing to install, and on some devices you can choose a basic TV mode at setup, though the help page says that mode leaves out any feature that needs a Google Account.",
      "Apps only mode hides the recommendations for a profile but, according to the same page, shows installed apps and sponsored content instead. In December 2024, 9to5Google reported a new banner under the Continue Watching row, first used for a game campaign that also ran in other rows.",
      "Linking a subscription from another service can share data from it with Google apps and services, the help page says. Compare it with the tools in Smart TV software."] },
].map(t => Object.assign(t, { bench: true }));

const HL = {
"libreelec": ["A tiny operating system that boots a PC or Raspberry Pi straight into Kodi", "GPLv2, a non-profit fork of OpenELEC begun in 2016", "Release table lists 12.2.1 on 3 November 2025 with Kodi 21.3"],
"osmc": ["A Kodi-based system for Raspberry Pi and its own Vero boxes", "Donations pay for hardware, hosting and development", "November 2025 update added Kodi 21.3 and Dolby Vision on the Vero V"],
"plasma-bigscreen": ["KDE's television shell, revived in July 2025", "Ran a browser, Kodi and SuperTuxKart on a Raspberry Pi 5", "A working prototype: compile it or use KDE's nightly repositories"],
"webos-ose": ["LG's open source edition of the system in its TVs since 2013", "85 repositories under Apache 2.0, first for the Raspberry Pi 3", "A platform for builders that arrives as source code"],
"flauncher": ["An ad-free grid of apps to replace the Google TV home screen", "GPL-3.0 Flutter app with 118 commits and 88 stars", "Install with Button Mapper, or disable the default launcher over adb"],
"jellyfin-androidtv": ["The Jellyfin client for Android TV, Nvidia Shield and Fire TV", "GPL-2.0, about 4,700 stars and 10,381 commits", "Installs from Google Play, Amazon Appstore, F-Droid or repo.jellyfin.org"],
"google-tv": ["The home screen built into many smart TVs and streaming boxes", "Google's help page says it sometimes shows ads, paid for by the advertiser", "Basic TV mode on some devices skips the Google Account but drops its features"],
"antura": ["An open source literacy game that teaches Arabic, Darija, English, French and Polish", "BSD code and CC BY 4.0 art, with 4,616 commits", "Runs on iOS, Android and desktop as a Unity app"],
"gcompris": ["More than 100 activities from the KDE community for ages 2 to 10", "AGPL licensed, on Windows, Android, Linux and Raspberry Pi", "Language work is reading, letters and words in a general suite"],
"eduactiv8": ["Short activities for ages 3 to 10 that work fully offline", "GPLv3 code, no accounts, no ads and nothing in the cloud", "Language activities are letters, word building and word mazes"],
"lingoplaytime": ["Toddler games in 18 languages that start on the first tap", "No accounts, and the child's name stays in the browser", "Source available for noncommercial use, with a paid iPad app planned"],
"lingokids": ["More than 4,000 games, songs and shows for ages 2 to 8", "Plus costs $13.49 a month or $161.88 a year on its website", "The App Store label lists identifiers used to track across other companies' apps"],
"backgroundkiller": ["Removes backgrounds in your browser, and the page never sends your photo anywhere", "Free, no account, MIT licensed code, free for commercial use, PNG or WebP at full size", "Works offline and installs as an app, and you can host your own copy from a zip"],
"rembg": ["A command, Python library or server that cuts backgrounds out of images locally", "MIT licensed, about 25,300 stars, models download on first use", "The default model needs a paid agreement for commercial use"],
"withoutbg": ["Open weights and a Mac app that remove backgrounds without a network", "SDK is Apache-2.0; the hosted API gives 50 free credits", "Pro Model Self-Host costs 3,600 euros plus VAT, once"],
"backgroundremover": ["Removes backgrounds from images and from video, from one command", "MIT code and Apache 2.0 models, about 8,200 stars", "Needs Python, PyTorch and ffmpeg"],
"imgly-background-removal": ["A JavaScript library that removes backgrounds inside the browser", "AGPL-3.0, with other licences from IMG.LY on request", "A building block for developers, not an app"],
"remove-bg": ["The one-click background remover owned by Canva since 2021", "Its standalone site closes on 1 December 2026", "Background removal is moving into Canva"],
"wordpress": ["Free publishing software under the GPL, run on your own host", "Themes and plugins add a shop, forms or memberships", "Automattic and WP Engine are in a legal dispute over WordPress.org"],
"publii": ["A desktop app that builds a static site on your own computer", "GPL-3.0, publishes to GitHub Pages, Netlify, S3 or FTP", "Themes come free and premium"],
"silex": ["A visual builder for static sites from a French non-profit", "AGPL, free, with hosting included on the official instance", "Start at v3.silex.me or self-host"],
"webstudio": ["A visual builder for people who want control over CSS", "Free plan, Pro $15 a month billed yearly, and AGPL core code", "Export and deploy to GitHub Pages, Netlify, Cloudflare Pages or Vercel"],
"neocities": ["Free hosting for hand-made sites, 1 GB and 200 GB bandwidth", "Supporter is $5 a month for 50 GB, custom domains and SFTP", "No advertising and no investors"],
"bear-blog": ["A blog with no trackers, scripts or stylesheets, about 2.7 kb a page", "Custom domains, RSS, newsletters and free themes", "The licence forbids offering it as a hosted service"],
"carrd": ["One-page sites, free for three, Pro from $19 a year", "Pro adds custom domains, forms, embeds and analytics", "Pro Plus downloads a site as a zip of HTML, CSS and JS"],
"squarespace": ["The design-led site builder sponsored on countless podcasts", "From $19 a month billed yearly, with a 14-day trial", "Export is a WordPress-format file of some page types"],
"wix": ["A drag-and-drop builder with a free plan that shows Wix branding", "Light $17, Core $29, Business $39 a month billed yearly", "Wix says the site has to be hosted on its servers"],
"aider": ["Edits your files from a terminal, using almost any model including local ones", "Apache-2.0, free, and your model provider is the only bill", "Needs pip and a terminal"],
"cline": ["Edits files and runs commands in your editor, terminal or desktop, with local models supported", "Apache-2.0, made by a company called Cline Bot Inc", "A wide range of surfaces, from JetBrains to chat connectors"],
"opencode": ["Works with any model provider you give an API key", "MIT licensed, from a company called Anomaly", "A paid model service called Zen sits beside the free tool"],
"kilo-code": ["Runs in VS Code, JetBrains and the terminal, and bills models at provider prices", "MIT licensed, and its command line tool is a fork of OpenCode", "A company runs it"],
"zed": ["An editor with a setting that disables all the AI", "GPL-3.0-or-later with some Apache parts, from a for-profit company", "For its own AI service Zed says it never trains on your code"],
"github-copilot": ["Built into GitHub and your editor, run by the company that hosts your code", "From April 24 GitHub uses Free, Pro and Pro+ interaction data for training unless you opt out", "Business and Enterprise plans are not affected"],
"anythingllm": ["Chats with your documents on Mac, Windows, Linux or Docker, using local or cloud models", "MIT licensed, from a company that also sells a hosted version", "Anonymous telemetry is on by default and can be turned off"],
"librechat": ["One self-hosted chat site for many AI providers, agents and tools", "MIT licensed, kept going by a small team with a sponsor link", "Setting it up means Docker or Helm"],
"open-webui": ["A self-hosted AI interface that works with Ollama", "From version 0.6.6 the licence carries a branding clause and is not OSI-approved", "Removing the branding needs 50 or fewer users or an enterprise licence"],
"chatbox": ["Desktop chat client for models you choose, with data kept on your device", "GPLv3, titled Community Edition", "Free trial with a daily quota, hosted plans from $3.99 a month"],
"khoj": ["Answers from your notes and the web in a browser, Obsidian, Emacs or WhatsApp", "AGPL-3.0, self-hostable, with a cloud app next to it", "The page calls it community-sustained and promotes a newer project"],
"piper": ["Turns text into speech on your own computer with one pip install", "GPL-3.0, and the Open Home Foundation is looking for maintainers", "Built for developers, with no window to click in"],
"kokoro": ["An 82 million parameter model with Apache-licensed weights, 8 languages and 54 voices", "Trained by one person using the StyleTTS 2 architecture", "Needs Python and espeak-ng to run"],
"chatterbox": ["Voice cloning and speech in 23 or more languages, run locally", "MIT licensed, from Resemble AI, a company that sells voice products", "Every output carries a Resemble AI watermark"],
"espeak-ng": ["A compact speech synthesizer covering more than 100 languages and accents", "GPL version 3 or later, descended from Jonathan Duddington's engine", "Sounds more robotic than neural voices, and other tools build on it"],
"sherpatts": ["Android speech engine using Piper or Coqui voices, offline after a one-time download", "GPL-3.0 only, made by one developer, version 3.4 from July 2026", "F-Droid flags the model download and lists broad network permissions"],
"elevenlabs": ["A hosted service, so your text goes to ElevenLabs servers", "It uses certain user data to improve its audio models unless you switch the Data use toggle off", "By default it does not train on Enterprise customer data"],
"open-interpreter": ["A terminal coding agent built to get good results from cheaper open models", "Apache-2.0, a fork of Codex, with commands run in a sandbox", "The original Python project survives only as a community fork"],
"openai-codex": ["An open-source terminal coding agent from OpenAI, Apache-2.0", "Recommends signing in with a ChatGPT plan, with an API key as the other route"],
"claude-code": ["A closed coding agent that sends your prompts and code to Anthropic's servers", "Consumer plans train models when the setting is on, with 5 years of retention, or 30 days when off", "Metrics are on by default and can be switched off"],
"nanobot": ["A self-hosted assistant for a web page, a terminal and nine chat apps", "MIT licensed, with local models through Ollama or vLLM", "The web page listens on localhost by default"],
"nanoclaw": ["Runs each agent in a Linux container with credentials kept outside it", "MIT licensed, with Claude Code as the default and local models as an add-on", "Anonymous setup diagnostics, and a free account for the prebuilt image"],
"ironclaw": ["Runs untrusted tools in WebAssembly sandboxes, with secrets kept away from them", "Apache-2.0 or MIT", "Onboarding uses a provider API key"],
"moltis": ["One Rust binary that runs a persistent assistant on a Pi, a Mac Mini or a server", "MIT licensed, with every command run in a sandboxed container"],
"kodi": ["A TV-friendly media centre for the video and music you own", "Open source, backed by a nonprofit foundation", "Third-party add-ons vary a lot in quality"],
"newpipe": ["Watch YouTube with no account and no ads", "Subscriptions stay on your device", "Can break when YouTube changes"],
"freetube": ["Watch YouTube on the desktop with no Google account", "Subscriptions and history stay on your computer", "Can break when YouTube changes"],
"strawberry": ["Plays and organises music files you own", "Reads nearly every audio format", "Windows and Mac builds go to sponsors"],
"mopidy": ["A music server you control from your phone", "Extensions add files, radio and other sources", "Made for people who like to tinker"],
"ampache": ["Streams your own music collection from a web page", "Has served personal libraries for over a decade", "Needs a server and your own files"],

"firefox": ["Open source, made by a nonprofit foundation", "Runs on its own engine, so the web does not depend on one browser", "About 86% of Mozilla's 2024 revenue came from Google"],
"tor-browser": ["Sends traffic through volunteer relays to hide your location", "Built on Firefox, made by a nonprofit", "Slower, and some sites block it"],
"librewolf": ["Firefox that aims to remove all telemetry, with uBlock Origin included", "A community project", "The strict defaults can break sites"],
"mullvad-browser": ["Makes your browser look like everyone else's", "Made with the Tor Project by a VPN company", "Faster than Tor since it skips the Tor network"],
"ladybird": ["A brand-new engine, with no link to an ad business", "Run by a nonprofit", "Still in development, so not ready for daily use"],
"chrome": ["The most used browser, made by an ad company", "Built on open source Chromium, but Chrome itself is closed", "Syncs to a Google account"],
"f-droid": ["Only free and open source apps, built from source", "Warns when an app tracks you or shows ads", "A smaller catalogue, missing most big names"],
"obtainium": ["Installs apps straight from their makers' pages", "No account and no store in the middle", "Some sources work by scraping, which can break"],
"aurora-store": ["An unofficial open source client to Google Play", "An unofficial client, so it can break", "Depends on Google's servers"],
"izzyondroid": ["Adds more open source apps to F-Droid", "Apps are official builds from their developers", "Added to F-Droid as a separate repository"],
"flathub": ["The main app store for Linux, across distributions", "Each app shows the permissions it asks for", "Does not require every app to be open source"],
"google-play": ["Comes installed on most Android phones", "Google sets the rules and takes a share of sales", "Nearly every app is here"],
"vlc": ["Plays almost any file, on almost any device", "No ads, no account, no tracking", "Made by a nonprofit since the early 2000s"],
"jellyfin": ["Streams your own films and music from your own server", "Volunteer made, free and open source", "Needs a library and a computer to host it"],
"navidrome": ["Streams your own music from a small server", "Works with many apps", "You supply the music"],
"mpv": ["A bare window that plays almost anything", "Shaped by a text config file", "Poor fit if you want menus and buttons"],
"funkwhale": ["Servers run by communities that connect to each other", "Music, podcasts and radio", "A nonprofit collective maintains it, with NLnet funding"],
"spotify": ["Almost any song instantly, with good recommendations", "You rent the music and the playlists live in the service", "The free tier is paid for by ads"],
"home-assistant": ["Runs your home on your own hardware, with local control", "Supports thousands of device types", "Has a real learning curve"],
"esphome": ["Build your own sensors and switches from cheap chips", "Devices talk to your hub with no vendor cloud", "Still means handling some hardware"],
"zigbee2mqtt": ["One adapter replaces each brand's hub", "Devices and data stay in your home", "Needs tinkering"],
"pi-hole": ["Blocks ads and trackers for every device on your network", "Runs on a small always-on computer", "Can break some sites"],
"openhab": ["Open source home automation that runs on your own computer", "Runs on your own computer, offline", "Setup is closer to a project"],
"amazon-alexa": ["Easy to use, with cheap devices", "Voice requests are handled in Amazon's cloud", "Works best with Amazon's own services"],
"libreoffice": ["Documents, spreadsheets and slides in one free suite", "Saves in the open ODF format", "Complex Microsoft files can shift"],
"onlyoffice": ["Handles Microsoft formats very well", "Run it on your own server or use the desktop apps", "Made by a company with paid plans"],
"collabora-online": ["LibreOffice in a web page, with live editing", "Plugs into Nextcloud", "Needs a server and some care"],
"etherpad": ["Everyone types in the same page at once", "Small and open source", "Plain text, and not much else"],
"gnumeric": ["A lean spreadsheet that opens large files quickly", "Open source, saves in standard formats", "Still maintained, with releases in 2026"],
"microsoft-365": ["Sets the standard that workplaces expect", "Sold by subscription, with cloud saving by default", "Files open nearly everywhere"],
"tiddlywiki": ["A whole notebook in a single HTML file", "Maintained since 2004", "Unusual to learn"],
"anki": ["Spaced repetition helps you remember what you learn", "Decks are files you can move", "The iOS app is paid"],
"datasette": ["Turns a database file into a website", "Search, filter and export from the browser", "Needs a database to start with"],

"mojeek": ["Crawls the web itself, with an index of its own", "Says it does not track what you search", "A smaller index, so odd queries come up thin"],
"marginalia": ["Finds personal sites and blogs that big engines bury", "Open source, with no ads", "Built by one developer, and not for everyday errands"],
"miniflux": ["Minimal RSS reader with no recommendations", "Open source and light enough to run anywhere", "Looks plain on purpose"],
"feedbin": ["Hosted RSS, paid for by subscribers rather than ads", "Turns newsletters into feeds", "Many reader apps connect to it"],
"newsboat": ["Reads RSS in the terminal, with keyboard shortcuts", "Subscriptions live in a plain text file", "For terminal people only"],

"nextcloud": ["Syncs and shares files like Google Drive, from a server you control", "Open source, with hosting from many providers or from yourself", "Does a lot, so the setup and upkeep take real effort"],
"pairdrop": ["Works like AirDrop between any devices with a browser", "No account and nothing to install", "A small volunteer project, so lean on it for convenience"],
"searxng": ["Asks many search engines at once and hides who you are", "Run your own copy or use a volunteer-run public one", "Results are only as good as the engines behind it"],
"organic-maps": ["Fully offline maps and navigation with no account", "Strong for hiking, cycling and walking", "CoMaps, in this directory, is a community fork of it"],
"transportr": ["Plans public transport trips with no account or ads", "Covers many cities through operators' open data", "Android only"],
"logseq": ["Notes live as plain files in a folder you own", "Linked notes and daily journals, in outline form", "Not for everyone, since everything is a bullet"],
"notesnook": ["Notes are encrypted before they leave your device", "Open source apps on every platform", "Some features need a paid plan"],
"photoprism": ["Searches and sorts your photos from your own server", "Your originals stay ordinary files", "Needs some server know-how and has paid extras"],
"piwigo": ["A gallery you run yourself, with albums and permissions", "Maintained by a community since the early 2000s", "Built more for sharing than for phone backup"],
"digikam": ["Organises a large library on your own computer", "Tags and ratings use open standards", "Big and powerful, with a learning curve"],
"gmic": ["Hundreds of filters, from film looks to painting effects", "Plugs into GIMP and Krita", "Dense and made for tinkerers"],
"rawtherapee": ["Develops raw camera files with precise control", "Edits are saved as sidecar files next to your photos", "Many sliders and a steep learning curve"],
"shotcut": ["Edits video with filters and transitions, no watermark", "Opens nearly any format", "Plainer than the phone editors it replaces"],
"obs-studio": ["Builds custom backgrounds and overlays for calls", "Records or streams your screen and camera", "Made for streamers, so the setup is heavy"],
"keepassdx": ["Opens standard KeePass vaults on Android", "The vault is a file you own and move yourself", "Syncing between devices is up to you"],
"pass": ["Each password is a file encrypted with GPG", "Sync the folder with git or anything else", "Command line first, so not for everyone"],
"linkwarden": ["Keeps a copy of each page you save", "Collections you can share", "A young project, hosted by you or by them"],
"wallabag": ["Saves articles to read later on any device", "Exports your list in open formats", "Functional and plain"],
"simplex": ["No user IDs, not even a phone number", "End-to-end encrypted, with open source apps and servers", "Your friends have to join too"],
"briar": ["Messages go from phone to phone, with no central server", "Works over Bluetooth or Wi-Fi without internet", "Android only"],
"bluesky": ["Choose or build your own feed algorithm", "Built on an open protocol", "The company is a public benefit corporation"],
"posteo": ["A paid mailbox in Berlin, with no ads", "Works with any mail app over standard IMAP", "Pay in advance by PayPal, bank transfer, card or cash"],

"localsend": ["Sends files straight between devices over your own network, with encryption", "Needs no account and no company server in the middle", "Works across Windows, Mac, Linux, Android and iOS"],
"netnewswire": ["Reads RSS, so you choose what shows up, with no algorithm or ads", "Imports and exports subscriptions as standard OPML files", "Made by one developer, Brent Simmons, since 2002"],
"comaps": ["Offline maps and navigation on OpenStreetMap, with no account and no tracking", "A community fork that removed affiliate links and Google Firebase code", "You can host the map files yourself"],
"syncthing": ["Syncs folders directly between your own devices, with no cloud in the middle", "Excellent on the desktop, rougher on phones", "Setup asks you to understand device IDs and folder sharing"],
"obsidian": ["Your notes are plain Markdown files in a folder on your own computer", "Still opens in any text editor if the company disappears", "Sync and publishing are paid extras, and the app is closed source"],
"ente": ["Encrypts photos before they leave your phone, so only you can see them", "Open-source apps on every platform, and you can run the server yourself", "Sharing an album works for people with no account"],
"cryptpad": ["Documents, spreadsheets and slides encrypted in your browser", "Even the people running the server can't read what you write", "Funded largely by European research grants"],
"kagi": ["A paid search engine with no ads to sell and no tracking", "Lets you block sites you hate and boost ones you trust", "Closed source, from $5 a month, and nothing stays with you if you stop paying"],
"bitwarden": ["Open-source core with a generous free tier", "Export your whole vault or host it yourself", "Moving toward an open-core model, so we may re-score it"],
"photomosh": ["Glitches photos, video and webcam right in the browser", "Your images are never stored online", "Made by one developer, and the code is closed"],
"ferdium": ["Puts your email and chat accounts, from WhatsApp to Slack, in one desktop window", "Community-run free software with a self-hostable server", "Helps you live with the messaging monopolies, not escape them"],
"arena": ["A calm place to collect things and arrange them into channels", "No ads, no likes and no feed tuned to keep you there", "A public API that people have built their own tools on"],
"zotero": ["Saves a web page, paper or book in one click and keeps your notes", "Built by a non-profit, with a copy of your library on your own computer", "Won a court case over letting you move your style files"],
"kiwix": ["Download Wikipedia and other libraries as a single file to read offline", "Run by a Swiss non-profit that publishes audited accounts", "A download is a snapshot, so it goes stale"],
"keepassxc": ["Keeps your passwords in one encrypted file on your own machine", "Uses the long-standing KeePass format that other apps can read", "You handle syncing yourself, for example with Syncthing"],
"joplin": ["Notes saved as Markdown with attachments", "You choose where they sync: Nextcloud, Dropbox, WebDAV or paid Joplin Cloud", "End-to-end encryption is available but off until you turn it on"],
"krita": ["A full painting and illustration studio with deep brush tools", "Made by a KDE community and free forever, with no sign-in or upsell", "What you draw is yours, in open file formats"],
"excalidraw": ["Open the page and sketch, with nothing to sign up for", "Live collaboration is end-to-end encrypted", "MIT licensed, with what you need to host your own copy"],
"affine": ["Documents and an edgeless whiteboard in one workspace", "Community Edition is MIT licensed and free to self-host with Docker"],
"wbo": ["Many people draw at once on a large board, updated in real time", "AGPL-3.0, run with Docker or Node.js", "One account owns the repository"],
"drawio": ["A client-side diagram editor with Apache-2.0 code", "No real-time collaborative editing in this version", "Self-hosting is described as a test version, with a paid production version"],
"tldraw": ["An SDK for building infinite canvas apps, with a hosted app on top", "Free in development, with a license key needed for production use", "The repository says it is not accepting contributions at this time"],
"grist": ["A spreadsheet that works like a database, with Apache-2.0 core code", "Documents stored in SQLite, with a REST API and webhooks", "Free plan, then $10 a user a month, or host the community edition yourself"],
"baserow": ["An open-source database with a spreadsheet look, under the MIT license", "Self-host with Docker, Cloudron, AWS or Helm, or use the hosted cloud", "Free to 3,000 rows, then $10 a user a month billed yearly"],
"nocodb": ["A spreadsheet-style front end for your own Postgres or MySQL", "Source available under the Sustainable Use License, not open source", "Self-host with Docker, with SQLite or PostgreSQL"],
"visidata": ["A terminal tool for exploring and reshaping tabular data", "Reads and writes CSV, Excel, JSON, SQLite and many other formats", "GPL-3.0, free, with optional support through Patreon and GitHub Sponsors"],
"marp": ["Write slides in Markdown, export to HTML, PDF or PowerPoint", "MIT licensed, with a VS Code extension and a command-line tool", "Conversion needs Chrome or Chromium"],
"slidev": ["Markdown slides for developers, with live code, Mermaid and KaTeX", "MIT licensed, by Anthony Fu, version 53.1.0 on the site", "Needs developer tools on your machine"],
"revealjs": ["A browser-based HTML presentation framework with PDF export", "Created and maintained by Hakim El Hattab, with a paid editor at Slides.com", "MIT licensed"],
"quarto": ["Publishing system that makes slides, papers and sites from Markdown and code", "Slide formats: Reveal.js, PowerPoint and Beamer", "MIT licensed, supported by Posit"],
"presenterm": ["A Markdown slideshow for the terminal, with PDF and HTML export", "BSD-2-Clause, with about 8,800 stars on GitHub", "Installs through Homebrew, Nix, Scoop, winget or Cargo"],
"hedgedoc": ["A self-hosted Markdown editor for writing together in real time", "AGPL-3.0, with revisions, permissions and a reveal.js presentation mode", "Runs on a Raspberry Pi, says the site"],
"la-suite-docs": ["A collaborative editor built by the French and German governments", "MIT licensed, with .docx, .md and .odt import and export", "Self-host on Kubernetes or Docker Compose"],
"microsoft-excel": ["The spreadsheet that others are compared with", "Free in the browser, with the desktop apps in Microsoft 365", "Personal is $99.99 a year, Family $129.99, per Microsoft's page"],
"microsoft-powerpoint": ["The slide program most presentations are built in", "Free in the browser for one person, with 5 GB of storage", "Desktop apps come with Microsoft 365, from $9.99 a month"],
"notion": ["A hosted workspace for notes, wikis and databases, sold per member", "Exports as Markdown, HTML, PDF and CSV, but an export cannot be re-imported", "Free plan, then $10 or $20 a member a month, with up to 20% off yearly"],
"manus": ["A hosted agent that runs tasks in a sandbox and delivers the result", "Free plan, with paid plans from $20 a month", "Changed hands in 2026, and some users' data was deleted in the unwind"],
"miro": ["A hosted service on Miro's servers, sold per member", "Free plan: unlimited boards, but only the three most recent stay editable", "Exports are images, PDF and CSV, with no backup file mentioned"],
"goatcounter": ["Open source analytics, hosted free or run as one binary with SQLite or PostgreSQL", "The script adds about 3.5 KB, and the project says it uses no cookies", "This site uses it, and the code is licensed EUPL-1.2"],
"plausible": ["Cookie-free analytics from an independent company, in the cloud or self-hosted", "Community Edition is AGPL-3.0 and leaves out funnels, revenue goals and single sign-on", "Released twice a year, with community-only support"],
"umami": ["MIT licensed analytics for traffic, campaigns and conversions", "Self-hosting needs Node.js and PostgreSQL", "The default login is admin and umami until you change it"],
"matomo": ["A full platform, with the core under GPL v3 or later", "On-Premise is free, and Cloud, support and a Marketplace are offered", "Cloud plans start at €22 a month"],
"fathom": ["Paid and cookie-free, from $15 a month, with a seven-day trial", "The page says it is independently owned, with no VC money", "Fathom Lite, an older self-hosted version, is open source under MIT"],
"simple-analytics": ["A free plan for hobby sites and paid plans from €20 a month", "The company says data is stored in the EU, mainly in the Netherlands"],
"posthog": ["Open source and MIT licensed, with a hosted cloud for most companies", "Its own docs say the self-hosted version suits hobbyists and small setups", "We read only the self-hosting disclaimer"],
"google-analytics": ["First-party cookies that last two years by default", "Google says customers control sharing, and data may be used for advertising if they choose", "Deleting one person's data does not delete the aggregate data tied to them"],
"listmonk": ["One program next to PostgreSQL, AGPL-3.0, with about 24,100 stars", "Segments written as SQL, templates in Go, single sign-on through OIDC", "You choose the sending service yourself"],
"ghost": ["MIT licensed, with revenue from Ghost(Pro) going to the Ghost Foundation", "Self-hosting needs Node.js, MySQL 8 and NGINX, plus paid email delivery", "A site first and a newsletter second"],
"buttondown": ["Free to 100 subscribers, then you pay for active subscribers", "Segmentation sits in a $9 add-on and automations in a $29 add-on", "Subscribers export as a CSV"],
"keila": ["AGPL v3, made in Germany, run it yourself or use the hosted service", "A recent release fixed several stored cross-site scripting bugs", "Version 0.40"],
"mautic": ["Open source marketing automation in PHP, with about 10,900 stars", "Governed by an elected community council since December 2023", "GPL v3 licensed"],
"kit": ["Free up to 10,000 subscribers, with Kit branding and email support only", "Creator is $39 a month at 1,000 subscribers and adds automations, sequences and SMS"],
"liberapay": ["Run by a French non-profit, funded on Liberapay, with public CC0 source", "Recurring gifts only, with a €15 minimum card charge and no perks for supporters", "Not self-hostable, says the README"],
"open-collective": ["Groups collect and spend money in the open through a fiscal host", "The platform moved to a community-governed non-profit in October 2024", "Production deployment is limited to core team members"],
"ko-fi": ["0% on one-off tips and goals, 5% on memberships and the shop", "Earnings go straight to your own PayPal or Stripe account, says its pricing page", "Gold is $12 a month and removes the service fee"],
"github-sponsors": ["No fee on personal accounts, up to 6% for organisations", "Best for people whose work already lives on GitHub"],
"buy-me-a-coffee": ["5% platform fee plus Stripe's 2.9% and 30¢", "The company says you own your supporter list and can export it"],
"steady": ["10% commission, with VAT handled for you", "A Berlin platform founded in 2016, aimed at independent media"],
"calligra-words": ["A word processor and desktop publisher from the KDE project, saving in ODT", "GPL-2.0 or later, with the latest release listed on 5 November 2026", "The page shows a Linux install button"],
"zettlr": ["A Markdown writing app that runs from early notes to a journal submission", "GPL-3.0, free, and supported by donations", "Exports through Pandoc profiles and works with Zotero and JabRef"],
"typst": ["A markup-based typesetting system aiming to be as powerful as LaTeX", "The compiler is Apache-2.0, and the web app is free with a paid Pro plan", "A Berlin company with five people listed"],
"ia-writer": ["Plain-text Markdown writing on Mac, Windows, iPhone, iPad and Android", "A one-time price of $49.99 on Mac and $29.99 on Windows, with no subscription there", "A paid app with a free 7-day trial"],
"apostrophe": ["A clean Markdown editor in the GNOME app catalogue, with live preview", "GPL-3.0 or later, with export to PDF, Word, LaTeX and slideshows", "Installed from Flathub, so it is a Linux app"],
"verityped": ["Records every keystroke with its time and refuses pasted text", "Free for writers with no account, and exports to Word, PDF, Markdown and text", "Histories sit in an open .typed format that anyone can check, even offline"],
"lyx": ["A document processor that works from the structure of your document and produces PDF", "Free software for Linux, Windows and Mac, with LyX 2.5.3 released on 17 September 2026", "Built on TeX and LaTeX, so the learning curve is steeper"],
"patreon": ["A standard 10% plan for pages published after August 2025, says its fees overview", "Processing, 2.5% currency conversion and payout fees come on top, and Apple takes 30% of iOS purchases", "Legacy plans run 5%, 8% or 11%, and unpublishing an older page, even briefly, moves it onto the standard 10%"],
"mailchimp": ["Intuit announced the purchase in 2021 for about $12 billion", "Free plan: 250 contacts, no automations, Mailchimp branding stays", "Export arrives as one ZIP, once every 24 hours"],
"cryptomator": ["Locks your files in an encrypted vault inside any cloud folder", "Open code from a German company, free on the desktop", "Editing on a phone costs about 30 euros per platform"],
"freshrss": ["A feed reader you host yourself, light enough for a Raspberry Pi", "Supports several users and exports standard OPML", "Mobile reader apps connect through its API"],
"calibre": ["Converts, edits and organises your ebooks on your own computer", "Your library is a folder of files you can open without it", "Started in 2006 and still led mainly by one developer"],
"standard-ebooks": ["Public-domain books made with proper typography and clean formatting", "Dedicated to the public domain, so you can copy and share freely", "Paid for by reader donations, but only the classics"],
"gutenberg": ["More than 75,000 free ebooks from a volunteer library started in 1971", "No fees, no registration and no ads", "Plain files you can keep, though the formatting varies"],
"koreader": ["Opens EPUB, PDF, DjVu, Mobi, comics and more", "Runs on Kindle, Kobo, PocketBook, reMarkable, Android and Linux", "Gives you control of fonts and margins, with no account"],
"audiobookshelf": ["A server you run for your audiobooks, podcasts and ebooks", "Plays the files you own and keeps your place", "Asks you to run a server, so it suits people who are comfortable with that"],
"inkscape": ["A vector editor built on the open SVG format", "Imports and exports AI, EPS, PDF and PNG", "Belongs to the Software Freedom Conservancy, a US nonprofit"],
"gimp": ["A long-running image editor for retouching and compositing", "Free under the GPL, with no sign-in or upsell", "The interface takes time to learn"],
"penpot": ["Open-source interface design and prototyping in the browser", "Works with CSS, HTML, SVG and JSON, with its own open file format", "Sign up for free or host it yourself"],
"blender": ["Modelling, animation, rendering and more in one program", "GPL licensed for any purpose, including commercial work", "Funded mostly by donations and Development Fund memberships"],
"darktable": ["Non-destructive RAW editing, so your originals stay as they were", "Keeps your library on your own computer, with no account or cloud", "The closest open-source counterpart to Lightroom"],
"kdenlive": ["Multi-track video editing with no watermark or subscription", "Developed by the KDE community, started in 2002", "Exports to standard video formats"],
"comfyui": ["Builds image, video and 3D workflows as a visual graph of nodes", "The core runs fully offline and you choose the models", "Needs a capable computer and some setup effort"],
"artcraft": ["2D and 3D compositing and character posing around AI image and video", "The whole studio is on GitHub under MIT or Apache-2.0", "What leaves your computer depends on the model you pick"],
"affinity": ["Designer, Photo and Publisher combined in one app, free for individuals", "A polished Adobe alternative owned by Canva", "Closed source, and some AI tools need a Canva premium plan"],
"signal": ["End-to-end encrypted messages and calls, on by default", "Run by an independent nonprofit funded by grants and donations", "Centralised, so you can't move to another provider with your contacts"],
"element": ["Built on Matrix, an open standard that different providers share", "Messages and calls are end-to-end encrypted", "You can host it yourself and move providers without losing your place"],
"thunderbird": ["Mail, calendar and contacts in one app from the Mozilla family", "Works with the mail accounts you already have", "Keeps mail on your own computer and speaks standard protocols"],
"proton-mail": ["Zero-access encryption, so Proton says it can't read your inbox", "A free plan with 1 GB, and paid plans from $3.99 a month", "Open-source apps from a Swiss company"],
"tuta": ["Encrypted mail, calendar and contacts from Germany", "All clients are open source, with post-quantum encryption", "As far as we know, no IMAP, so ordinary mail apps can't connect"],
"ollama": ["Runs open AI models on your own machine behind a local server", "MIT licensed, with installers for Mac, Windows and Linux", "Cloud models are optional and send your prompts off your computer"],
"jan": ["A ChatGPT-style window that runs fully offline", "Apache 2.0, with models such as Llama, Gemma and Qwen", "Can also connect to cloud models if you choose"],
"goose": ["A general-purpose agent that runs on your own machine", "Works with more than 15 model providers, including local ones", "Apache-2.0, within the Linux Foundation's Agentic AI Foundation"],
"deltachat": ["Chat that runs on ordinary email, with no phone number needed", "Messages are end-to-end encrypted", "Only works if your friends are on it too"],
"openclaw": ["Runs on your own computer and talks to you through your chat apps", "Memory and credentials stay on your own hardware", "MIT licensed, run by a non-profit foundation, with no paid tier"],
"hermes-agent": ["Writes reusable skills from the tasks it completes", "MIT licensed, and runs on a laptop, a cheap server or a container", "From a venture-backed start-up, Nous Research"],
"microsoft-word": ["The standard for word processing since the 1990s", "The .docx format is an open standard, but formatting often shifts elsewhere", "Sold mostly through a subscription that includes Copilot"],
"whatsapp": ["Used by about three billion people", "End-to-end encrypted, but you need a phone number and Meta runs it", "Leaving costs you your whole circle"],
"adobe-creative-cloud": ["The standard toolbox for designers, photographers and video editors", "Rented by the month, so access ends when payments do", "Cancelling early on an annual plan paid monthly costs 50% of the balance"],
"chatgpt": ["Does a huge range of tasks well", "A closed hosted service you can't run yourself", "May train on your content unless you opt out"],
"claude": ["Capable at writing, analysis and coding", "A closed hosted service you can't run yourself", "Asks free and paid users to choose whether chats improve Claude"],
"google-drive": ["Files appear on every device and sharing just works", "15 GB free, shared with Gmail and Google Photos", "Docs, Sheets and Slides use Google's own formats unless you export"],
"google-maps": ["Used by over a billion people a month, strong on routes and live traffic", "Offline maps are possible, and Timeline is off by default", "The map data is something you can't take with you"],
"google-search": ["About 90% of global searches in 2025", "A US judge ruled in 2024 that Google held an illegal search monopoly", "Paid for by ads, with AI Overviews above the results"],
"google-photos": ["Effortless backup and excellent automatic organisation", "15 GB free, and inactive accounts can lose content after two years", "Your library and face groupings live with Google"],
"kindle": ["A huge store and smooth syncing across devices", "You buy a licence to read, not the book itself", "Amazon removed download-and-transfer by USB in February 2025"],
"pinterest": ["A pleasant way to collect visual ideas", "Requires registration and shows promoted pins", "Copies of shared content can remain after you delete your account"],
"google-password-manager": ["Built into Chrome and Android with no setup", "Saves to your Google Account when you're signed in", "Puts the keys to all your accounts in one Google account"],
"openstreetmap": ["A map of the world that volunteers edit and anyone may use", "The Foundation says it does not control the project or own the data", "You can download all the underlying data, or start editing in the browser"],
"osmand": ["Offline OpenStreetMap maps and navigation, with no roaming charges abroad", "The free version caps map downloads at 16 files", "Dense, with a setting for nearly everything"],
"immich": ["Backs up your phone's photos and videos to a server you run", "Searches by faces and by what is in the picture", "AGPL-3.0, with a warning not to treat it as your only copy"],
"proton-pass": ["Zero-knowledge encryption, so Proton says it can't read your passwords", "The free plan has unlimited logins and devices, plus passkeys", "Android and iOS apps are on GitHub under GPL-3.0"],
"mastodon": ["Independent servers that connect through the open ActivityPub standard", "No ads and no algorithmic feed, with posts in chronological order", "Developed by a non-profit and funded by donations and sponsors"],
"pixelfed": ["Free, open-source and decentralised photo sharing", "Run by whoever hosts each server, not one advertising company", "Shares a developer with Loops, so a lot rests on one person"],
"loops": ["A federated short-video app that lists no ads", "Built on ActivityPub, with iOS, Android and web apps", "Young, with its signup pointing to a beta page"],
"peertube": ["Video hosting on servers run by many different owners", "Built by Framasoft, a French non-profit funded over 90% by donations", "Says it depends on no advertising and does not track you"],
"instagram": ["Paid for by advertising, projected at about half of Meta's US ad revenue by eMarketer", "Infinite scroll, autoplay, notifications and recommendations shape the feed", "The legal cases are allegations and are not part of the score"],
"tiktok": ["An algorithm picks the videos for your For You feed, and advertising pays for it", "US operations moved to an Oracle-led joint venture in January 2026", "The legal cases are allegations and are not part of the score"],
"gmail": ["Excellent mail that filters spam well and works everywhere", "15 GB free, shared with Drive and Photos", "Supports IMAP and export, so you can leave in principle"],
"ai-horde": ["Image generation in a browser, powered by volunteers lending spare graphics cards", "Run by a non-profit on donations and an NLnet grant, with AGPL-3.0 code", "Priority comes from kudos you earn, and the project says they can never be bought or sold"],
"fooocus": ["Describe what you want and it picks the settings for you", "Runs on a graphics card with as little as 4 GB of memory", "In limited support, with bug fixes only and no newer model designs planned"],
"invokeai": ["A canvas, a gallery and node workflows in a local web app", "Apache-2.0 code, so you can use and build on it freely", "Its corporate backer has exited and recent releases come from volunteers"],
"draw-things": ["Runs fully offline on iPhone, iPad and Mac, with on-device LoRA training", "Imports community models, so you are not locked to one", "Engine code is GPL-3.0, but the app itself is built from a private repository"],
"adobe-firefly": ["Says its own models are trained on licensed content, including Adobe Stock", "Needs an Adobe ID and a connection, with free daily use and paid plans", "Also offers partner models such as GPT Image, FLUX and Nano Banana"],
"midjourney": ["Generating needs a paid plan, with no free trial on the website or in Discord", "Private Stealth mode only on the Pro and Mega plans, so cheaper plans are public", "Sued by Disney and Universal over copyright in June 2025"],
"handy": ["Dictates into any app, with the transcription done on your own computer", "MIT licensed, free, and made by one developer with four listed sponsors", "The Handy name and logo are not open source, only the code"],
"buzz": ["Transcribes audio, video and live microphone input on your own computer", "Speaker identification, translation and subtitle exports", "Newer Macs only, and one person's repository"],
"vibe": ["Transcribes audio and video locally, in almost every language", "Batch jobs, speaker labels and seven export formats", "Some extras, like summaries and YouTube downloads, use the network"],
"speech-note": ["Speech to text, text to speech and translation, all processed offline", "Several engines, including Whisper.cpp, Piper and Bergamot", "Linux and Sailfish OS only"],
"voiceink": ["Mac dictation with local models, and a GPL-3.0 source anyone can build", "The ready-made download is paid, after a free trial", "Mac only, from one developer"],
"otter": ["A hosted service that transcribes on its servers", "Its privacy policy lists training its AI on de-identified recordings and transcripts as a purpose", "No specific retention period is given"],
"firefox-translations": ["Translates pages entirely on your device", "Language packs are a few megabytes and work offline once installed", "Text only, and a page in several languages may not fully translate"],
"libretranslate": ["A self-hosted translation server with a web page and an API", "Says it relies on no proprietary software from Google or Azure", "No language count, prices or funding stated"],
"argos-translate": ["An offline translation library with a command line and a desktop app", "MIT or CC0, with an openly described mix of donations and paid work", "Language packages download first, then work offline"],
"translate-locally": ["Translates text on your own machine with Marian and Bergamot models", "MIT licensed, with funding from a European Union research grant", "Check that your language pair has a model before you commit"],
"lingva": ["Shows Google Translate results without your browser visiting Google", "Over a hundred languages, with public instances or your own", "The translations still come from Google"],
"google-translate": ["Saves your translations to your Google account when you are signed in", "Google documents offline language downloads", "Its no-training statement covers the paid API, not the app"],
"radicale": ["Shares calendars and contacts over CalDAV and CardDAV", "Stores everything as plain files in folders", "A server only, so you need a client app"],
"baikal": ["A CalDAV and CardDAV server for calendars and contacts", "Created at Net Gusto and fruux, now developed by volunteers", "The page shows no releases, so check how current it is"],
"davx5": ["Syncs calendars, contacts and tasks with a server you choose", "GPLv3, and supported by donations or purchases", "Needs a server to be useful"],
"fossify-calendar": ["A calendar app with no ads, no tracking and no internet permission", "Syncs through accounts already on the phone, with no sync service of its own", "GPL-3.0 and Android only"],
"etar": ["Shows every calendar your phone already syncs", "GPL v3 only, updated July 2026 on F-Droid", "No CalDAV of its own, and a long permission list"],
"proton-calendar": ["Event details and invitees are encrypted end to end", "The web app is fully open source, and both apps are described as audited", "One company's service, with no free plan limits listed"],
"google-calendar": ["Private to you on a personal account, and visible to administrators on a work account", "Google says it does not use this content for advertising", "Encrypted in transit and at rest, by Google's account"],
"jitsi-meet": ["Free video meetings in a browser or app, with no account needed", "Apache-2.0, built by the Jitsi team at 8x8 and a community", "8x8 owns the trademark and sells a hosted version"],
"bigbluebutton": ["A virtual classroom with slides, polls, whiteboards and breakout rooms", "LGPL-3.0, installed on Ubuntu 22.04 with a script"],
"element-call": ["Group video calls on Matrix, with end-to-end encryption listed as a key feature", "Dual licensed: AGPL-3.0, or a paid commercial licence", "Self-hosting needs its own LiveKit server"],
"galene": ["A videoconference server that needs very moderate server resources", "MIT licensed, built with Go and run as one binary", "One person's repository, and no capacity figures"],
"jami": ["Peer-to-peer calls and messages, with end-to-end encryption by the project's account", "A GNU project under GPLv3 or later, funded by donations", "Everyone you call needs it too"],
"zoom": ["A hosted service, so meetings run through Zoom's servers", "Zoom says it does not use customer content to train its AI models"]
};
[...TOOLS, ...BENCH].forEach(t => { t.points = HL[t.slug] || []; });

const total = t => t.s.reduce((a, b) => a + b, 0);
const band = n => n >= 25 ? "Convivial" : n >= 18 ? "Leaning convivial" : n >= 10 ? "Mixed" : "Restrictive";
const catOf = id => CATS.find(c => c.id === id);
const toolsIn = id => TOOLS.filter(t => t.cat === id || (catOf(t.cat) || {}).parent === id).sort((a, b) => total(b) - total(a));
const childCats = id => CATS.filter(c => c.parent === id);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const view = document.getElementById("view");
let featureIndex = Math.floor(Math.random() * TOOLS.length);

// Images come from assets/manifest.json, written by scripts/capture.mjs. If it is missing, everything falls back to monogram tiles.
let IMG = {};
const A = p => !p ? p : (p[0] === "/" ? p : "/" + p);
fetch("/assets/manifest.json").then(r => r.ok ? r.json() : null).then(m => { if (m && m.tools) { IMG = m.tools; render(); } }).catch(() => {}).finally(() => { window.__ready = true; });
const FALLBACKS = ["#3b5bdb", "#d9480f", "#2b8a3e", "#862e9c", "#0b7285", "#a61e4d"];
function logo(t, size) {
  const im = IMG[t.slug], ic = im && im.icon;
  const src = ic && (ic.svg || ic[256] || ic[128]);
  if (src) return `<span class="logo ${size}"><img src="${esc(A(src))}" alt="" loading="lazy" width="72" height="72"></span>`;
  const col = (im && im.color) || FALLBACKS[[...t.slug].reduce((a, c) => a + c.charCodeAt(0), 0) % FALLBACKS.length];
  const lum = (h => { const n = parseInt(h.replace("#", "").replace(/^(.)(.)(.)$/, "$1$1$2$2$3$3").slice(0, 6), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; })(col);
  return `<span class="logo ${size}" style="background:${col};color:${lum > 0.6 ? "#121a20" : "#fff"}" aria-hidden="true">${esc(t.name[0].toUpperCase())}</span>`;
}
function shot(t) {
  const im = IMG[t.slug]; if (!im) return "";
  const w = im.shot || (im.social && { 480: im.social[600], 960: im.social[600], 1600: im.social[1200] }); if (!w) return "";
  const kind = im.shot ? "Screenshot" : "Image";
  const host = t.url.replace(/^https?:\/\//, "").replace(/\/$/, ""), day = (im.capturedAt || "").slice(0, 10);
  return `<figure class="window" style="margin-inline:0"><div class="bar"><i></i><i></i><i></i><span>${esc(host)}</span></div>
    <img src="${esc(A(w[960]))}" srcset="${esc(A(w[480]))} 480w, ${esc(A(w[960]))} 960w, ${esc(A(w[1600]))} 1600w" sizes="(min-width: 900px) 640px, 100vw" alt="${esc(im.shot ? im.alt : "Preview image for " + t.name)}" loading="lazy" width="960" height="600"></figure>
    <p class="shot-credit">${kind} from ${esc(host)}, taken ${day}, shown to help you recognise the tool. It belongs to its maker. <a href="#about">Ask us to remove it</a>.</p>`;
}
const DISCLOSURES = {
  author: { label: "Made by the author", note: "This tool is made by the author of this site. It is scored on the same six questions, from the same kind of public sources, as every other tool here." },
  sponsored: { label: "Sponsored", note: "The maker paid for this listing. It is scored on the same six questions, from the same kind of public sources, as every other tool here." }
};
const discBadge = t => t.disclosure && DISCLOSURES[t.disclosure] ? `<span class="disc">${esc(DISCLOSURES[t.disclosure].label)}</span>` : "";
const discNote = t => t.disclosure && DISCLOSURES[t.disclosure] ? `<p class="disc-note"><b>${esc(DISCLOSURES[t.disclosure].label)}.</b> ${esc(DISCLOSURES[t.disclosure].note)}</p>` : "";
function chips(t) {
  return `<div class="chips">${discBadge(t)}<span class="chip">${t.size} · ${SCOPES[t.scope].name}</span>${t.tags.map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>`;
}
function row(t, rank) {
  const n = total(t);
  return `<a class="tool-row${rank ? " ranked" : ""}${t.bench ? " offender" : ""}" href="#${t.bench ? "bench" : "tool"}-${t.slug}">${rank ? `<span class="rank-n" aria-label="Rank ${rank}">${rank}</span>` : ""}
    <div class="lead">${logo(t, "sm")}<div><h3>${esc(t.name)}</h3><p class="one">${esc(t.one)}</p>${t.bench ? '<div class="chips"><span class="chip">Benchmark review</span><span class="chip">Not in the directory</span></div>' : chips(t)}</div></div>
    <div class="score-mini"><b>${n}<span>/30</span></b><span class="verdict-mini v${n >= 25 ? 1 : n >= 18 ? 2 : n >= 10 ? 3 : 4}">${band(n)}</span></div></a>`;
}

function heroTitle() {
  const words = "A guide to software that serves its users.".split(" ");
  const w = (x, i) => `<span class="w" style="--i:${i}">${x}</span>`;
  return words.slice(0, 5).map(w).join(" ") + ` <span class="hl">` + words.slice(5).map((x, i) => w(x, i + 5)).join(" ") + `<svg class="pen" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 11.6 C 70 10.4, 120 11.2, 175 10.1 S 262 9, 298 8.4"/></svg></span>`;
}
function tickerHtml() {
  const pick = (arr, n, hash) => arr.filter((_, i) => i % n === hash);
  const ok = arr => arr.filter(t => total(t) >= 18);   // leaning convivial or better only
  const items = pick(ok(TOOLS), 6, 0).concat(pick(ok(BENCH), 4, 1)).sort((a, b) => a.slug < b.slug ? -1 : 1);
  const cell = (t, dup) => { const n = total(t); const v = n >= 18 ? "v1" : n >= 10 ? "v2" : "v3"; return `<a class="tk ${v}" href="#${t.bench ? "bench" : "tool"}-${t.slug}" tabindex="-1"${dup ? " data-dup" : ""}><b>${esc(t.name)}</b><span>${n}/30</span></a>`; };
  const half = items.map(t => cell(t, false)).join("");
  return `<div class="ticker" aria-hidden="true"><div class="ticker-track">${half}${items.map(t => cell(t, true)).join("")}</div></div>`;
}
function featureMeters(t) {
  return `<div class="meters">${CRITERIA.map((c, k) => `<div class="meter-row"><span>${esc(c.name)}</span><span class="meter">${[0, 1, 2, 3, 4].map(j => `<i${j < t.s[k] ? ` class="on" style="--d:${k * 2 + j}"` : ""}></i>`).join("")}</span><b>${t.s[k]}</b></div>`).join("")}</div>`;
}
function home() {
  const t = TOOLS[featureIndex % TOOLS.length];
  return `${tickerHtml()}<div class="home">
    <section class="hero">
      <span class="hero-mark" aria-hidden="true"></span>
      <h1>${heroTitle()}</h1>
      <p class="lede">Small, independent tools, scored out of 30 on six questions from Ivan Illich's <i>Tools for Conviviality</i>. Does the software serve you, or the other way around?</p>
      <div class="hero-cta"><a class="btn primary" href="#ranking">See the ranking <span aria-hidden="true">↗</span></a><a class="btn" href="#what">What is conviviality? <span aria-hidden="true">↗</span></a></div>
    </section>
    <aside>
      <div class="card feature" aria-live="polite">
        <h2>${esc(t.name)}</h2>
        <p class="desc">${esc(t.one)}</p>
        <ul><li>Instead of ${esc(t.replaces)}</li><li>${SIZES[t.size].name} maker · ${SCOPES[t.scope].name}</li><li><span class="score-chip s${total(t) >= 25 ? 1 : total(t) >= 18 ? 2 : total(t) >= 10 ? 3 : 4}"><b>${total(t)}/30</b> · ${band(total(t))}</span></li></ul>
        ${featureMeters(t)}
        <div class="btn-row">
          <a class="btn" href="#tool-${t.slug}">Read the review <span aria-hidden="true">↗</span></a>
          <button class="btn ghost" type="button" id="another">Show me another <span aria-hidden="true">↻</span></button>
        </div>
      </div>
      <div class="side-links">
        <a href="#improve">I make software: improve my score ↗</a>
        <a href="#submit">Suggest a tool for the directory +</a>
        <a href="#what">What is conviviality? ↗</a>
        <a href="#method">How we score ↗</a>
      </div>
    </aside>
  </div>
  <section class="start-here" aria-labelledby="start-h">
    <h2 class="start" id="start-h">Or start with what you want to do</h2>
    <div class="pgroups">${groupedCats().map(g => `<div class="pgroup"><p class="pg-name">${esc(g.name)} <span>${g.cats.reduce((n, c) => n + toolsIn(c.id).length, 0)} tools</span></p>${g.cats.map(c => {
      const list = toolsIn(c.id);
      return `<a class="purpose" href="#cat-${c.id}"><span class="p-verb">${esc(c.verb)}</span><span class="p-meta">${list.slice(0, 4).map(x => x.name).join(", ")}${list.length > 4 ? ` +${list.length - 4}` : ""}</span>${c.instead ? `<span class="p-rep">Replaces ${esc(c.instead)}</span>` : ""}</a>`;
    }).join("")}</div>`).join("")}</div>
  </section>
  <section class="sizes how">
    <h2>Six questions, one score.</h2>
    <div class="size-grid">
      <a class="size-cell" href="#method"><span class="size-letter">6</span><span>Six questions</span><small>Footprint, lock-in, self-direction, power, longevity and delivery, like a heuristic evaluation of how software treats its people.</small></a>
      <a class="size-cell" href="#method"><span class="size-letter">30</span><span>Scored out of 30</span><small>Each tool gets 0 to 5 on every question and a verdict from Convivial to Restrictive. Scores are dated and open to change.</small></a>
      <a class="size-cell" href="#about"><span class="size-letter">0</span><span>Funded by readers</span><small>Reader tips keep it running, with no ads.</small></a>
      <a class="size-cell" href="#improve"><span class="size-letter">+</span><span>Make software?</span><small>A free field guide shows which changes raise a score, and what they do to your income.</small></a>
    </div>
  </section>
  <section class="sizes">
    <h2>Every tool has a size, from one person to a giant.</h2>
    <div class="size-grid">${Object.entries(SIZES).map(([k, v]) => `<div class="size-cell"><span class="size-letter">${k}</span><span>${v.name}</span><small>${v.short}</small></div>`).join("")}</div>
  </section>`;
}

const CATCOPY = {
  "tts": { h1: "Alternatives to ElevenLabs", lede: "Turn text into speech on your own computer or phone, with voices you can keep.",
    intro: ["Speech that sounds like a person used to require sending your text to a company. {piper} and {kokoro} run neural voices locally, {chatterbox} adds voice cloning, {espeak-ng} is the tiny classic that covers more than a hundred languages, and {sherpatts} brings Piper voices to Android.", "Most of these are building blocks for people who can run a command line, so expect some setup, and listen to samples before you commit, since voices differ more than the licences do."],
    choose: "Decide where you need the voice. On a phone, {sherpatts}. In a script or a home server, {piper} or {kokoro}. For cloning, {chatterbox}, knowing its output is watermarked. For the widest language coverage on almost any device, {espeak-ng}.",
    faq: [["Is there a free alternative to ElevenLabs?", "{piper}, {kokoro} and {chatterbox} are free and run on your own computer, and {sherpatts} does the job on Android."], ["Can I clone a voice locally?", "{chatterbox} says it clones from a short reference clip, and every file it creates carries a Resemble AI watermark."], ["Which one covers the most languages?", "{espeak-ng} supports more than 100 languages and accents, though its voices sound more robotic than neural ones."]] },
  "code": { h1: "Alternatives to Claude Code and Codex", lede: "Coding agents you can swap models in, read the source of, or switch off.",
    intro: ["The famous coding agents arrive with one company's models and one company's data policy. These ones separate the three. {goose} is a general agent that works well on code, {aider} works in a terminal with almost any model, {cline} and {opencode} do the same in editors and terminals, {kilo-code} adds a cloud agent and bills at provider prices, {open-interpreter} aims at cheaper open models, and {zed} is an editor where the AI can be turned off with a setting.", "You pay your model provider directly, so the bill moves with how much you use it, and a coding agent can run commands on your machine, so read what it asks to do before you approve it. We reviewed Claude Code, OpenAI Codex and GitHub Copilot as benchmarks."],
    choose: "Decide where you want it to live. In a terminal, {aider}, {opencode} or {open-interpreter}. Inside your editor, {cline} or {kilo-code}. If you want a new editor with the AI optional, {zed}. For an agent that does more than code, {goose}. Then check whether local models are supported, because that decides whether your code ever leaves the machine.",
    faq: [["What is an open-source alternative to Claude Code?", "{aider}, {cline}, {opencode} and {goose} are open source and work with your choice of model, and {zed} is an open-source editor with optional AI."], ["Can I use a local model for coding?", "{aider} says it connects to local models, {cline} lists Ollama and LM Studio, and {goose} lists Ollama among its providers."], ["Is Codex open source?", "The OpenAI Codex command line tool is Apache-2.0 licensed, but it is built to use OpenAI's models and a ChatGPT login, so we reviewed it as a benchmark."]] },
  "agents": { h1: "Alternatives to hosted AI assistants", lede: "Personal agents you run yourself, that live in your chat apps and act with your permission.",
    intro: ["A personal agent waits in the background, answers in the chat apps you already use, remembers things and acts on your behalf, so you want it running on a machine you control. {openclaw} started this style of assistant, {hermes-agent} learns skills from the tasks it does, and {nanobot} is a small Python version with local model support. {nanoclaw} runs each agent in a container, {ironclaw} sandboxes its tools in WebAssembly, and {moltis} is a single Rust program.", "They act with your files and logins, so keep their access narrow, run them in a container where you can, and treat incoming messages as untrusted."],
    choose: "Start with how much setup you can take. {nanobot} is the gentlest, {openclaw} and {hermes-agent} have the biggest following, and {nanoclaw}, {ironclaw} and {moltis} are for people who want sandboxing first. Then check which model provider each needs, since a few default to a hosted one.",
    faq: [["Is there an open-source alternative to hosted AI assistants?", "Yes. {openclaw}, {hermes-agent}, {nanobot}, {nanoclaw}, {ironclaw} and {moltis} are open source agents you run on your own computer or server."], ["Are personal agents safe to run?", "They can be, with care. They act with your logins, so keep their access narrow, run them in a container where you can, and treat incoming messages as untrusted. {nanoclaw}, {ironclaw} and {moltis} are built around sandboxing."], ["Do I still need an AI model provider?", "Not always. {nanobot} supports local models through Ollama and vLLM, and {hermes-agent} and {openclaw} can use models you choose. {ironclaw} asks for a provider API key during setup."]] },
  "local-ai": { h1: "Alternatives to ChatGPT and Claude", lede: "Chat with AI on your own machine or server, with models and documents you choose.",
    intro: ["A chat window does not have to belong to the company whose model answers. {ollama} and {jan} run models on your own computer, {anythingllm} answers from your documents, {librechat} puts many providers behind one login on a server you control, {open-webui} is the interface many Ollama users start with, {chatbox} is a plain desktop client, and {khoj} reads your notes.", "Licences differ more than people expect here, so read them. {open-webui} carries a branding clause, {khoj} is AGPL, and {anythingllm} is MIT but collects anonymous telemetry by default. We reviewed ChatGPT and Claude as benchmarks."],
    choose: "Start with who will use it. For one person, {ollama} with {jan}, or {anythingllm} if you have documents. For a family or a team, {librechat} or {open-webui}, after you read its licence. For notes and a second brain, {khoj}. Then check what leaves the machine, since a local interface can still call a cloud model.",
    faq: [["Can I chat with my own documents privately?", "{anythingllm} answers from your documents using local models, and it says its telemetry can be switched off."], ["Which of these are fully open source?", "{ollama}, {anythingllm}, {librechat} and {chatbox} use MIT or GPL licences, {khoj} uses AGPL-3.0, and {open-webui} uses a custom licence with a branding clause that its docs say is not OSI-approved."], ["Do I need a server?", "{librechat} and {open-webui} are self-hosted, while {ollama}, {jan}, {anythingllm} and {chatbox} run on a desktop."]] },
  "dictation": { h1: "Alternatives to Otter.ai and cloud dictation", lede: "Turn speech into text on your own computer, so the recording stays yours.",
    intro: ["Dictation and transcription used to mean sending audio to a company that listens, learns and keeps a copy. These tools run speech models on your own machine instead. {handy} types what you say into any app, {voiceink} does the same on a Mac, {buzz} and {vibe} transcribe recordings with exports to subtitle formats, and {speech-note} adds text to speech and translation on Linux.", "They need a reasonably recent computer and a download of the models first, and speech models make mistakes, so check the result before you trust it."],
    choose: "Decide whether you want live dictation into other apps or transcripts of recordings. {handy} and {voiceink} are built for the first, {buzz} and {vibe} for the second. Then check the platform, since several of these belong to one system, and look at who is paying for the work.",
    faq: [["Is there a free alternative to Otter.ai?", "{buzz} and {vibe} transcribe recordings on your own computer, and their code is MIT licensed."], ["Can I dictate without sending audio to the cloud?", "Yes. {handy} says its processing is entirely local, and {speech-note} says the same for Linux. Models download first, then work offline."], ["Which ones run on a Mac?", "{handy}, {buzz}, {vibe} and {voiceink} do. {voiceink} is Mac only, and {buzz} now needs Apple silicon."]] },
  "translate": { h1: "Alternatives to Google Translate", lede: "Translate text and pages without handing every sentence to a search company.",
    intro: ["Pasting a private message into a free translator hands the text to whoever runs it. The tools here translate on your own device or your own server. {firefox-translations} does it inside the browser, {translate-locally} and {argos-translate} run on your computer, {libretranslate} gives you a translation server of your own, and {lingva} is a middleman that keeps your browser away from Google, although the translations still come from there.", "The trade-off is coverage. The offline models handle fewer languages than the biggest services, so try your language pair before you commit."],
    choose: "Start with where you read. In a browser, the Firefox feature is the easy way in. For documents or a team, run {libretranslate} or {translate-locally}. Check that your language pair exists, because coverage differs more than anything else.",
    faq: [["Is there an offline alternative to Google Translate?", "{firefox-translations} works offline once the language packs are installed, and {translate-locally} and {argos-translate} run on your own computer."], ["Can I run my own translation server?", "Yes. {libretranslate} is a self-hosted server with an API, powered by Argos Translate."], ["Does Lingva stop Google from seeing what I translate?", "Lingva says it prevents Google from tracking you, but the translations still come from Google through scraping."]] },
  "calendar": { h1: "Alternatives to Google Calendar", lede: "Keep your schedule on a server you choose, with apps that do not need a Google account.",
    intro: ["A calendar is a quiet record of your life, and the standard that lets you keep it anywhere is CalDAV. {radicale} and {baikal} are small servers that speak it, {davx5} points an Android phone at them, and {fossify-calendar} and {etar} are plain Android calendar apps that show what the phone syncs. {proton-calendar} takes another route, a hosted calendar where Proton says it cannot read event details.", "Most of these are parts of a set, so read them together. A server, a sync app and a calendar app make a calendar that is yours, and each piece is free software you can swap."],
    choose: "Decide who will run the server. If you can host something small, {radicale} or {baikal} with {davx5} gives you a calendar with no company in it. If you want it done for you, {proton-calendar} is a hosted option with encryption. Either way, check that invitations from people on Google still reach you, since shared calendars are where the giant keeps its hold.",
    faq: [["What can I use instead of Google Calendar on Android?", "{fossify-calendar} and {etar} are open calendar apps, and {davx5} syncs them with a server you choose."], ["Can I host my own calendar?", "Yes. {radicale} and {baikal} are CalDAV servers for calendars and contacts."], ["Is there an encrypted calendar?", "{proton-calendar} encrypts event details end to end, and Proton says it cannot read them."]] },
  "meet": { h1: "Alternatives to Zoom", lede: "Video meetings on software you can host, with no account for the people you invite.",
    intro: ["A video call needs a server somewhere, and the question is whose. {jitsi-meet} is the easy start, a link that opens in a browser, and 8x8 sells a hosted version. {bigbluebutton} is built for classes, with slides, polls and breakout rooms. {element-call} brings calls to Matrix, {galene} is a light server for small groups, and {jami} skips servers altogether and says its calls run peer to peer.", "Hosting your own call server is a real job, and the quality you get depends on the machine and the network, so try one with a few friends before you move a whole team."],
    choose: "Start with who you are meeting. For a quick call with people who will not install anything, a browser link like {jitsi-meet} works. For classes, {bigbluebutton}. For a team already on Matrix, {element-call}. For a small group on a tiny server, {galene}.",
    faq: [["What is an open-source alternative to Zoom?", "{jitsi-meet} is Apache-2.0 licensed and runs in a browser, and {bigbluebutton} suits classes and webinars."], ["Can I run video meetings on my own server?", "Yes. {jitsi-meet}, {bigbluebutton}, {element-call} and {galene} can all be self-hosted, and {galene} asks for very moderate server resources."], ["Is there a video call app without a central server?", "{jami} says it is completely peer to peer. That is the project's own claim."]] },
  "ai-images": { h1: "Alternatives to Midjourney, DALL-E and Adobe Firefly", lede: "Make images with AI on a computer you own, or on a network of volunteers, instead of renting it by the month.",
    intro: ["The best known image generators are subscriptions to a service you cannot inspect. The open ones trade a bit of polish and some setup for a model you run yourself. {fooocus} is the easiest to start with, {comfyui} is the most flexible, {invokeai} has the friendliest canvas, and {draw-things} puts the whole thing on an iPhone or Mac, and {artcraft} composes images and video with 2D and 3D controls. {ai-horde} needs no install at all, because volunteers lend their spare graphics cards.",
      "Most of these need a recent graphics card, which is the real cost, and the open models were mostly trained on images collected from the web, which artists have objected to. Our scores measure how the tool treats you, and they do not yet weigh how a model was trained, so read that part of each review for yourself."],
    choose: "Start with the hardware you have. A recent Nvidia card or an Apple silicon Mac runs the local tools well, and with neither, a browser tool like {ai-horde} is the easy way in. Then ask how much you want to learn: {fooocus} is quick but no longer growing, {invokeai} is gentler, and {comfyui} rewards the time you put in. Check what happens if the company changes course, because the licence on the code is what lets you keep going.",
    faq: [["Can I generate AI images for free without a subscription?", "Yes. {fooocus}, {comfyui} and {invokeai} are free and run on your own computer, and {ai-horde} generates images in your browser for free, with a wait in the queue."],
      ["Do I need a powerful computer?", "For the local tools, you want a recent graphics card, though {fooocus} lists a 4 GB minimum. On Apple devices {draw-things} runs on the phone or Mac itself. If you have none of those, {ai-horde} runs on other people's machines."],
      ["Is AI image generation ethical?", "That depends on the model more than the tool. Most open models were trained on images scraped from the web, and many artists object. Adobe says its own Firefly models are trained on licensed content, but it needs an account and a subscription for the full experience."]] },
  maps: { h1: "Alternatives to Google Maps", lede: "Offline, private maps and navigation that don't follow you around.",
    intro: ["Google Maps is an excellent map run by an advertising company, and those two facts are connected. Maps that run on your phone from downloaded regions, built on OpenStreetMap data that volunteers edit and anyone may use, cut the connection. {comaps} gets you from A to B with no account and no trail, {osmand} packs offline navigation and a setting for nearly everything into one app, and {openstreetmap} is the map itself, which you can browse, download and edit.",
      "The field is young, so we only list what we have looked at closely, and more reviews will follow. {organic-maps} is a polished offline map and {transportr} plans public transport trips."],
    choose: "Ask three things. Does it work with no signal, because a good offline map is also a more reliable one on a hike or in a tunnel. Does it need an account, and does it say what it collects. And can you tell who pays for it. The honest trade-off with every alternative to Google Maps today is live traffic and business listings, where the giant still leads.",
    faq: [["Is there a Google Maps alternative that works offline?", "Yes. {comaps} and {osmand} let you download a region once and then search and navigate with no connection, and {comaps} needs no account."],
      ["Do I give up traffic information?", "Mostly, yes. Offline maps can't match Google on live traffic or on opening hours for busy places, and some days that matters."],
      ["Where does the map data come from?", "From OpenStreetMap, a map edited by volunteers around the world. It has gaps in some places, and you can fix them yourself."]] },
  files: { h1: "Alternatives to Google Drive, OneDrive and AirDrop", lede: "Ways to move and keep your files without renting space from a giant.",
    intro: ["People use cloud storage for two different jobs: getting a file from here to there, and keeping a copy somewhere safe and in sync. Different tools fit each job better than one giant service does. {localsend} moves files directly between devices on the same network, {syncthing} keeps folders in step between your own computers, and {cryptomator} locks files before they reach whatever cloud folder you already use.",
      "None of these needs you to hand your files to a company that earns money from knowing about them. {nextcloud} gives you your own cloud, and {pairdrop} sends files to a nearby device from the browser."],
    choose: "Decide first whether you need a transfer, a sync or a vault. For a one-off handover, a direct transfer needs nothing stored anywhere. For files you work on across machines, syncing directly between your own devices means no third party holds them. If you already pay for cloud storage and can't leave, encrypting before upload keeps the provider from reading anything.",
    faq: [["What is an alternative to AirDrop for Windows and Android?", "{localsend} works across Windows, Mac, Linux, Android and iOS over the same Wi-Fi, with no account."],
      ["Can I sync files without a cloud service?", "Yes. {syncthing} copies changes straight between your own devices. It takes some setup, and on phones the Android options are less settled than on the desktop."],
      ["How do I keep using Google Drive or OneDrive but keep my files private?", "{cryptomator} encrypts your files into a vault inside the folder first, so the provider only ever sees scrambled data."]] },
  notes: { h1: "Alternatives to OneNote, Evernote and Notion", lede: "Notes you own, in files you can still open in ten years.",
    intro: ["A good test of a notes tool is what happens if the company stops. {obsidian} and {joplin} keep your notes as ordinary files on your own device, so they keep working and keep opening. {cryptpad} takes the other route: a shared office suite in the browser where everything is encrypted, so even the people running the server can't read it.",
      "Between them they cover private notes, a personal knowledge base and writing together with other people. {logseq} links notes into an outline and {notesnook} encrypts them before they sync. {tiddlywiki} keeps a whole notebook in one file you own. For letters, reports and books, see the Writing category."],
    choose: "Look at where your notes live and whether you can walk away with them. Plain files such as Markdown are the safest, because any text editor can open them. Then think about collaboration: if several people must edit the same document, an encrypted shared editor suits better than files on one machine. Sync is the last question, since you can use free methods or pay the maker for an easy one.",
    faq: [["Is there a free alternative to Google Docs that is private?", "{cryptpad} offers documents, spreadsheets and slides in the browser, encrypted so the server can't read them. The main instance has a free tier and sells extra storage."],
      ["What is an alternative to OneNote that keeps notes as files?", "{obsidian} and {joplin} both store notes in open formats on your own device. Joplin is fully open source, while Obsidian is free to use but closed source."],
      ["Do I have to pay to sync notes between devices?", "No. Joplin syncs through Nextcloud, Dropbox or any WebDAV server, and Obsidian sells a sync service but also works with free alternatives."]] },
  writing: { h1: "Alternatives to Microsoft Word", lede: "Letters, reports and books in files you can still open in ten years.",
    intro: ["Word set the standard for word processing, and its .docx format is open enough that other programs can read it. The alternatives here take different roads. {calligra-words} is a word processor from the KDE project that saves in ODT. {zettlr} and {apostrophe} write in Markdown, which is plain text any editor can open, and {ia-writer} does the same on Mac, Windows and phones for a one-time price. {typst} and {lyx} suit documents with structure, such as theses, papers and books.",
      "The first stop for many people is {libreoffice}, which sits under Office because it also does spreadsheets and slides. It opens Word files and is closest in feel, so the tools here suit writers who would like a different way of working. {verityped} does something else again, keeping a record of how each piece was typed."],
    choose: "Start with what you hand over at the end. If people send you .docx files and expect them back, {libreoffice} is the safe choice. If you write long documents with chapters, citations and equations, {typst} or {lyx} suit better than styling every heading by hand. If you mostly write words, plain Markdown in {zettlr}, {apostrophe} or {ia-writer} keeps the files small and readable, and an export step produces the Word or PDF file someone else needs.",
    faq: [["Is there a free alternative to Microsoft Word?", "Yes. {libreoffice} is free and opens Word files, and it is listed under Office. {zettlr} and {apostrophe} are free Markdown writing apps, and {calligra-words} is a free word processor from KDE."],
      ["What is a Word alternative that uses plain text?", "{zettlr}, {apostrophe} and {ia-writer} all write in Markdown. Zettlr and Apostrophe are free and open source, and iA Writer is a one-time purchase."],
      ["What can I use instead of Word or LaTeX for a thesis?", "{typst} and {lyx} are built for long documents with citations and equations. Typst's compiler is Apache-2.0 and its web app has a free plan, and LyX is free software that pairs LaTeX with a point-and-click editor."],
      ["How can I show that I wrote something myself?", "{verityped} has no AI in it, refuses pasted text and saves a typing history that a reader can replay and check. It cannot show who was at the keyboard or whether the words were retyped from another screen."],
      ["Do these open Word files?", "{calligra-words} works with ODT, the open document format. {libreoffice} opens and saves Word files, though complicated layouts can shift."]] },
  search: { h1: "Alternatives to Google Search", lede: "Find things on the web without a tracker following each query.",
    intro: ["Google handles most of the world's searches, and its results sit between ads. The alternatives work differently. {kagi} is a search engine you pay for, which is how it avoids ads, {mojeek} builds its own index and says it does not track you, {marginalia} digs up the small personal web, and {searxng} asks many engines at once and hides who you are. {kiwix} puts Wikipedia and other libraries on your device for questions you can answer offline.",
      "None matches Google on every query, and several do better on some."],
    choose: "Decide what you are searching for. For everyday questions, a paid engine like {kagi} or a metasearch like {searxng} comes closest. For finding interesting writing, {marginalia} beats the giants. For facts, an offline copy of Wikipedia is quicker than you'd expect. Expect to pay, or to accept a smaller index.",
    faq: [["Is there a search engine with no ads?", "{kagi} sells search by subscription, so it carries no ads. The trade-off is paying for it. {marginalia} is free and ad-free but covers a narrow slice of the web."],
      ["Is there a search engine that does not track me?", "{mojeek} says it does not track searches and runs its own index, and {searxng} hides your identity from the engines it queries. Both claims rest on what the operators say."],
      ["Can I read Wikipedia offline?", "Yes. {kiwix} downloads Wikipedia and other collections to read with no connection."]] },
  news: { h1: "Alternatives to Google News", lede: "Follow the sites you chose, in the order they published.",
    intro: ["Google News decides which stories you see first. An RSS reader turns that around: you pick the sites, and they appear as they publish, with no ranking. {netnewswire} does this on Apple devices, {freshrss} and {miniflux} run on a server you control, {feedbin} is a paid hosted service, and {newsboat} lives in the terminal.",
      "RSS is an open format that has worked for more than twenty years, so you can switch readers and take your subscriptions with you."],
    choose: "Pick by who does the work. {netnewswire} and {feedbin} need no setup, {freshrss} and {miniflux} give you control for a little effort, and {newsboat} suits people who like a terminal. All of them export your list as OPML, so no choice is permanent.",
    faq: [["What is an alternative to Google News?", "An RSS reader. {netnewswire} on Apple devices and {freshrss} on a server you run show the sites you subscribe to, with no algorithm choosing for you."],
      ["How do I find feeds to follow?", "Most news sites and blogs publish a feed, and a reader can usually find it from the site's address."],
      ["Can I move between readers?", "Yes. Readers import and export subscriptions as OPML files."]] },
  passwords: { h1: "Open-source alternatives to Google Password Manager", lede: "Password managers you can inspect, and leave.",
    intro: ["A password manager holds the keys to everything else, so this is the place to be strict about whom you trust. All three tools here publish source code. {bitwarden} is a company with an open-source core and a generous free tier, and it syncs across your devices for you. {proton-pass} comes from the makers of Proton Mail, with encrypted storage and a free plan. {keepassxc} keeps a single file on your own computer, with no company in the picture and the syncing left to you.",
      "Either one is better than reusing a password, which is the thing that actually gets people hacked. {keepassdx} opens a KeePass vault on Android and {pass} keeps each password as an encrypted file."],
    choose: "The choice is between convenience and control. Bitwarden syncs between phone, laptop and browser without fuss and can be self-hosted if you want that. KeePassXC asks you to handle sync yourself and has no official phone app, and in return nothing leaves your machine unless you send it.",
    faq: [["Is there an open-source alternative to Google Password Manager?", "Yes. {bitwarden}, {proton-pass} and {keepassxc} all publish source code, at least for their apps."],
      ["Do I need an account for KeePassXC?", "No. It works on a local file, with no account or company involved."],
      ["Which is easier for a beginner?", "{bitwarden}, because it syncs for you. {keepassxc} suits people who are comfortable looking after a file."]] },
  photos: { h1: "Alternatives to Google Photos", lede: "Keep your pictures backed up and findable without handing them to an advertiser.",
    intro: ["A photo library is a lifetime of your life in one place, so who can read it matters. {ente} encrypts your photos before they leave your phone, {immich} backs your phone up to a server you run, {photoprism} and {piwigo} give you a library or gallery on your own server, and {digikam} keeps everything in folders on your computer.",
      "The scores differ a lot between phone backup and desktop tools, which is the point of scoring them."],
    choose: "Ask who can read your photos, what happens if you stop paying or stop running the server, and whether your pictures stay ordinary files you can move. Phone backup that just works usually costs money or time, and you decide which to spend.",
    faq: [["What is a private alternative to Google Photos?", "{ente} backs up and shares photos with end-to-end encryption, and its apps are open source. Storage plans are paid. {immich} stores your library on a server you run, which is free but takes some setup."],
      ["Can I keep my photos on my own computer?", "Yes. {digikam} organises a large library in ordinary folders, with tags and face detection, and nothing is locked inside it."],
      ["What if I do not want to run a server?", "Use {ente}, which hosts for you, or a desktop tool like {digikam}. Self-hosting {immich}, {photoprism} or {piwigo} is more work, and the work is yours."]] },
  effects: { h1: "Alternatives to Instagram filters", lede: "Edit, glitch and film with tools that do not need an account or an audience.",
    intro: ["Effects are the fun end of pictures. {photomosh} glitches photos, video and your webcam in the browser, {gmic} adds hundreds of filters to GIMP and Krita, {rawtherapee} develops raw photos with fine control, {shotcut} edits video without a watermark, and {obs-studio} builds backgrounds and overlays for calls.",
      "Most are free and open source, and none needs you to post anything."],
    choose: "Decide whether you want a quick look or a lot of control. Quick looks are the one thing the big apps do better, and the open tools win when you care about keeping your files, your skills and your privacy.",
    faq: [["What is a fun alternative to Instagram filters?", "{photomosh} applies glitch effects in the browser, and {gmic} adds film looks and painterly effects to desktop editors."],
      ["Is there a free video editor with no watermark?", "{shotcut} is free, open source and adds no watermark. {obs-studio} records and streams."],
      ["How do I get a custom background for calls?", "{obs-studio} has a virtual camera that Teams, Zoom and others can use as a webcam."]] },
  browsers: { h1: "Alternatives to Chrome", lede: "Browse the web with software that does not work for an ad company.",
    intro: ["A browser sees everything you read, so who makes it matters. {firefox} is the full-featured choice from a nonprofit, {librewolf} is Firefox with tracking stripped out, {tor-browser} hides where you are, {mullvad-browser} makes you look like everyone else, and {ladybird} is a new engine being built from scratch.",
      "Nearly all of them run on Firefox's engine, and that is the quiet point: a web with more than one engine stays open."],
    choose: "For most people {firefox} is the easy move, and you can tighten its settings or switch to {librewolf} later. Pick {tor-browser} when you need to stay unobserved and can accept slower pages. Expect a few sites to misbehave in the stricter browsers.",
    faq: [["What is a good alternative to Chrome?", "{firefox} runs on its own engine, comes from a nonprofit, and works with nearly every site."],
      ["Which browser is the most private?", "{tor-browser} hides your location by routing traffic through several relays, at the cost of speed. {librewolf} and {mullvad-browser} reduce tracking without that cost."],
      ["Can I move my bookmarks over?", "Yes. Browsers import and export bookmarks as standard files, so switching loses little."]] },
  apps: { h1: "Alternatives to Google Play and the App Store", lede: "Install apps from places that do not set the rules for what you can run.",
    intro: ["An app store decides what exists on your phone. {f-droid} lists only free software and tells you what each app does with your data, {obtainium} installs apps straight from their makers, {izzyondroid} adds more open source apps to F-Droid, {aurora-store} reaches the Play catalogue without an account, and {flathub} does the same job for Linux desktops.",
      "These are mostly for Android and Linux, because Apple's phones do not allow stores of this kind."],
    choose: "Start with {f-droid} and see whether the apps you need are there. For the rest, {obtainium} and {aurora-store} fill gaps. Expect fewer big brand names and more small tools made by people who care about the details.",
    faq: [["Is there an alternative to the Google Play Store?", "{f-droid} is a store for free and open source Android apps, run by a nonprofit."],
      ["Can I get Play Store apps without a Google account?", "{aurora-store} lets you browse and install them without signing in, though it still depends on Google's servers."],
      ["What about iPhones?", "Apple does not allow other stores in most places, so these tools are mainly for Android and Linux."]] },
  video: { h1: "Alternatives to YouTube and Netflix", lede: "Watch video you own, or what you chose, without a feed deciding the next thing.",
    intro: ["Video sites choose what plays next and watch what you watch. {vlc} plays almost any file, {mpv} does it with a bare window, {kodi} turns a computer into a media centre for your TV, {jellyfin} streams your own films and shows from your own server, and {newpipe} and {freetube} let you watch YouTube without an account or ads.",
      "Most of these work best with video you own, and the YouTube viewers carry a risk: they depend on YouTube's pages, so they can break until their volunteers fix them."],
    choose: "For one device, {vlc} is all most people need. If you have a library and a spare computer, {jellyfin} or {kodi} make it feel like a streaming service. To keep watching YouTube with less tracking, {newpipe} on Android and {freetube} on the desktop are the closest fit.",
    faq: [["What is an alternative to YouTube?", "{newpipe} on Android and {freetube} on the desktop show YouTube videos with no account or ads, and {peertube}, in Social feeds, is a federated video site run by many hosts."],
      ["What plays every video file?", "{vlc} and {mpv} play nearly every format with no account or ads."],
      ["Can I have my own Netflix?", "{jellyfin} and {kodi} serve the films and shows you own to your TV and other devices."]] },
  music: { h1: "Alternatives to Spotify", lede: "Play music you own, with players and servers that ask for nothing.",
    intro: ["Streaming services rent you the music and learn from what you play. {navidrome} streams your own files to your phone, {ampache} does it from a long-running web app, {strawberry} organises a big library on your computer, {mopidy} is a music server you can shape, and {funkwhale} lets communities host audio for each other.",
      "All of them work best with music you own, which is the trade: you do the collecting, and nobody can take it away."],
    choose: "If you already have your music as files, {strawberry} on a computer or {navidrome} for streaming to your phone will feel familiar. If you like tinkering, {mopidy} gives the most control. Expect to supply your own music.",
    faq: [["What is an alternative to Spotify?", "{navidrome} streams your own music files from a server you run, and {funkwhale} is a federated option."],
      ["Can I stream my own music to my phone?", "Yes. {navidrome} and {ampache} serve your collection to apps on your phone."],
      ["What organises a big music library?", "{strawberry} handles tags, playlists and large collections on your computer."]] },
  home: { h1: "Alternatives to Alexa and Google Home", lede: "Run lights, sensors and automations in your house without a vendor's cloud.",
    intro: ["Smart home gadgets usually come with an account and a company server that has to stay up. {home-assistant} runs the whole house on your own hardware, {openhab} does the same from an older project, {esphome} builds devices you program yourself, {zigbee2mqtt} replaces each brand's hub with one adapter, and {pi-hole} blocks ads and trackers across your network.",
      "The common thread is local control, so the lights still work when the internet does not."],
    choose: "Most people should begin with {home-assistant} and buy devices that work locally. Be ready for a real learning curve, and for the fact that the easiest gadgets are often the ones tied to a vendor.",
    faq: [["Is there an alternative to Alexa or Google Home?", "{home-assistant} is the leading open source option and runs on your own hardware."],
      ["Do I need to know how to code?", "Not to begin with, though {esphome} and {zigbee2mqtt} reward some tinkering."],
      ["How do I block ads across my whole network?", "{pi-hole} runs on a small computer and blocks known ad and tracking servers for every device."]] },
  office: { h1: "Alternatives to Microsoft 365 and Google Docs", lede: "One suite for documents, or a shared page everyone can write on, with files that stay yours.",
    intro: ["Office work leaves a lot of files behind, and those files last longer than the subscriptions that made them. {libreoffice} is a full suite from a foundation, {onlyoffice} looks and behaves like Microsoft's suite, and {collabora-online} puts LibreOffice in a browser with live editing. For writing together, {etherpad} is a plain page everyone types in at once, {hedgedoc} does the same in Markdown, and {la-suite-docs} is an editor the French and German governments build in the open.",
      "Microsoft files open in all of them, with the odd shift in a complex layout. For a word processor on its own, see the Writing category, for spreadsheets see Spreadsheets, and for presentations see Slides."],
    choose: "For one person, {libreoffice} is the straightforward choice. For a team editing together, look at {collabora-online} or {onlyoffice} on a server you run or rent, at {la-suite-docs} for a document editor with comments and subpages, or at {etherpad} and {hedgedoc} when plain text or Markdown is enough.",
    faq: [["What is a free alternative to Microsoft Office?", "{libreoffice} is a full suite from a nonprofit, and it saves in an open format."],
      ["Can we edit together like Google Docs?", "{collabora-online}, {onlyoffice}, {etherpad}, {hedgedoc} and {la-suite-docs} support live editing, usually on a server you set up."],
      ["Will my Word files open?", "Mostly yes. Complex layouts can shift, so check important documents. {la-suite-docs} lists .docx import and export."]] },
  spreadsheets: { h1: "Alternatives to Microsoft Excel and Google Sheets", lede: "Tables and calculations in tools you can host, read and leave.",
    intro: ["A spreadsheet is often where a small business keeps its real records, so it matters who holds them. {gnumeric} is a lean, precise desktop spreadsheet, and {libreoffice}, listed under Office suites, includes Calc. {grist}, {baserow} and {nocodb} give the grid a database underneath, so tables can link to each other, and you can run all three yourself. {visidata} suits people who live in the terminal and open files too big for anything else.",
      "{nocodb} is source available under a fair-code license, and the others here are open source."],
    choose: "Start with what the sheet is for. A set of calculations on one machine suits {gnumeric} or the Calc program in {libreoffice}. Records that several people edit, with links between tables, suit {grist}, {baserow} or {nocodb}. A pile of large CSV files suits {visidata}.",
    faq: [["Is there a free alternative to Excel?", "Yes. {gnumeric} and the Calc program in {libreoffice} are free desktop spreadsheets, and {grist} and {baserow} are free to host yourself."],
      ["What is an open-source alternative to Airtable?", "{grist} and {baserow} are open source and self-hostable, and {nocodb} is source available under the Sustainable Use License."],
      ["What should I use for very large CSV files?", "{visidata} opens large tables in the terminal and exports CSV, JSON, SQLite and Markdown."]] },
  slides: { h1: "Alternatives to Microsoft PowerPoint and Google Slides", lede: "Presentations written as text, in files that outlast the program.",
    intro: ["A slide deck made in a text file is small, easy to version and opens anywhere. {marp} turns Markdown into HTML, PDF or PowerPoint, {slidev} adds live code for developers, and {revealjs} is a browser framework that many other tools build on. {quarto} makes slides from code and data as one of many outputs, and {presenterm} runs a Markdown deck in your terminal.",
      "These tools suit people who are comfortable writing text. For dragging boxes around a slide, see {libreoffice}, which includes Impress, under Office suites."],
    choose: "Start with where the deck will be shown. For a PDF or a PowerPoint file to send around, {marp} is the simplest. For a talk with live code, look at {slidev} or {presenterm}. For slides built from analysis, {quarto} reruns the code each time.",
    faq: [["Is there a free alternative to PowerPoint?", "Yes. {marp}, {slidev}, {revealjs}, {quarto} and {presenterm} are free and open source, and {libreoffice} includes Impress."],
      ["Can these export PowerPoint files?", "{marp} exports PowerPoint, and {quarto} lists PowerPoint among its slide formats."],
      ["What if I want to drag boxes around?", "These tools are written in text. The Impress program in {libreoffice} is a point-and-click option."]] },
  websites: { h1: "Alternatives to Squarespace and Wix", lede: "Websites you can keep, in tools that let your pages leave with you.",
    intro: ["A Squarespace or Wix site lives on the company's servers, and the way out is narrow. Squarespace exports a WordPress-format file that leaves some page types behind, and Wix says its sites have to stay on Wix. {publii} builds a static site on your computer and publishes it to any host, {silex} and {webstudio} are visual builders that produce sites you can host yourself, and {wordpress} is the free software behind much of the web.",
      "For something smaller, {neocities} hosts hand-made pages for free, {bear-blog} is a plain blog with no trackers, and {carrd} makes one-page sites for $19 a year. {ghost}, listed under Email marketing, suits a publication with a newsletter."],
    choose: "Start with how much you want to build. For a single page, {carrd} is the quickest. For a blog, {bear-blog} is the lightest and {wordpress} the most flexible. For a whole site that you drag together in a browser, look at {silex} or {webstudio}, and for files you fully own, {publii} and {neocities} are the plainest.",
    faq: [["Is there a free alternative to Squarespace?", "Yes. {wordpress}, {publii}, {silex} and {webstudio} are free and open source, and {neocities} hosts sites for free."],
      ["Can I export my Squarespace site?", "Squarespace exports a WordPress-format file with layout pages, one blog and text and image blocks, so {wordpress} is the natural place to import it."],
      ["Can I move a Wix site to another host?", "Wix says a site has to be hosted on its servers, so moving means rebuilding the pages, for example in {silex} or {webstudio}."],
      ["Which of these needs no coding?", "{silex}, {webstudio}, {carrd} and {publii} are built for people who do not write code, and {wordpress} works the same way once a host has installed it."]] },
  "kids-languages": { h1: "Alternatives to Lingokids", lede: "Games that teach a child words and letters, from makers who publish what they collect and keep working when a subscription ends.",
    intro: ["Lingokids charges $13.49 a month or $161.88 a year on its website after a 7-day trial, and its App Store listing says the developer may use identifiers to track you across other companies' apps. The games here come from a different place. {antura} is an open source game for learning to read in five languages, {gcompris} and {eduactiv8} are free suites of activities for young children with reading and letters among them, and {lingoplaytime} plays toddler word games in 18 languages and is made by the author of this site.",
      "Few of these teach a second language the way a course does. Most teach letters, words and early reading, and the one that targets several home languages at once is the one made here."],
    choose: "Start with the age and the job. For a toddler growing up with two or three languages, {lingoplaytime} is built for exactly that, and for a child learning to read, {antura} covers five languages. For a family laptop and a wide set of activities, look at {gcompris} or {eduactiv8}.",
    faq: [["Are there free language apps for kids without ads?", "Yes. {antura}, {gcompris}, {eduactiv8} and {lingoplaytime} are free, and their makers describe them as having no ads."],
      ["Can a child use these without an account?", "Yes. {gcompris} and {eduactiv8} need no account, and {lingoplaytime} keeps a child's name in the browser on the device."],
      ["Do any of them work offline?", "{eduactiv8} and {gcompris} run on your own device, and {lingoplaytime} can save itself for offline use."]] },
  tv: { h1: "Alternatives to Google TV", lede: "Software for the big screen that shows your own library and your own apps, from makers who do not sell the home screen.",
    intro: ["Google's help page says Google TV sometimes shows ads, labelled as advertisements, and is paid by the advertiser, and its recommendations draw on your searches, purchases and watch activity. The tools here take the TV in a different direction. {libreelec} and {osmc} turn a small box into a Kodi media centre, {plasma-bigscreen} and {webos-ose} are whole open source television systems for people who like to tinker, {flauncher} replaces the Google TV home screen with a plain grid of apps, and {jellyfin-androidtv} shows a Jellyfin library on an Android TV, Shield or Fire TV.",
      "Kodi and Jellyfin themselves live in Video, as {kodi} and {jellyfin}, and they are the heart of most of what you see here. Replacing the software on a television you already own is hard, so most of these routes add a small box or a launcher instead."],
    choose: "Start with what you have. On a Google TV you keep, {flauncher} is the gentlest change, and for your own films and music from a box under the TV, {libreelec} runs on hardware you may already own while {osmc} sells you the box. If you run a Jellyfin server, {jellyfin-androidtv} puts it on the sofa screen, and {plasma-bigscreen} and {webos-ose} are for people who want to build.",
    faq: [["Can I get rid of the ads on my Google TV?", "Only partly. Google's help page says Apps only mode hides recommendations but shows installed apps and sponsored content, and {flauncher} replaces the home screen with a grid of apps, though it warns that it may be unstable."],
      ["Do smart TVs track what I watch?", "Some do, through automatic content recognition, which samples a short bit of sound or picture and matches it against a database. Texas's attorney general has sued Samsung and other TV makers over it, as Malwarebytes reported, and Samsung has settled; those suits are allegations."],
      ["What is the simplest TV box that avoids ads?", "A Raspberry Pi or old PC running {libreelec}, or an OSMC Vero, boots into Kodi with no account and no advertising row, and you add your own sources."]] },
  "remove-bg": { h1: "Alternatives to remove.bg", lede: "Cut the background out of a photo on your own machine, with tools that keep working when a website closes.",
    intro: ["remove.bg says its standalone website closes on 1 December 2026 and that its background removal is moving to Canva. The tools here run on your own computer or in your own browser, so the cutouts do not depend on a company keeping a site open. {rembg} is the best known, a command and Python library, {withoutbg} publishes open model weights and a Mac app, {backgroundremover} also handles video, and {imgly-background-removal} is a library for putting the feature in your own web page. {backgroundkiller} runs in the browser with nothing to install and is made by the author of this site.",
      "Models have their own licences, and some of the ones these tools can load limit commercial use, so check the one you use before you sell the results."],
    choose: "Start with how you work. For nothing to install, {backgroundkiller} works in a browser tab, and for a point-and-click Mac app, {withoutbg} is the closest. For scripts and batches, {rembg} is the usual choice, and {backgroundremover} adds video. To put cutouts inside your own web page, look at {imgly-background-removal}.",
    faq: [["Is remove.bg shutting down?", "Its home page says the standalone website will no longer be available from 1 December 2026 and that background removal is moving to Canva."],
      ["Is there a free alternative to remove.bg?", "Yes. {rembg}, {withoutbg}, {backgroundremover}, {backgroundkiller} and {imgly-background-removal} are free to run yourself."],
      ["Can I remove a background without uploading my photo?", "Yes. {rembg}, {withoutbg} and {backgroundremover} run on your own machine, and {backgroundkiller} and {imgly-background-removal} run inside the browser."]] },
  design: { h1: "Alternatives to Adobe Creative Cloud", lede: "Draw, lay out, edit and render without a subscription, in tools that keep your files open.",
    intro: ["Creative Cloud is rented software. Stop paying and your files still exist, but the programs that open them are gone, and the formats are built around Adobe's apps. Designers feel this most, because a project can outlive the licence it started under.",
      "The open field is stronger than it used to be. {inkscape} covers vector work, {gimp} and {krita} cover photos and painting, {darktable} handles RAW, {blender} covers 3D, {kdenlive} covers video, and {penpot} is an interface design tool that works in the browser. A newer group uses AI: {comfyui} runs image models on your own machine, and {artcraft} is an open-source studio for composing AI images and video. {affinity} is the one commercial option here, free to use but owned by Canva.",
      "Think of the six questions as a heuristic evaluation of the tool itself. Lock-in asks whether the file is a door you can walk through or a wall, and Self-direction asks whether the interface teaches you or nags you."],
    choose: "Start with the file format, since that decides whether your work survives the tool. Then ask who pays for it and what happens if they stop. The free tools have steeper learning curves than Adobe's, so budget time to learn them. For AI tools, check which models run on your own machine and which send your work to a service.",
    faq: [["Is there a free alternative to Adobe Creative Cloud?", "Yes, several. {inkscape}, {gimp}, {krita}, {darktable}, {blender} and {kdenlive} are free and open source and cover most of what Creative Cloud does, and {affinity} is free but closed."],
      ["What is a free alternative to Photoshop?", "{gimp} for photo editing and compositing and {krita} for painting and illustration. {affinity} is free too, though it is owned by Canva."],
      ["What is a free alternative to Illustrator?", "{inkscape} is a free, open-source vector editor built on SVG."],
      ["What is a free alternative to Lightroom?", "{darktable} is a non-destructive RAW editor and photo library that keeps your files on your own computer."],
      ["What is a free alternative to Premiere Pro?", "{kdenlive} is a free, open-source multi-track video editor."],
      ["What is an open-source alternative to Figma or Adobe XD?", "{penpot} is an open-source design and prototyping tool built on web standards, and you can host it yourself."],
      ["Are there open-source AI image tools?", "{comfyui} runs generation workflows on your own machine, and {artcraft} is an open-source studio for composing AI images and video. Check where each one sends your work and which models you load."]] },
  talk: { h1: "Alternatives to WhatsApp, Slack and Teams", lede: "Chat with people without a giant in the middle.",
    intro: ["Most of us keep several chat apps open at once because each of our friends and teams chose a different one. {signal} is the easy private option, run by a nonprofit with encryption on by default. {element} runs on the open Matrix standard, so different providers can talk to each other and you can host it yourself. {deltachat} builds chat on top of ordinary email, so there is no phone number to give and no company that can shut the network down. {simplex} works without any user ID and {briar} works without the internet."],
    choose: "The hard part of any chat alternative is that it only works if the people you talk to use it too. Start with a tool that works alongside the apps you already have, then move the conversations that matter most to somewhere you control. Look at who runs the network and whether you could take your contacts with you.",
    faq: [["What is a private alternative to WhatsApp?", "{signal} offers end-to-end encryption by default and is run by a nonprofit. {element} and {deltachat} are open alternatives that are harder to start with and harder for anyone to shut down."],
      ["Is there a messaging app that doesn't need a phone number?", "{deltachat} runs on email, so you sign up with an address or a chat relay and give out no phone number."]] },
  social: { h1: "Alternatives to Instagram and TikTok", lede: "Photos, video and following people on networks that no single company runs.",
    intro: ["Instagram and TikTok show what the score is for. They are free because advertising pays for them, and their feeds use infinite scroll, autoplay, notifications and recommendations. Our scoring puts them far below the open alternatives, and the comparison above shows by how much.",
      "{mastodon} is a network of independent servers with no ads and no algorithmic feed, {pixelfed} shares photos the way Instagram does, {loops} is a short-video app from the same developer, and {peertube} is video hosting from a French non-profit. They are smaller, and some are young, so the honest trade-off is audience. {bluesky} is built on an open protocol and lets you pick your feed."],
    choose: "Start with where your friends already are, since a social network is only as good as the people on it. Then check how the feed works, who pays for it, and whether you could take your followers with you if you left. Most of these let you follow people across servers, which makes leaving easier than it is on the big apps.",
    faq: [["What is an alternative to Instagram?", "{pixelfed} is a free, open-source photo-sharing network that doesn't run on one company's servers, and {mastodon} handles photos and text together."],
      ["What is an alternative to TikTok?", "{loops} is a federated short-video app from the Pixelfed developer, and {peertube} hosts longer video on servers run by many people. Both are much smaller than TikTok."],
      ["Do these apps have an algorithm?", "{mastodon} shows posts from the people you follow in chronological order. {loops} has a For You feed driven by engagement, hashtags and your social graph, so check how it behaves."]] },
  email: { h1: "Alternatives to Gmail and Outlook", lede: "Email you can take with you, from providers that are not selling your attention.",
    intro: ["Email is the one messaging system nobody owns, and Gmail has quietly turned it into a Google account. {thunderbird} is a free app that works with the mail you already have and keeps a copy on your computer, so you can leave a provider without losing your archive. {proton-mail} and {tuta} are encrypted mail services from European companies that say they are paid for by subscribers, not advertising.",
      "The first fixes how you read mail and the other two fix where it lives, and you can use both. {ferdium} takes a different route and puts your email and chat accounts in one desktop window, which does not replace Gmail or Outlook but makes them easier to live with. {posteo} is a paid mailbox from a small Berlin company."],
    choose: "Start with whether you can leave: a service that speaks standard mail protocols lets you move your archive, and one that does not locks you in a little. Then look at who pays for the service, and whether you want your own domain, so your address survives any change of provider.",
    faq: [["What is a private alternative to Gmail?", "{proton-mail} and {tuta} are encrypted email services with free plans, and both say they do not use ads."],
      ["Can I leave Gmail and keep my emails?", "Yes. Use an app like {thunderbird} to download your mail over IMAP, then move it to a new provider. A domain of your own makes the next move easy."],
      ["Can I read all my email and chat accounts in one place?", "{ferdium} gathers your email and messaging accounts, including WhatsApp and Slack, in one desktop app, so you manage them side by side."],
      ["Is there a free email app that isn't Outlook?", "{thunderbird} is free, open source and handles mail, calendar and contacts for any provider."]] },
  collect: { h1: "Alternatives to Pinterest and Google Keep", lede: "Collect, sketch and cite without feeding an engagement machine.",
    intro: ["Collecting things is a quiet, useful habit that most big platforms have turned into a feed. {arena} is a calm place to gather images, links and ideas over time. {zotero} collects and cites research sources and keeps them yours.",
      "Each has a simple job and stays out of your way while you do it. {linkwarden} keeps a copy of every page you save and {wallabag} saves articles to read later. {anki} helps you remember what you collect, and {datasette} turns a data file into a site."],
    choose: "Ask how easily you can take your collection with you. Zotero exports to standard formats and Linkwarden keeps a copy of every page you save. If you are building a body of work over years, pick the tool whose export you would trust on the day you leave it.",
    faq: [["What is an alternative to Pinterest?", "{arena} is a place to collect images, links and ideas with no algorithmic feed and no ads."],
      ["What is an open-source alternative to EndNote or Mendeley?", "{zotero} is open source, built by a non-profit, and exports your library to standard formats."]] },
  whiteboards: { h1: "Alternatives to Miro", lede: "Draw, diagram and think together on a shared canvas without paying for every seat.",
    intro: ["A shared canvas is the closest thing most teams have to a wall they can all write on, and the best known one is a subscription. On Miro's free plan only the three most recent boards stay editable, and its export page lists images, PDF and CSV and mentions no backup you could load back into an editor. {excalidraw} is a free browser whiteboard that needs no account for basic use, and {affine} puts documents and a whiteboard together in a workspace you can host yourself.",
      "{wbo} is a small self-hosted board where many people draw at once, {drawio} is a diagram editor with open source code, and {tldraw} is a canvas toolkit with a hosted app and a license that asks for a key in production."],
    choose: "Ask what you are making and who has to edit it. A quick sketch with colleagues suits Excalidraw, a diagram you draw alone suits draw.io, and a workspace that holds your notes beside your boards suits AFFiNE. If you plan to keep your boards for years, check how each tool exports before you fill it.",
    faq: [["Is there a free alternative to Miro?", "{excalidraw} is a free browser whiteboard that needs no account for basic use, and its code is MIT licensed."],
      ["Is there an open source alternative to Miro that I can host myself?", "{affine} is MIT licensed and can be run with Docker, and {wbo} is AGPL-3.0 licensed and runs with Docker or Node.js."],
      ["Can I draw diagrams with other people in real time?", "{excalidraw} offers live collaboration that is end-to-end encrypted, and {wbo} updates its board in real time for everyone connected. The draw.io repository says its version does not support real-time collaborative editing."]] },
  analytics: { h1: "Alternatives to Google Analytics", lede: "Count your visitors and see what they read without handing their trail to an advertising company.",
    intro: ["Most site owners want a small set of answers: how many people came, which pages they read and where they arrived from. Google Analytics gives those and more, and its help pages say it collects first-party cookies, device and browser data and the IP address, with cookies that last two years by default. {goatcounter} is open source, adds about 3.5 KB to a page and can be hosted for free or run as a single binary, and {plausible} and {umami} are open source tools that say they use no cookies.",
      "{matomo} is a full platform you can run on your own server, {fathom} and {simple-analytics} are paid hosted services, and {posthog} is a bigger toolbox for product analytics that suits small self-hosted setups and hobbyists in its own docs."],
    choose: "Decide who looks after the server. If you want none, a paid service such as Fathom or Simple Analytics, or the free hosted GoatCounter, is the short route. If you want your data on your own machine, GoatCounter needs the least, Umami needs Node.js and PostgreSQL and Plausible's Community Edition leaves out some features the cloud has.",
    faq: [["What is an open source alternative to Google Analytics?", "{goatcounter}, {plausible}, {umami} and {matomo} are all open source, and each can be run on your own server."],
      ["Is there a free alternative to Google Analytics?", "{goatcounter} offers a free hosted service and can be self-hosted without restrictions, and {simple-analytics} has a free plan for hobby sites with one month of history and a badge on your site."],
      ["Which alternative needs no cookie banner?", "{fathom} says it does not use cookies, and {plausible} and {umami} say they use none. Whether you need a banner is a legal question for your own site, so check it with someone who knows your rules."]] },
  "email-marketing": { h1: "Alternatives to Mailchimp", lede: "Send email to your readers and customers without leaving the list on someone else's server.",
    intro: ["Mailchimp's free plan allows 250 contacts and no automations, its paid plans start at €24 and €41 a month at 1,500 contacts and €318 for Premium, and Intuit owns it. {listmonk} runs as one program next to a PostgreSQL database under AGPL-3.0, and {keila} is an AGPL tool made in Germany that you can also use hosted.",
      "{mautic} is a marketing automation platform governed by its community, {ghost} is a publishing site with newsletters built in, {buttondown} is a hosted newsletter service that says it is profitable and self-funded, and {kit} is a hosted service for creators with a free plan up to 10,000 subscribers."],
    choose: "Start with where the sending happens. Buttondown, Kit and Ghost(Pro) handle delivery for you. listmonk, Keila and Mautic leave you to pick and look after a sending service, and the reputation of that domain is yours.",
    faq: [["What is an open source alternative to Mailchimp?", "{listmonk}, {keila} and {mautic} are open source, and each can be run on your own server."],
      ["Is there a free alternative to Mailchimp?", "{listmonk} is free to self-host, and {kit} has a free plan for up to 10,000 subscribers, with Kit branding and email support only."],
      ["Can I take my subscribers with me?", "Mailchimp exports contacts in a ZIP, once every 24 hours. {buttondown} exports subscribers as a CSV, and a self-hosted tool keeps them in a database you control."]] },
  donations: { h1: "Alternatives to Patreon", lede: "Let people pay you for what you make without handing a large share to a platform.",
    intro: ["Patreon's pricing page lists 10% of the income you earn on a new page, plus processing fees. {liberapay} is run by a French non-profit and takes recurring gifts only, {ko-fi} charges nothing on one-off tips, and {github-sponsors} charges nothing on personal accounts.",
      "{open-collective} lets groups collect and spend money in the open through a fiscal host, {buy-me-a-coffee} takes a 5% platform fee on top of Stripe, and {steady} is a Berlin platform that takes a 10% commission and handles VAT."],
    choose: "Start with what you want to offer. If you only want gifts, Liberapay or Ko-fi tips are the lightest. If you want paid tiers with perks, look at Ko-fi, Buy Me a Coffee or Steady, and if your work lives on GitHub, Sponsors costs a developer nothing.",
    faq: [["What is a non-profit alternative to Patreon?", "{liberapay} is run by a non-profit based in France, and {open-collective} is now run by a community-governed non-profit."],
      ["Which Patreon alternative has no fees?", "{github-sponsors} charges personal accounts no fee, {ko-fi} charges nothing on one-off tips, and card processors still take their own share."],
      ["Can I offer paid tiers outside Patreon?", "{ko-fi}, {buy-me-a-coffee} and {steady} all offer memberships. {liberapay} does not, because it only takes gifts with nothing promised in return."]] },
  books: { h1: "Alternatives to the Kindle store", lede: "Leave the Kindle ecosystem for books you keep, in files you control.",
    intro: ["Buying a book from the Kindle store means buying a licence to read it inside Amazon's system, on Amazon's terms. The book sits in a format only Amazon's apps and devices are built around, and it can be changed or taken back without your say. That is the opposite of a convivial tool, because the shelf only works as long as the store is willing.",
      "You can leave without giving up reading. {standard-ebooks} and {gutenberg} give you tens of thousands of free books as plain files. {calibre} keeps your library in a folder on your own computer and converts between formats. {koreader} replaces the reading app on your device, and {audiobookshelf} does the same job for audiobooks if you want out of Audible.",
      "A public library lends ebooks and audiobooks too, usually through an app, and it is the oldest convivial tool on this page. Buying from authors and publishers who sell files without copy protection is the other piece, because a file you can move is a book you own."],
    choose: "Start with where your books are stored and whether you could read them if the store vanished tomorrow. A folder of open files is the safe answer. Then check that your reader opens what you keep, since some devices take only certain formats, and that you are happy to run anything that needs a server. Leave your existing Kindle purchases where they are until you know what you want to do with them.",
    faq: [["What is an alternative to the Kindle store?", "There is no single replacement, and that is the point. Free libraries such as {standard-ebooks} and {gutenberg} cover older books, your public library covers new ones, and {calibre} holds everything you own. Some authors and publishers sell books without copy protection."],
      ["Can I move my Kindle books to Calibre?", "Books bought from Amazon are usually protected, and the rules on removing that protection differ from country to country, so we don't cover how to do it. The safe path is to keep reading them in the Kindle app and to buy new books as files you can keep."],
      ["Can I keep my Kindle device?", "Yes, with limits. A Kindle opens files you load onto it, and {koreader} can replace its reading software once the device is unlocked. Many people simply move to an e-reader that takes open formats."],
      ["How do I listen to audiobooks without Audible?", "Buy or borrow audio files you can keep and play them with {audiobookshelf}, which runs on your own server, or with any player that opens the files. Check that the audiobook comes without copy protection before you pay."],
      ["Are free ebooks any good?", "Yes, for older books. {standard-ebooks} editions are carefully typeset, and {gutenberg} holds more than 75,000 titles, though the formatting varies."]] }
};
const FEES = {
  websites: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each tool's own pages in November 2026. Every price is in US dollars. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Hosting and export"],
    rows: [
      { slug: "squarespace", bench: true, v: ["A 14-day trial, no card needed", "Basic $19, Core $29, Plus $49, Advanced $99 a month, billed yearly", "Plan and store features: a 2% store fee on Basic and none above, card rates from 2.9% + $0.30 down to 2.5% + $0.30", "Hosted by Squarespace; export is a WordPress-format file of some page types"], src: ["Pricing", "https://www.squarespace.com/pricing"], src2: ["Exporting your site", "https://support.squarespace.com/hc/en-us/articles/206566687-Exporting-your-site"] },
      { slug: "wix", bench: true, v: ["A free plan, with Wix branding", "Light $17, Core $29, Business $39, Business Elite $159 a month, billed yearly", "Storage from 2 GB to unlimited, 2 to 100 collaborators, and ecommerce features", "Hosted on Wix's servers"], src: ["Plans", "https://www.wix.com/plans"], src2: ["Exporting or embedding your Wix site", "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere"] },
      { slug: "wordpress", v: ["Free software under the GPL", "No licence fee; a host and a domain cost extra", "Your host, plus any themes and plugins you buy", "Self-hosted; the download page recommends PHP 8.3 or newer with MySQL 8.4 or MariaDB 10.11 or newer"], src: ["Download", "https://wordpress.org/download/"] },
      { slug: "publii", v: ["Free desktop app", "Free; themes come free and premium", "Premium themes and your own hosting", "Runs on Windows, Mac and Linux; deploys to GitHub Pages, GitLab Pages, Netlify, S3, Google Cloud or FTP and SFTP"], src: ["Publii", "https://getpublii.com/"] },
      { slug: "silex", v: ["Free, with all features", "Free; managed hosting is arranged through the chat", "Nothing", "Hosting included on the official instance, or self-host"], src: ["Silex", "https://www.silex.me"] },
      { slug: "webstudio", v: ["A free plan", "Pro $15 a month billed yearly; Team $35", "Monthly page views: Pro includes 100,000 and charges $20 per 100,000 beyond", "Export and deploy to GitHub Pages, Netlify, Cloudflare Pages or Vercel, or self-host"], src: ["Pricing", "https://webstudio.is/pricing"] },
      { slug: "neocities", v: ["Free: 1 GB storage and 200 GB bandwidth", "Supporter $5 a month", "Storage and bandwidth: 50 GB and 3,000 GB on Supporter, which also adds custom domains", "Hosted by Neocities; upload by browser editor, CLI, WebDAV or SFTP"], src: ["Supporter plans", "https://neocities.org/supporter"] },
      { slug: "bear-blog", v: ["A free blog with free themes", "A paid upgrade, as a subscription or a lifetime purchase", "Your choice of subscription or lifetime", "Hosted by Bear Blog, with RSS and Atom feeds"], src: ["Upgrade docs", "https://docs.bearblog.dev/upgrading-from-subscription-to-lifetime/"] },
      { slug: "carrd", v: ["Free for up to three sites, with Made with Carrd branding", "Pro Standard from $19 a year for 10 sites; Pro Plus from $49 a year for 25", "Number of sites; Plus adds redirects, password protection and variables", "Hosted by Carrd; Pro Plus can download a site as a zip of HTML, CSS and JS"], src: ["Pro plans", "https://carrd.com/pro"], src2: ["Downloading a site", "https://carrd.com/docs/sites/downloading"] }
    ]
  },
  spreadsheets: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each tool's own pages in November 2026, in US dollars. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Self-hosting and extras"],
    rows: [
      { slug: "microsoft-excel", bench: true, v: ["Excel for the web is free for one person, with 5 GB of cloud storage", "Microsoft 365 Personal $99.99 a year or $9.99 a month; Family $129.99 or $12.99; business plans from $7.00 per user a month", "Plan and number of people; Copilot features differ by plan", "No; paid plans renew automatically"], src: ["Excel", "https://www.microsoft.com/en-us/microsoft-365/excel"] },
      { slug: "gnumeric", v: ["Free", "None", "Nothing", "Open source; Linux and Windows"], src: ["gnumeric.org", "http://www.gnumeric.org"] },
      { slug: "grist", v: ["Free: 5,000 records per document, 10 team members, 1 GB of attachments per document", "Pro $10 per user a month, $8 billed yearly; Business $30 or $24 with a 5-user minimum", "Users and plan; the free tier limits records and API calls", "Community edition is free to host; a free activation key exists for qualifying self-hosters; paid edition $30 or $24 per user"], src: ["Pricing", "https://www.getgrist.com/pricing/"] },
      { slug: "baserow", v: ["Free: 3,000 rows per workspace", "Premium $10 per user a month billed yearly, $12 monthly; Advanced $18 or $22", "Rows per workspace (50,000 or 250,000) and users", "Self-hosting is offered"], src: ["Pricing", "https://baserow.io/pricing"] },
      { slug: "nocodb", v: ["Free: 3 editors, 10 commenters, 1,000 records and 1 GB of storage", "Plus $12 per seat a month billed yearly ($15 monthly); Business $24 ($30); Scale $45 ($54)", "Seats, records (50,000, 300,000 or 1 million) and storage", "Self-hosted Community edition is free; Docker; Sustainable Use License"], src: ["nocodb.com", "https://nocodb.com/"] },
      { slug: "visidata", v: ["Free", "None; optional support through Patreon and GitHub Sponsors", "Nothing", "Open source, in your terminal"], src: ["visidata.org", "https://www.visidata.org/"] }
    ]
  },
  notes: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each service's own pricing pages in November 2026, in the currency each page showed us from Berlin. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Self-hosting and extras"],
    rows: [
      { slug: "notion", bench: true, v: ["Free plan: 7 days of page history and 5 MB files", "Plus $10 and Business $20 per member per month; up to 20% off yearly", "Members, page history (7, 30 or 90 days) and file size (5 MB free, 5 GB paid)", "No; AI is a limited trial on Free and Plus, and custom agents cost $10 per 1,000 credits"], src: ["Pricing", "https://www.notion.com/en-US/pricing"] },
      { slug: "obsidian", v: ["The app is free, with no sign-up and no stated limits", "Sync $4 per user per month billed yearly, $5 monthly; Publish $8 per site per month yearly, $10 monthly; Catalyst $25 once", "Users for Sync, sites for Publish", "Notes are files on your device; Commercial use is listed at $50 per user per year; 40% off for students and nonprofits"], src: ["Pricing", "https://obsidian.md/pricing"] },
      { slug: "joplin", v: ["The app is free and open source; no free cloud plan on the pricing page", "Basic €2.99 a month (€2.40 billed yearly), Pro €5.99 (€4.79), Pro 100 GB €9.99 (€7.99), Teams €7.99 per user", "Storage (2, 30 or 100 GB), maximum note size (10 or 200 MB), and sharing, which starts at Pro", "Joplin Server Business for self-hosting from €3.33 per user a month; 50% education discount"], src: ["Plans", "https://joplinapp.org/plans/"] },
      { slug: "cryptpad", v: ["A free account on a public instance", "Paid individual, team and organization plans on cryptpad.fr run from €5 to €100 a month", "Storage and support", "Self-hosting is free; a managed instance starts at €1,500 a year"], src: ["Pricing", "https://cryptpad.org/pricing/"] },
      { slug: "notesnook", v: ["Free: 50 MB of storage a month, 10 MB files, 50 notebooks, end-to-end encrypted", "Essential $1.99 a month ($19.99 yearly), Pro $6.99 ($69.99), Believer $8.99 ($89.99); 5-year plans for Pro and Believer", "Storage (1, 10 or 25 GB a month), file size (100 MB, 1 GB, 5 GB), and notebook limits", "Cancelling moves you to the free plan and keeps your notes"], src: ["Pricing", "https://notesnook.com/pricing/"] },
      { slug: "logseq", v: ["Free", "None", "Nothing", "Open source"], src: ["logseq.com", "https://logseq.com/"] },
      { slug: "tiddlywiki", v: ["Free", "None", "Nothing", "Open source; the whole notebook is one file you keep"], src: ["tiddlywiki.com", "https://tiddlywiki.com/"] }
    ]
  },
  passwords: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each service's own pricing pages in November 2026, in the currency each page showed us from Berlin. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Self-hosting and extras"],
    rows: [
      { slug: "google-password-manager", bench: true, v: ["Free, built into Chrome and Android", "None", "Nothing, though it ties your passwords to one Google account", "No"], src: ["Password Manager", "https://passwords.google.com"] },
      { slug: "bitwarden", v: ["Free forever: unlimited devices and passwords, passkeys, and sharing with one other person", "Premium $19.80 a year ($1.65 a month); Families $47.88 a year for six", "Users and features such as the built-in authenticator, file attachments and emergency access", "Self-hosting is listed on the Enterprise plan at $6 per user a month"], src: ["Pricing", "https://bitwarden.com/pricing/"] },
      { slug: "keepassxc", v: ["Free and open source", "None", "Nothing", "Your passwords sit in one file on your own computer; syncing is up to you"], src: ["keepassxc.org", "https://keepassxc.org/"] },
      { slug: "proton-pass", v: ["Free: unlimited logins and devices, 2 vaults, 10 hide-my-email aliases, 1 GB", "Pass Plus $1.99 a month on yearly billing ($23.88 first year, then $35.88); Family $2.79 ($33.48, then $59.88); Unlimited $6.49 ($77.88, then $119.88)", "Users, vaults, aliases and extras such as item history, file attachments and integrated 2FA", "Unlimited bundles other Proton services; no self-hosting listed"], src: ["Pricing", "https://proton.me/pass/pricing"] },
      { slug: "keepassdx", v: ["Free and open source (GPL-3.0), with tips welcome", "None", "Nothing", "Android app that opens KeePass files; collects no user data"], src: ["keepassdx.com", "https://www.keepassdx.com/"] },
      { slug: "pass", v: ["Free", "None", "Nothing", "Passwords are encrypted files in a folder you own"], src: ["passwordstore.org", "https://www.passwordstore.org/"] }
    ]
  },
  email: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each service's own pricing pages in November 2026, in the currency each page showed us from Berlin. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Custom domains and extras"],
    rows: [
      { slug: "gmail", bench: true, v: ["Free, with 15 GB shared across Gmail, Drive and Photos", "Google One Basic 100 GB €1.99 a month; Google AI Plus 2 TB €9.99; Google AI Pro 5 TB €21.99 (monthly billing)", "Storage, shared with up to 5 others; the higher plans add Gemini features", "Custom domains come through Google Workspace"], src: ["Google One", "https://one.google.com/about/plans"] },
      { slug: "proton-mail", v: ["Free: 1 GB, 1 encrypted address, 150 messages a day, 25 MB attachments", "Mail Plus $2.49 a month on yearly billing ($29.88 first year, then $47.88); Unlimited $6.49 ($77.88, then $119.88)", "Storage (1 GB, 15 GB, 500 GB), addresses and domains", "Mail Plus has 1 custom domain, Unlimited has 3; Free has no IMAP or SMTP for other mail apps"], src: ["Pricing", "https://proton.me/mail/pricing"] },
      { slug: "tuta", v: ["Free: 1 GB, one calendar, 3 labels", "Revolutionary €3 a month paid yearly (€3.60 monthly); Legend €8 yearly (€9.60 monthly)", "Storage (1 GB, 20 GB, 500 GB), extra addresses (15 or 30) and calendars", "Custom domains: 3 on Revolutionary, 10 on Legend; prices include taxes"], src: ["Pricing", "https://tuta.com/pricing"] },
      { slug: "posteo", v: ["No free plan and no trial that we found", "€1 a month for 4 GB, with all features", "Storage, up to 50 GB at €0.25 per extra GB a month", "Pay in advance by PayPal, bank transfer, card or cash"], src: ["Features", "https://posteo.de/en/site/features"] },
      { slug: "thunderbird", v: ["Free and open source", "None", "Nothing; mail itself comes from your own provider", "A mail app, not a mail service"], src: ["thunderbird.net", "https://www.thunderbird.net/"] },
      { slug: "ferdium", v: ["Free and open source", "None", "Nothing", "Brings your existing mail and chat services into one window"], src: ["ferdium.org", "https://ferdium.org/"] }
    ]
  },
  photos: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each service's own pricing pages in November 2026, in the currency each page showed us from Berlin. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Self-hosting and extras"],
    rows: [
      { slug: "google-photos", bench: true, v: ["Free to 15 GB, shared across Gmail, Drive and Photos", "Google One Basic 100 GB €1.99 a month; Google AI Plus 2 TB €9.99; Google AI Pro 5 TB €21.99 (monthly billing)", "Storage, shared with up to 5 others", "No"], src: ["Google One", "https://one.google.com/about/plans"] },
      { slug: "ente", v: ["Free: 10 GB", "Starter 50 GB $2.49 a month ($29.88 yearly); Popular 200 GB $4.99 ($59.88); Pro 1 TB $9.99 ($119.88); Pro+ 2 TB $19.99 ($239.88)", "Storage", "Family sharing for up to 5 members at no extra cost; the code is open"], src: ["ente.com", "https://ente.com/"] },
      { slug: "immich", v: ["Free to self-host", "Optional lifetime support license: $25 for one user, $100 for a family; it unlocks no extra features", "Nothing", "Self-hosted; AGPL"], src: ["immich.app", "https://immich.app/"] },
      { slug: "photoprism", v: ["Community edition is free to self-host", "Essentials €2 a month, Plus from €6, billed monthly; hosted by PikaPods from $6.50", "Edition, and for the hosted option, the plan", "Self-hosted; the card text on the page showed €200 and €600, which we took to be a formatting error"], src: ["Editions", "https://www.photoprism.app/editions"] },
      { slug: "piwigo", v: ["Free to self-host, with installation, updates and backups left to you", "Cloud Pro €384 a year (€32 a month) for 10 GB; Team €1,308 for 100 GB; Enterprise €2,628 for 250 GB; VIP €5,268 for 1 TB; excl. VAT", "Storage and the number of administrators; extra storage from €5.50 a month per 50 GB", "30-day free trial for the hosted plans"], src: ["Pricing", "https://piwigo.org/pricing"] },
      { slug: "digikam", v: ["Free and open source", "None", "Nothing", "A desktop photo manager, with no hosting"], src: ["digikam.org", "https://www.digikam.org/"] }
    ]
  },
  writing: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each tool's own pages in November and December 2026. Prices are in US dollars. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Platforms and extras"],
    rows: [
      { slug: "microsoft-word", bench: true, v: ["Word for the web is free, with 5 GB of cloud storage and basic spelling and grammar", "Microsoft 365 Personal $99.99 a year or $9.99 a month; Family $129.99 a year or $12.99 a month; no one-time price on the page", "People, up to 6 on Family, and storage, 1 TB on Personal and 2 TB shared on Family", "Desktop Word and Copilot AI features come with the subscription"], src: ["Word", "https://www.microsoft.com/en-us/microsoft-365/word"] },
      { slug: "verityped", v: ["Free for writers with no account, and one free workspace for up to 30 writers", "Pro $149 a year for each person who collects writing, tax included", "Workspaces and the number of writers", "Web browser; Word, PDF, Markdown and text exports are free"], src: ["Pricing", "https://verityped.com/pricing/"] },
      { slug: "zettlr", v: ["Free and open source, with no hidden costs", "None, supported by donations", "Nothing", "Windows, macOS and Linux"], src: ["zettlr.com", "https://www.zettlr.com/"] },
      { slug: "apostrophe", v: ["Free, GPL-3.0 or later", "None", "Nothing", "Install from Flathub; Linux"], src: ["Apostrophe", "https://apps.gnome.org/Apostrophe/"] },
      { slug: "calligra-words", v: ["Free, GPL-2.0 or later", "None listed", "Nothing", "Linux install shown; other platforms linked but not listed"], src: ["Calligra Words", "https://apps.kde.org/calligra.words/"] },
      { slug: "typst", v: ["The web app is free: 200MB of storage and up to 100 files per project; the compiler is free to run yourself", "Pro $7.99 a month, with 2GB and 1,000 files per project; On-Premises is custom, from 5 members", "Storage, files per project and features; annual billing saves 14%", "Web app, plus a command line compiler"], src: ["Pricing", "https://typst.app/pricing/"] },
      { slug: "ia-writer", v: ["A free 7-day trial", "$49.99 on Mac, $29.99 on Windows, $49.99 on iPhone and iPad, paid once", "The platform, with no subscription on those platforms", "Android has a subscription with no price shown"], src: ["Pricing", "https://ia.net/pricing"] },
      { slug: "lyx", v: ["Free software", "None", "Nothing", "Linux, Windows and Mac"], src: ["lyx.org", "https://www.lyx.org/"] }
    ]
  },
  analytics: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each service's own pricing pages in November 2026, with the sliders set to about 10,000 and 100,000 pageviews a month. Prices are monthly billing in the currency each page showed us from Berlin, euros or dollars as marked. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Self-hosting and extras"],
    rows: [
      { slug: "google-analytics", bench: true, v: ["Standard properties are free", "Analytics 360 raises the limits; no price on the limits page", "Data volume limits, such as 10 million events per query before sampling and 14 months of retention", "No"], src: ["Property limits", "https://support.google.com/analytics/answer/9826983?hl=en-GB"] },
      { slug: "goatcounter", v: ["Hosted free for reasonable public use", "None, donations go through GitHub Sponsors", "Nothing, though millions of pageviews a day is too much and should be self-hosted", "Free to self-host"], src: ["goatcounter.com", "https://goatcounter.com/"] },
      { slug: "plausible", v: ["30-day trial with all Business features, no card", "Starter, Growth, Business: €9, €14, €19 at 10,000 pageviews and €19, €29, €39 at 100,000", "Pageviews and custom events; Starter is one site, Growth up to 3, Business up to 10; yearly billing saves two months", "Community Edition is free, without funnels, revenue goals or single sign-on"], src: ["Pricing", "https://plausible.io/#pricing"], src2: ["Plans", "https://plausible.io/docs/subscription-plans"] },
      { slug: "umami", v: ["Hobby is $0: 100K events a month, 1 site, 6 months of data", "Pro $20 with 1 million events and up to 20 sites, then $0.00003 an event; Business $200 with 10 million events", "Events, sites and how long data is kept", "Free to self-host"], src: ["Pricing", "https://umami.is/pricing"] },
      { slug: "matomo", v: ["On-Premise Community is free, with unlimited users and hits", "Cloud Business: €22 at 50,000 hits, €38 at 100,000, €75 at 300,000", "Hits, which include events and downloads as well as pageviews; extra hits cost €2.20 per 5,000", "Cloud data is stored in Europe, and On-Premise runs on your own server"], src: ["Pricing", "https://matomo.org/pricing/"] },
      { slug: "fathom", v: ["None, 7-day trial with a card", "$15 covers up to 100,000 pageviews, so 10,000 and 100,000 cost the same; $25 up to 200,000, $45 up to 500,000", "Pageviews; every plan includes 50 sites and more come in packs of 50 for $10 a month", "No"], src: ["Pricing", "https://usefathom.com/pricing"] },
      { slug: "simple-analytics", v: ["Free for hobby sites: unlimited pageviews under fair use, 5 sites, 1 month of history, a badge on your site", "€20 at 100,000 pageviews, €30 at 250,000, €40 at 500,000, €60 at 1 million", "Pageviews, and €20 a month for each extra user", "No"], src: ["Pricing", "https://www.simpleanalytics.com/pricing"] },
      { slug: "posthog", v: ["The first 1 million events a month", "Pay as you go: $0.00005 an event from 1 to 2 million, falling to $0.000009 above 250 million", "Events", "Open source and free to self-host"], src: ["Product analytics pricing", "https://posthog.com/docs/product-analytics/pricing"] }
    ]
  },
  "email-marketing": {
    h: "What it costs",
    intro: "The numbers people shop on, read from each service's own pricing pages in November 2026, with the sliders set to about 1,000 and 10,000 subscribers. Prices are monthly billing in the currency each page showed us from Berlin, euros or dollars as marked. Fees change, so check the linked page before you commit.",
    cols: ["Free option", "Paid price", "What the price scales with", "Self-hosting and extras"],
    rows: [
      { slug: "mailchimp", bench: true, v: ["250 contacts, 500 sends a month, 1 audience", "Essentials €24.12 and Standard €40.95 at 501 to 1,500 contacts; Essentials €100.10 and Standard €122.85 at 5,001 to 10,000; Premium from €318.51, after the 14-day trial", "Contacts and monthly sends, with 15% off above 10,000 contacts; going over a contact or send limit costs more", "No"], src: ["Pricing", "https://mailchimp.com/pricing/"] },
      { slug: "listmonk", v: ["Free and open source", "None from listmonk; its page links to unaffiliated hosts and shows no prices", "Your server and the SMTP service you send through", "A single binary or Docker, plus PostgreSQL"], src: ["listmonk.app", "https://listmonk.app/"] },
      { slug: "ghost", v: ["A free signup", "Starter $18; Publisher $35 at 1,000 members and $105 at 10,000; Business $239 for up to 10,000; yearly billing brings these to $15, $29 and $199 at 1,000 members", "Members on Publisher, while Starter caps at 1,000 members and Business at 10,000", "0% from Ghost on paid subscriptions, and payment processor fees still apply"], src: ["Pricing", "https://ghost.org/pricing/"] },
      { slug: "buttondown", v: ["The first 100 subscribers", "$29 at 1,000 subscribers and $79 at 10,000, or $290 and $790 a year; add-ons such as tagging, paid subscriptions and analytics cost $9 each extra", "Active subscribers, with $139 at 13,000 and at most one email a day to the full list", "50% off for registered non-profits"], src: ["Pricing", "https://buttondown.com/pricing"] },
      { slug: "keila", v: ["None, the FAQ says", "Hosted from €8 a month for 2,000 emails to €32 for 15,000", "Emails sent, with unlimited contacts", "Open source (AGPLv3) with an official Docker image; bring SMTP, SES, Mailgun, Postmark or SendGrid"], src: ["Try Keila", "https://www.keila.io/try"] },
      { slug: "mautic", v: ["The software is free to self-host", "Hosting by Dropsolid, Mautic's hosting partner: Essential €247.50 a month billed annually (€275 quarterly) with 50,000 contacts and emails; Professional from €1,237", "Contacts and emails per month, and shared or dedicated hosting", "Self-host on your own infrastructure; setup and migration fees vary by hosting partner"], src: ["mautic.org", "https://www.mautic.org/"] },
      { slug: "kit", v: ["Free up to 10,000 subscribers", "Creator $39 and Pro $79 at 1,000 subscribers; Creator $139 and Pro $189 at 10,000; yearly billing is 17% cheaper", "Subscribers, though the free plan covers up to 10,000 without automations or sequences", "3.5% + 30c on digital products and subscriptions on every plan"], src: ["Pricing", "https://kit.com/pricing"] }
    ]
  },
  donations: {
    h: "What it costs",
    intro: "The numbers people shop on, read from each platform's own pages in November 2026. Fees change, so check the linked page before you commit.",
    cols: ["Platform fee", "Processing", "Also charged", "Paid out via"],
    rows: [
      { slug: "patreon", bench: true, v: ["10% on pages published after 4 Aug 2025; legacy plans 5%, 8% or 11%", "2.9% + $0.30 above $3, 5% + $0.10 at or below $3 (card, US dollar payout)", "2.5% currency conversion, a payout fee by method, Apple's 30% on iOS purchases", "Patreon"], src: ["Creator fees overview", "https://support.patreon.com/hc/en-us/articles/11111747095181-Creator-fees-overview"] },
      { slug: "liberapay", v: ["None, it takes no cut of payments", "Set by the processor, about 3% on average for Stripe and 5.1% for PayPal", "No tiers", "Stripe or PayPal"], src: ["FAQ", "https://liberapay.com/about/faq"] },
      { slug: "ko-fi", v: ["0% on one-off tips; 5% on memberships and sales on the free plan, none on Gold at $12 a month", "PayPal or Stripe charge their own fees, usually around 3% + $0.30", "No buyer, payout or marketing fees", "Your own PayPal or Stripe account"], src: ["Pricing", "https://ko-fi.com/pricing"] },
      { slug: "github-sponsors", v: ["0% on personal accounts; up to 6% on organisations", "3% card fee for organisations, avoidable by paying through invoiced billing", "Account type", "Payouts run through GitHub"], src: ["Fees and taxes", "https://docs.github.com/en/enterprise-cloud@latest/sponsors/sponsoring-open-source-contributors/about-sponsorships-fees-and-taxes"] },
      { slug: "buy-me-a-coffee", v: ["5% per transaction, no monthly fee", "Stripe, 2.9% + $0.30", "0.5% on payouts, +1% for supporters outside the US, +0.5% on subscriptions", "Your Stripe account"], src: ["Calculating charges", "https://help.buymeacoffee.com/en/articles/8105744-how-to-calculate-charges-on-your-payment"] },
      { slug: "steady", v: ["10% commission on revenue", "Card 1.9% + €0.30, PayPal 2.49% + €0.35, direct debit 1% + €0.20", "VAT is handled for you; chargebacks cost €30 on cards", "Steady"], src: ["Pricing", "https://steady.page/en/pricing"], src2: ["Transaction costs", "https://help.steady.page/en/articles/6265627-what-are-the-transaction-costs-that-steady-passes-on-to-you"] },
      { slug: "open-collective", v: ["Set by your fiscal host, commonly 0% to 10%; 15% of the host's fee goes to the platform", "Set by your fiscal host", "Your fiscal host and payment method", "Your fiscal host"], src: ["Pricing", "https://docs.opencollective.com/help/about/pricing"] }
    ]
  }
};
const linkify = s => esc(s).replace(/\{([a-z0-9-]+)\}/g, (m, slug) => { const t = TOOLS.find(x => x.slug === slug); return t ? `<a href="#tool-${slug}">${esc(t.name)}</a>` : m; });

function feeTable(f) {
  const nm = r => { const b = r.bench ? BENCH.find(x => x.slug === r.slug) : TOOLS.find(x => x.slug === r.slug); return { n: b ? b.name : r.slug, h: (r.bench ? "#bench-" : "#tool-") + r.slug }; };
  return `<section class="feetab" aria-label="${esc(f.h)}"><h2>${esc(f.h)}</h2><p>${esc(f.intro)}</p><div class="fee-scroll" tabindex="0" role="region" aria-label="${esc(f.h)}, scrolls sideways on small screens"><table class="fees"><thead><tr><th scope="col">Platform</th>${f.cols.map(c => `<th scope="col">${esc(c)}</th>`).join("")}<th scope="col">Source</th></tr></thead><tbody>${f.rows.map(r => { const x = nm(r); return `<tr><th scope="row"><a href="${x.h}">${esc(x.n)}</a>${r.bench ? "<small>Benchmark</small>" : ""}</th>${r.v.map(v => `<td>${esc(v)}</td>`).join("")}<td>${[r.src, r.src2].filter(Boolean).map(u => `<a href="${esc(u[1])}" rel="noopener" target="_blank">${esc(u[0])}</a>`).join("<br>")}</td></tr>`; }).join("")}</tbody></table></div></section>`;
}

function category(id) {
  const c = catOf(id); if (!c) return notFound();
  const list = toolsIn(id), k = CATCOPY[id], bench = BENCH.filter(x => x.cat === id);
  let last = null, r = 0; const rk = new Map(list.map((t, i) => { if (total(t) !== last) { r = i + 1; last = total(t); } return [t.slug, r]; }));
  const vcls = n => n >= 25 ? 1 : n >= 18 ? 2 : n >= 10 ? 3 : 4;
  return `<div class="cat-page"><p class="crumbs"><a href="#home">Home</a> / <a href="#directory">Directory</a> / ${c.parent ? `<a href="#cat-${c.parent}">${esc(catOf(c.parent).name)}</a> / ` : ""}${esc(c.name)}</p>
  <div class="page-head" style="margin-top:14px"><h1>${esc(k ? k.h1 : c.name)}</h1><p>${esc(k ? k.lede : "Instead of " + c.instead + ".")}</p></div>
  <p class="list-note">Ranked by score out of 30, most convivial first.</p>
  <div class="tool-list">${list.map(t => row(t, rk.get(t.slug))).join("")}</div>
  ${childCats(id).length ? `<section class="compare" aria-label="Smaller categories"><h2>Smaller categories</h2><p>Narrower jobs within ${esc(c.name)}, each with its own comparison.</p><div class="guide-list">${childCats(id).map(g => `<a class="guide-card" href="#cat-${g.id}"><b>${esc(CATCOPY[g.id] ? CATCOPY[g.id].h1 : g.name)}</b><small>${toolsIn(g.id).slice(0, 5).map(x => esc(x.name)).join(", ")}</small></a>`).join("")}</div></section>` : ""}
  ${FEES[id] ? feeTable(FEES[id]) : ""}
  ${bench.length ? `<section class="compare" aria-label="For comparison"><h2>For comparison</h2><p>The big names these tools are measured against. We review them as benchmarks, so they sit outside the directory.</p><div class="cmp-grid">${bench.map(x => `<a class="bcard" href="#bench-${x.slug}">${logo(x, "sm")}<span class="cmp-t"><b>${esc(x.name)}</b><small>Benchmark review</small></span><span class="cmp-s"><b>${total(x)}<span>/30</span></b><small class="verdict-mini v${vcls(total(x))}">${band(total(x))}</small></span></a>`).join("")}</div></section>` : ""}
  ${k ? `<div class="prose about-cat"><h2>About these tools</h2>${k.intro.map(p => `<p>${linkify(p)}</p>`).join("")}<h2>How to choose</h2><p>${linkify(k.choose)}</p></div><section class="faq" aria-label="Frequently asked questions"><h2>Frequently asked questions</h2>${k.faq.map(([q, a]) => `<div class="qa"><h3>${esc(q)}</h3><p>${linkify(a)}</p></div>`).join("")}</section>` : ""}</div>`;
}

const filt = { size: "all", scope: "all", cat: "all", verdict: "all", sort: "az" };
const VERDICT_MIN = { all: 0, leaning: 18, convivial: 25 };
function directory(preset) {
  if (preset) Object.assign(filt, { size: "all", scope: "all", cat: "all", verdict: "all", sort: "az" }, preset);
  const list = TOOLS.filter(t => (filt.size === "all" || t.size === filt.size) && (filt.scope === "all" || t.scope === filt.scope) && (filt.cat === "all" || t.cat === filt.cat) && total(t) >= VERDICT_MIN[filt.verdict])
    .sort((a, b) => filt.sort === "score" ? total(b) - total(a) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
  let last = null, rank = 0;
  const ranks = new Map(list.map((t, i) => { if (total(t) !== last) { rank = i + 1; last = total(t); } return [t.slug, rank]; }));
  const grp = (key, label, opts) => `<div class="filter-group" role="group" aria-label="${label}"><span class="label">${label}</span>${opts.map(([v, l]) => `<button class="fbtn" type="button" data-f="${key}" data-v="${v}" aria-pressed="${filt[key] === v}">${l}</button>`).join("")}</div>`;
  return `<p class="crumbs"><a href="#home">Home</a> / Directory</p>
  <div class="page-head" style="margin-top:14px"><h1>The directory</h1><p>Every tool we have reviewed, listed A to Z with its score out of 30. Switch the order to see the most convivial first, where tools with the same score share a rank.</p></div>
  <div class="filters">
    ${grp("sort", "Order", [["az", "A to Z"], ["score", "Most convivial first"]])}
    ${grp("size", "Maker", [["all", "All"], ["S", "S"], ["M", "M"], ["L", "L"], ["XL", "XL"]])}
    ${grp("scope", "Scope", [["all", "All"], ["gadget", "Gadget"], ["tool", "Tool"], ["system", "System"]])}
    ${grp("verdict", "Verdict", [["all", "Any"], ["leaning", "Leaning convivial or better"], ["convivial", "Convivial"]])}
  </div>
  <div class="tool-list">${list.length ? list.map(t => row(t, filt.sort === "score" ? ranks.get(t.slug) : 0)).join("") : (filt.size === "XL" ? '<p class="empty">The giants are not listed in the directory. See how a few of them score on the <a href="#benchmarks">benchmarks page</a>.</p>' : '<p class="empty">Nothing here yet. If you know a tool that fits, <a href="#submit">suggest it</a>.</p>')}</div>
  <div class="prose"><p>A total hides detail, so open a review to see how a tool did on each of the six questions, and pick within a category when you are choosing, because a password manager and a painting program do different jobs. The giants we reviewed as <a href="#benchmarks">benchmarks</a> are not ranked here. Smaller jobs live on the <a href="#guides">More categories</a> page.</p></div>`;
}

function badgeBox(t) {
  const n = total(t), u = "https://toolsforconviviality.org";
  const snip = mode => `<a href="${u}/tools/${t.slug}/"><img src="${u}/badges/${t.slug}-${mode}.svg" alt="Tools for Conviviality review: ${n}/30, ${band(n)}" width="255" height="72"></a>`;
  return `<details class="badge-ask"><summary>Do you make ${esc(t.name)}? Get the badge for your site</summary>
    <p>This badge reports a dated review. It is not a certification and it costs nothing. Link it to this page and leave the numbers alone: the image always shows the current score.</p>
    <label class="visually-hidden" for="bs-${t.slug}">Badge code for light backgrounds</label><textarea id="bs-${t.slug}" readonly onfocus="this.select()">${esc(snip("light"))}</textarea>
    <p>For dark backgrounds, use <code>${t.slug}-dark.svg</code> in place of <code>${t.slug}-light.svg</code>.</p></details>`;
}

function scoreBadge(t) {
  const n = total(t), alt = `Tools for Conviviality review: ${n} out of 30, ${band(n)}`;
  return `<div class="score-badge" data-n="${n}"><div class="bimg bl" data-src="/badges/${t.slug}-light.svg"><img src="/badges/${t.slug}-light.svg" alt="${alt}" width="255" height="72"></div><div class="bimg bd" data-src="/badges/${t.slug}-dark.svg"><img src="/badges/${t.slug}-dark.svg" alt="${alt}" width="255" height="72"></div></div>`;
}

function tool(slug, isBench) {
  const t = (isBench ? BENCH : TOOLS).find(x => x.slug === slug); if (!t) return notFound();
  const n = total(t), c = catOf(t.cat);
  return `<p class="crumbs"><a href="#home">Home</a> / ${isBench ? '<a href="#benchmarks">Benchmarks</a>' : `<a href="#cat-${c.id}">${esc(c.name)}</a>`} / ${esc(t.name)}</p>
  <div class="review">
    <article class="review-body">
      <div class="review-head">${logo(t, "lg")}<div class="page-head"><h1>${esc(t.name)}</h1><p>${esc(t.one)}</p></div></div>
      ${isBench ? `<p class="bench-note"><b>Benchmark review.</b> Giants are reviewed rarely, to show what the tools in the directory are measured against. This one is not listed in the directory, and it is an example, not a recommendation. Scores are our opinion on the six questions, based on public sources and dated ${revMonth(t)}.</p>` : `<p class="instead">Instead of <b>${esc(t.replaces)}</b></p>`}
      ${chips(t)}
      ${isBench ? "" : discNote(t)}
      ${shot(t)}
      ${t.body.map(p => `<p>${esc(p)}</p>`).join("")}
      ${t.hands ? `<section class="hands"><h2>What it was like to use</h2>${t.hands.text.map(x => `<p>${esc(x)}</p>`).join("")}<p class="hands-by">Jeff Humble, ${esc(t.hands.when)}</p></section>` : ""}
      ${t.points && t.points.length ? `<ul class="points" aria-label="What makes ${esc(t.name)} unusual"><h2>What stands out</h2>${t.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <div class="visit"><a class="btn" href="${t.url}" target="_blank" rel="noopener">Visit ${esc(t.name)} <span aria-hidden="true">↗</span></a></div>
      ${isBench ? "" : badgeBox(t)}
      ${compareLinks(t)}${(() => { const rel = toolsIn(t.cat).filter(x => x.slug !== t.slug).slice(0, 6); const gi = isBench ? [] : BENCH.filter(x => x.cat === t.cat); return (gi.length ? `<p class="bench-note">For comparison, we also reviewed ${gi.map(x => `<a href="#bench-${x.slug}">${esc(x.name)}</a> (${total(x)}/30)`).join(" and ")} as a benchmark.</p>` : "") + (rel.length ? `<section class="related"><h2>${isBench ? "Compare with tools in " + esc(c.name) : "Other tools for “" + esc(c.verb.toLowerCase()) + "”"}</h2><ul>${rel.map(x => `<li><a href="#tool-${x.slug}">${logo(x, "sm")}<span class="rt"><b>${esc(x.name)}</b><span>${esc(x.one)}</span></span></a></li>`).join("")}</ul></section>` : ""); })()}
    </article>
    <aside class="info" aria-label="Tool information">
      <div class="info-bar"><span>${esc(t.name)} Info</span><i aria-hidden="true"></i></div>
      <dl>
        <dt>Kind</dt><dd>${SCOPES[t.scope].name}</dd>
        <dt>Size</dt><dd>${t.size} · ${SIZES[t.size].name} maker</dd>
        <dt>Where</dt><dd>${esc(c.name)}</dd>
        <dt>Runs on</dt><dd>${esc(t.platforms)}</dd>
        <dt>Price</dt><dd>${esc(t.price)}</dd>
        <dt>Source</dt><dd>${esc(t.source)}</dd>
        <dt>Reviewed</dt><dd>${revMonth(t)}</dd>
      </dl>
      <div class="meters">${CRITERIA.map((k, i) => `<div class="meter-row"><span>${k.name}</span><span class="meter" aria-hidden="true">${[0,1,2,3,4].map(j => `<i class="${j < t.s[i] ? "on" : ""}"></i>`).join("")}</span><b aria-label="${t.s[i]} out of 5">${t.s[i]}</b></div>`).join("")}</div>
      ${scoreBadge(t)}
      ${isBench ? "" : '<p class="info-note">Scores are our opinion, based on public sources. If something looks wrong, <a href="#submit">tell us</a>.</p>'}
    </aside>
  </div>`;
}

/* ---------- Compare pages: a giant next to the best small tool that can replace it ---------- */
const PAIRS = [
  { g: "google-tv", t: "libreelec", cost: "LibreELEC runs Kodi and little else, so you set up a box yourself and add your own sources, where a smart TV needs no setup at all.", move: "Put LibreELEC on a spare Raspberry Pi or small PC, plug it into the TV, and spend an evening with your own library instead of a home screen." },
  { g: "lingokids", t: "antura", cost: "Antura is an app to install, and its version 3.0 is still being built, so some of what you get is under construction.", move: "Install Antura, let your child play a few rounds in one of its languages, and compare it with an evening on Lingokids." },
  { g: "remove-bg", t: "rembg", cost: "rembg is a command rather than a web page, so you work in a terminal, and its default model needs a paid agreement for commercial use.", move: "Install rembg, run it on one photo from your own folder, and compare the cutout with what remove.bg gave you." },
  { g: "squarespace", t: "wordpress", cost: "WordPress asks you to find a host and keep the software and plugins up to date, and Squarespace's export brings across only some page types.", move: "Export your Squarespace site as the WordPress-format file, import it into a WordPress install, and see which pages arrive." },
  { g: "wix", t: "silex", cost: "Silex is free and includes hosting on its official instance, and a Wix site cannot be exported, so each page gets rebuilt by hand.", move: "Rebuild your home page in Silex at v3.silex.me, publish it, and compare it with the Wix original." },
  { g: "microsoft-excel", t: "grist", cost: "Grist links tables the way a database does and stores each document in SQLite. The free plan caps a document at 5,000 records.", move: "Import one workbook that has grown too big for comfort, link its tabs as tables, and keep Excel for the sheets other people send you." },
  { g: "microsoft-powerpoint", t: "marp", cost: "Marp has no drag-and-drop canvas, because you write slides as Markdown and export. It exports to PowerPoint, HTML and PDF, and it needs Chrome or Chromium to convert.", move: "Write one short deck in Marp, export it as a PowerPoint file, and see whether you miss the mouse." },
  { g: "notion", t: "obsidian", cost: "Obsidian keeps notes as Markdown files on your own device. Sync is a paid add-on at $4 a month billed yearly.", move: "Export a few pages from Notion as Markdown, open the folder in Obsidian, and see how much of your structure carries over before you move a whole workspace." },
  { g: "manus", t: "openclaw", cost: "OpenClaw runs on a computer you look after and needs a model provider that you set up, so there is more to install than with a hosted agent.", move: "Run OpenClaw in a container with narrow access, give it one small recurring job, and keep Manus for the tasks you want handled without setup." },
  { g: "microsoft-word", t: "zettlr", cost: "Zettlr writes Markdown, so it has no page view like Word's, and layout comes from export templates. PDF and HTML export are documented. It is free and supported by donations, and your writing stays in plain text files.", move: "Write one new document in Zettlr, and keep Word for files that other people need to edit." },
  { g: "whatsapp", t: "deltachat", cost: "Delta Chat sends messages over ordinary email, so it reaches anyone with an address, but your friends need to install it for the full chat experience, and the circle you can reach is small next to three billion.", move: "Install it, add a friend by scanning their QR code, and keep WhatsApp running until your closest group follows." },
  { g: "adobe-creative-cloud", t: "krita", cost: "Krita is a painting and illustration program. It does not replace Photoshop's photo retouching, Illustrator's vector work or Premiere's video editing, so a studio that lives in the whole suite will need a few tools instead of one.", move: "Open a PSD file in Krita to see how much carries over, then add Inkscape for vector work and GIMP for photos." },
  { g: "chatgpt", t: "ollama", cost: "The models run on your own computer, so answers depend on your hardware and on the open models you pick. They are good, and usually behind the biggest hosted models on hard tasks. In return nothing you type leaves the machine.", move: "Install Ollama, pull a small model first, and step up to a larger one if your memory allows." },
  { g: "google-drive", t: "syncthing", cost: "Syncthing keeps copies of your folders on your own devices. It has no web page for sharing a link and no live co-editing, and at least one device has to be on for a file to travel.", move: "Download your Drive with Google Takeout, point Syncthing at the folder, and add your other devices." },
  { g: "google-maps", t: "comaps", cost: "CoMaps uses OpenStreetMap data and works offline, but it has no live traffic and thinner business details such as opening hours and reviews.", move: "Download the maps for the places you travel before you leave, and keep Google Maps for the odd restaurant lookup." },
  { g: "google-search", t: "searxng", cost: "SearXNG asks other search engines for results and strips the tracking, so you get familiar answers without being followed. It relies on those engines, and a public instance can be slow or blocked now and then. Running your own removes that risk.", move: "Pick a public instance, or run your own, and set it as your browser's default search engine." },
  { g: "google-photos", t: "ente", cost: "Ente encrypts your photos so only you can read them, and the code is open. Search and face grouping happen on your device, so they are plainer than Google's, and storage costs money past a point unless you host it yourself.", move: "Export with Google Takeout and import the archive into Ente, then turn off Google's backup." },
  { g: "kindle", t: "calibre", cost: "Calibre manages books you already own in open formats. It cannot buy from the Kindle store, and books with Amazon's copy protection may not open there, so check what you own before you commit.", move: "Fill your library from DRM-free sources such as Standard Ebooks and Project Gutenberg, and read on any e-reader that takes EPUB." },
  { g: "google-password-manager", t: "keepassxc", cost: "KeePassXC keeps your passwords in one encrypted file on your computer. Getting that file to your phone is up to you, and phone autofill needs a separate compatible app.", move: "Export your passwords from Chrome, import the file into KeePassXC, delete the export, and sync the database with Syncthing or a cloud folder." },
  { g: "gmail", t: "thunderbird", cost: "Thunderbird is a mail program, not a mail service, so you still need an inbox somewhere, and leaving Gmail for good means choosing a provider too. It works with Gmail today, which makes it a gentle first step.", move: "Add your Gmail account to Thunderbird first, then move to a provider you prefer when you are ready and forward the old address." },
  { g: "instagram", t: "pixelfed", cost: "Pixelfed shows photos in the order they were posted, with no ranking, and your followers can be on other servers. The audience is far smaller than Instagram's, and there are no shopping or ad tools.", move: "Pick a server, post a few photos, and tell your followers where to find you. Keep Instagram for a while as a signpost." },
  { g: "tiktok", t: "loops", cost: "Loops is a young short-video app built on the same open network as Mastodon. It has the swipe-through feel, but the catalogue and the audience are tiny next to TikTok's, and it is early.", move: "Make an account on Loops, cross-post your best clips, and see who follows." },
  { g: "youtube", t: "peertube", cost: "PeerTube is a network of servers run by different people, so finding videos and earning from them is harder than on YouTube, and playback depends on the server a video lives on.", move: "Start by following a few channels you already like, many of which also post to PeerTube, and upload new work to an instance that suits you." },
  { g: "google-news", t: "netnewswire", cost: "A feed reader shows what you subscribe to and nothing else, so there is no personalised front page and you build the list of sources yourself. NetNewsWire runs on Apple devices only.", move: "Export your favourite sites' feeds, or paste their addresses into the app. FreshRSS is the pick if you want a reader that runs in any browser." },
  { g: "chrome", t: "firefox", cost: "Firefox is built by a nonprofit and has no Google account hooks, so a few web apps still run best in Chrome. It also earns much of its income from a search deal with Google.", move: "Import your bookmarks and passwords during setup, and keep Chrome installed for the one or two sites that need it." },
  { g: "google-play", t: "f-droid", cost: "F-Droid lists only open-source apps, so most banking, ride-hailing and streaming apps are not there. Updates come from the F-Droid app instead of Play.", move: "Install F-Droid alongside Play and move apps over one by one as you find open replacements." },
  { g: "spotify", t: "navidrome", cost: "Navidrome streams music you already own from your own server. There is no catalogue to browse and you have to run the server, so it suits people with a library, not people who rent one.", move: "Point Navidrome at your music folder and use any Subsonic-compatible app on your phone." },
  { g: "amazon-alexa", t: "home-assistant", cost: "Home Assistant runs in your house, so lights and sensors keep working without a cloud, but setup takes an afternoon and voice control is less polished than Alexa's.", move: "Start with the devices you already own that speak local protocols, and add voice later once the basics work." },
  { g: "adobe-firefly", t: "ai-horde", cost: "AI Horde runs on volunteers' graphics cards, so you wait in a queue and get the models they choose to host, with none of Firefly's polish or its link into Photoshop and Illustrator. Adobe says its own Firefly models use licensed training data, while the open models mostly do not make that claim.", move: "Open the Generate page with no account to try it, make a free account for better priority, and move to Fooocus or ComfyUI on your own graphics card when you want speed." },
  { g: "midjourney", t: "ai-horde", cost: "AI Horde is slower and plainer. You wait in a volunteer queue, choose from the models people host, and will not match Midjourney's most polished styles. In return it is free, needs no account, and there is no subscription to cancel.", move: "Try the Generate page with no sign-up, then move to Fooocus or ComfyUI on your own graphics card if you want speed and privacy." },
  { g: "microsoft-365", t: "libreoffice", cost: "LibreOffice opens and saves Word, Excel and PowerPoint files, though complicated layouts can shift. It has no built-in shared editing like 365, so teams that write together in real time need something else, such as ONLYOFFICE.", move: "Open your most complicated documents first to see how they hold up, then switch the rest." },
  { g: "miro", t: "excalidraw", cost: "Excalidraw is built for quick sketches. Your drawing is saved in the browser or as a file, and sharing with a team means sharing a live link.", move: "Export what you need from Miro as images, PDF or CSV first, then open Excalidraw and redraw the boards you still use." },
  { g: "pinterest", t: "arena", cost: "Are.na is built for gathering and arranging, with no ads, likes or feed tuned to keep you there, so you will not get the stream of new ideas Pinterest serves. It is closed source and free with a paid membership.", move: "Start a channel in Are.na for one board you care about and save the images and links you want to keep as you go." },
  { g: "claude", t: "jan", cost: "Jan's local models are smaller than the largest hosted ones, so expect some difference in quality, and the better models need a good computer. Its page says little about who runs the project.", move: "Install Jan on Windows, Mac or Linux, download a model such as Llama, Gemma or Qwen, and keep Claude for the jobs that need the larger model. Jan can also connect to Anthropic's models with your own key if you choose." },
  { g: "otter", t: "vibe", cost: "Vibe works on audio and video files you give it. The page mentions summaries through the Claude API, transcribing from YouTube and automatic updates, so read the offline claim as covering the transcription itself, and one developer runs the project.", move: "Record the meeting with your usual tool, drop the file into Vibe, pick a Whisper model and export to SRT, VTT, TXT, DOCX or PDF." },
  { g: "google-translate", t: "firefox-translations", cost: "You need Firefox, it translates text only, a page in several languages may not translate fully, and language availability changes over time, so check your direction on Mozilla's list.", move: "Open a page in Firefox, use its translate prompt, and let it download the language pack for that pair the first time. The packs are a few megabytes each and work offline afterwards." },
  { g: "google-calendar", t: "radicale", cost: "Radicale is a server, so it has no phone app of its own and you pair it with a client such as DAVx5 on Android.", move: "Export your calendar from Google as an ICS file, import it into Radicale (it keeps everything as plain files in a folder), and point DAVx5 or another CalDAV client at it." },
  { g: "zoom", t: "jitsi-meet", cost: "Jitsi Meet is made by the Jitsi team at 8x8 and a community, and 8x8 owns the trademark and sells a hosted version, so a company that earns from it keeps it going. The README points to a whitepaper on end-to-end encryption.", move: "Start a meeting by sharing a link, with no account needed, in a browser or the apps on the App Store, Google Play and F-Droid, and try it with one group before you move your regular calls." },
  { g: "github-copilot", t: "cline", cost: "Cline is built around asking first, an agent that edits files and runs commands with your approval. You choose the model, so you manage keys and costs yourself, and a company, Cline Bot Inc, makes it.", move: "Install the VS Code or JetBrains extension, add a model provider's key or point it at Ollama or LM Studio for local models, and check the Privacy settings in your GitHub account while you compare." },
  { g: "openai-codex", t: "opencode", cost: "OpenCode works with any model provider you add keys for, so you choose and pay for the model yourself, and its docs mention a billed model service called Zen. The desktop app is still marked beta.", move: "Install it from npm or Homebrew, add your provider's keys and run it in a terminal inside your project. The docs recommend WSL on Windows." },
  { g: "claude-code", t: "aider", cost: "Aider installs with pip and runs in a terminal, so it will feel steep to people who have never opened one, and you pick and pay for the model yourself.", move: "Install Aider, run it in your project folder with the model of your choice, local ones included, and try it on one small task next to Claude Code before you switch." },
  { g: "elevenlabs", t: "kokoro", cost: "Kokoro takes a pip install and a little Python. A very small group holds the project together, so Longevity is a 3.", move: "Install the kokoro package and espeak-ng, pick one of the 54 voices in version 1.0, and generate speech on your own machine with nothing sent to a company." },
  { g: "google-analytics", t: "goatcounter", cost: "GoatCounter keeps to simple counts. The repository belongs to a personal account and its README asks readers for financial support, so the project leans on its maker and its donors.", move: "Add its script, about 3.5 KB, next to your Google tag for a few weeks, compare the numbers, and then remove the Google tag." },
  { g: "mailchimp", t: "listmonk", cost: "listmonk runs on a server you look after, with a PostgreSQL database and a sending service you choose.", move: "Export your Mailchimp contacts, import them into listmonk, check its import docs for the fields it keeps, and send a first campaign to a small segment before you close the Mailchimp account." },
  { g: "patreon", t: "liberapay", cost: "Liberapay takes recurring gifts only. It rules out one-time donations and payments tied to a promise of something in return, so there are no tiers with perks, and the minimum card charge is €15.", move: "Create a Liberapay profile, link it from your Patreon page and your own site, and ask supporters who want to move to set up a gift there." }
];
const pairSlug = p => `${p.t}-vs-${p.g}`;
const pairOf = slug => PAIRS.find(p => pairSlug(p) === slug);
const pairTools = p => [TOOLS.find(x => x.slug === p.t), BENCH.find(x => x.slug === p.g)];
const chipClass = n => n >= 25 ? 1 : n >= 18 ? 2 : n >= 10 ? 3 : 4;
const joinNames = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

function compareSummary(p) {
  const [b, a] = pairTools(p).reverse(), na = total(a), nb = total(b);
  const aw = CRITERIA.filter((k, i) => a.s[i] > b.s[i]).map(k => k.name.toLowerCase());
  const bw = CRITERIA.filter((k, i) => b.s[i] > a.s[i]).map(k => k.name.toLowerCase());
  let s = `${a.name} scores ${na} out of 30 and ${b.name} scores ${nb}.`;
  if (aw.length) s += ` ${a.name} is ahead on ${joinNames(aw)}.`;
  if (bw.length) s += ` ${b.name} is ahead on ${joinNames(bw)}.`;
  if (!aw.length && !bw.length) s += " They score the same on every question.";
  return s;
}
function compare(slug) {
  const p = pairOf(slug); if (!p) return notFound();
  const [tool, big] = pairTools(p), a = big, b = tool;
  const side = t => `<div class="cmp-side">${logo(t, "lg")}<h2><a href="#${t.bench ? "bench" : "tool"}-${t.slug}">${esc(t.name)}</a></h2><span class="score-chip s${chipClass(total(t))}"><b>${total(t)}/30</b> · ${band(total(t))}</span><p class="one">${esc(t.one)}</p></div>`;
  const row = (label, x, y, win) => `<div class="cmp-row"><div class="cmp-label">${label}</div><div class="cmp-cell${win === 1 ? " win" : ""}">${x}</div><div class="cmp-cell${win === 2 ? " win" : ""}">${y}</div></div>`;
  const meter = (t, i) => `<span class="meter" aria-hidden="true">${[0, 1, 2, 3, 4].map(j => `<i class="${j < t.s[i] ? "on" : ""}"></i>`).join("")}</span><b aria-label="${t.s[i]} out of 5">${t.s[i]}</b>`;
  const crit = CRITERIA.map((k, i) => row(esc(k.name), `<div class="meter-row">${meter(a, i)}</div>`, `<div class="meter-row">${meter(b, i)}</div>`, a.s[i] > b.s[i] ? 1 : b.s[i] > a.s[i] ? 2 : 0)).join("");
  const facts = [["Price", "price"], ["Source", "source"], ["Runs on", "platforms"]].map(([l, f]) => row(l, esc(a[f]), esc(b[f]), 0)).join("")
    + row("Maker", `${a.size} · ${SIZES[a.size].name}`, `${b.size} · ${SIZES[b.size].name}`, 0);
  const others = PAIRS.filter(x => x.g === p.g && x !== p);
  return `<p class="crumbs"><a href="#home">Home</a> / <a href="#compare">Compare</a> / ${esc(a.name)} vs ${esc(b.name)}</p>
  <div class="page-head" style="margin-top:14px"><h1>${esc(a.name)} vs ${esc(b.name)}</h1><p>${esc(compareSummary(p))}</p></div>
  <div class="cmp">
    <div class="cmp-row cmp-head"><div class="cmp-label"></div>${side(a)}${side(b)}</div>
    ${crit}${facts}
  </div>
  <div class="prose">
    <h2>What you give up by switching</h2>
    <p>${esc(p.cost)}</p>
    <h2>How to move</h2>
    <p>${esc(p.move)}</p>
    <p>Scores are our opinion on six questions from Ivan Illich, based on public sources. Read the full reviews of <a href="#bench-${a.slug}">${esc(a.name)}</a> and <a href="#tool-${b.slug}">${esc(b.name)}</a>, or see <a href="#method">how we score</a>.</p>
    ${others.length ? `<p>Also instead of ${esc(b.name)}: ${others.map(o => { const [x] = pairTools(o); return `<a href="#cmp-${pairSlug(o)}">${esc(x.name)}</a>`; }).join(", ")}.</p>` : ""}
  </div>
  <div class="visit"><a class="btn primary" href="${b.url}" target="_blank" rel="noopener">Visit ${esc(b.name)} <span aria-hidden="true">↗</span></a> <a class="btn" href="#cat-${b.cat}">More tools for “${esc(catOf(b.cat).verb.toLowerCase())}” <span aria-hidden="true">↗</span></a></div>`;
}
function compareIndex() {
  return `<p class="crumbs"><a href="#home">Home</a> / Compare</p>
  <div class="page-head" style="margin-top:14px"><h1>Compare: the giants and what can replace them</h1><p>Each page sets a big, familiar product next to the best small tool that does the same job, scored on the same six questions.</p></div>
  <div class="tool-list">${PAIRS.map(p => { const [tool, big] = pairTools(p), na = total(big), nb = total(tool);
    return `<a class="tool-row" href="#cmp-${pairSlug(p)}"><div class="lead">${logo(big, "sm")}<div><h3>${esc(big.name)} vs ${esc(tool.name)}</h3><p class="one">${esc(big.one)}</p></div></div><div class="score-mini"><b>${na}<span>/30</span></b><span class="verdict-mini v${chipClass(na)}">vs ${nb}</span></div></a>`; }).join("")}</div>
  <div class="prose"><p>These are judgment calls, not a verdict that one tool fits everyone. Where several tools could replace a giant, we picked the one that fits the same job most closely, and the full <a href="#directory">directory</a> has the rest.</p></div>`;
}
function compareLinks(t) {
  const list = PAIRS.filter(p => t.bench ? p.g === t.slug : p.t === t.slug);
  if (!list.length) return "";
  return `<p class="bench-note"><b>Side by side.</b> ${list.map(p => { const [tool, big] = pairTools(p); return `<a href="#cmp-${pairSlug(p)}">${esc(big.name)} vs ${esc(tool.name)}</a>`; }).join(" · ")}</p>`;
}

const REFS = [
  { id: "ref-andrewism", href: "https://www.youtube.com/watch?v=bP2rObVK1zg&t=664s", kind: "Video", src: "Andrewism on YouTube", title: "We Need Better Tools", desc: "A video essay on Illich's idea that tools can grow past the point where they help. The chapter on Tools for Conviviality starts at 11:04." },
  { id: "ref-krycho", href: "https://v5.chriskrycho.com/essays/computing-convivially/", kind: "Essay", src: "Chris Krycho, 2026", title: "Computing, Convivially", desc: "Computers can be a bicycle for the mind when they support real thinking, and harmful when they replace it. How do we shape them into convivial tools?" },
  { id: "ref-kell", href: "https://www.cl.cam.ac.uk/users/srk31/research/papers/kell20convivial.pdf", kind: "Paper", src: "Stephen Kell, 2020", title: "Convivial Design Heuristics for Software Systems", desc: "Design rules for programming systems drawn from Illich, such as keeping systems small and favouring referencing over defining." },
  { id: "ref-wikipedia", href: "https://en.wikipedia.org/wiki/Tools_for_Conviviality", kind: "Reference", src: "Wikipedia", title: "Tools for Conviviality", desc: "A summary of the 1973 book, how it was received and how its ideas spread into degrowth and appropriate technology." }
];
function refCard(r) {
  const im = IMG[r.id], w = im && im.social;
  const thumb = w ? `<img src="${esc(A(w[600]))}" srcset="${esc(A(w[600]))} 600w, ${esc(A(w[1200]))} 1200w" sizes="(min-width: 900px) 280px, 100vw" alt="" loading="lazy" width="600" height="315">` : `<span class="ref-fallback"><i aria-hidden="true">${r.kind === "Video" ? "▶" : "↗"}</i></span>`;
  return `<a class="ref-card" href="${r.href}" target="_blank" rel="noopener"><span class="ref-thumb">${thumb}<b>${esc(r.kind)}</b></span><span class="ref-body"><small>${esc(r.src)}</small><strong>${esc(r.title)}</strong><span>${esc(r.desc)}</span></span></a>`;
}

function what() {
  return `<p class="crumbs"><a href="#home">Home</a> / What is conviviality?</p>
  <div class="page-head" style="margin-top:14px"><h1>What is conviviality?</h1><p>A word from an old book, and a useful test for the software you use every day.</p></div>
  <p class="what-core">A convivial tool leaves you more able to do things for yourself. Ivan Illich used the word in 1973 for tools that anyone can pick up, use for their own purposes, and walk away from.</p>
  <section class="skim">
    <h2>A convivial tool is one that</h2>
    <ul class="big-list">
      <li>anyone can learn by using it</li>
      <li>you can bend to your own purposes</li>
      <li>lets you leave with your own stuff</li>
      <li>needs you less than you need it</li>
    </ul>
  </section>
  <section class="skim">
    <h2>The opposite is a tool that</h2>
    <ul class="big-list bad">
      <li>only works inside a system you can’t see or leave</li>
      <li>decides what you may do with it</li>
      <li>gets harder to live without the longer you use it</li>
    </ul>
    <p class="skim-note">A hammer and a bicycle are convivial, because anyone can use them, repair them and find uses their makers never imagined.</p>
  </section>
  <section class="skim">
    <h2>Illich saw six ways tools go wrong</h2>
    <ul class="big-list six bad">${CRITERIA.map(k => `<li><b>${esc(k.from)}</b><span>becomes our ${esc(k.name)} question</span></li>`).join("")}</ul>
    <p class="skim-note">Those six became the six questions on <a href="#method">How we score</a>.</p>
  </section>
  <section class="skim">
    <h2>Why it fits software</h2>
    <ul class="big-list">
      <li>Accounts are hard to leave and files sit in formats only one company reads.</li>
      <li>Feeds are built around what keeps us scrolling.</li>
      <li>A small tool that does one job and lets you walk away with your files is convivial in exactly Illich’s sense, and so is a large open-source project with the same habits.</li>
      <li>Cheap AI-assisted building means more people can now make a small tool for themselves and their friends, which is how tools were supposed to feel all along.</li>
    </ul>
  </section>
  <section class="skim">
    <h2>What conviviality is not</h2>
    <ul class="big-list">
      <li>Free, open source or small, though those often help.</li>
      <li>Against technology. Illich argued for tools that serve people, and he was fine with sophisticated ones.</li>
      <li>Decided by who made the tool. A big company can build a fairly convivial one, and a charming indie app can still lock you in, so each review scores the actual tool.</li>
    </ul>
  </section>
  <div class="prose">
    <h2>Read the book</h2>
    <p>This is our own short reading, and Illich's book says it better. You can <a href="https://www.worldcat.org/oclc/828971" target="_blank" rel="noopener">find it in a library near you</a>, <a href="https://bookshop.org/p/books/tools-for-conviviality-ivan-illich/eb3b8f563b3662fe" target="_blank" rel="noopener">buy it from an independent bookshop through Bookshop.org</a>, or order it from a local bookshop. When you're done, <a href="#directory">browse the directory</a> and start with the tools rated Convivial.</p>
  </div>
  ${pdfCard()}
  <section class="refs">
    <h2>Keep going</h2>
    <p class="skim-note">Videos, essays and papers that take the idea further.</p>
    <div class="ref-grid">${REFS.map(refCard).join("")}</div>
  </section>`;
}

const AGENT_PROMPT = [
"You are helping a human make this software project more convivial, in the sense Ivan Illich gave the word in Tools for Conviviality (1973): people can use it freely, bend it to their own purposes, and leave it with their stuff. The directory at https://toolsforconviviality.org scores tools from 0 to 5 on six questions. Your job is to audit this project against those questions, propose improvements, and make only the ones the human approves.",
"",
"THE MOST IMPORTANT RULE: ASK BEFORE YOU CHANGE ANYTHING",
"Until the human has approved a specific change, you are read-only. Do not edit, create, delete, rename or move any file. Do not install packages, run migrations or touch data. Do not commit, push, merge, tag, release, deploy, publish, open a pull request or send email. This applies to small changes too, because removing analytics or a nag screen changes how the product behaves, and that is the human's call. If you are not sure whether something needs approval, it does, so ask. A vague 'go ahead' covers only the list you showed, and it never covers pushing, deploying, publishing or sending, which each need their own explicit yes.",
"",
"OTHER RULES",
"- Work in this repository. Only claim what you can verify in the code, and cite the file for each claim.",
"- Do not add features nobody needs. Prefer deleting things to adding things, but never delete without approval.",
"- Never change anything about licensing, pricing, data migration or the privacy policy, even with a general approval. Those need a separate, specific yes.",
"- Be conservative with scores. A 5 means exemplary. If you cannot find evidence, score it lower and say so.",
"",
"STEP 1. UNDERSTAND (read-only)",
"Read the README, package files, routes, data model, network calls and dependencies. Write five lines: what the tool does, who it is for, where people's data lives, what it costs, and who runs it. Ask the human if any of these is unclear.",
"",
"STEP 2. AUDIT (read-only): score each question 0 to 5 with evidence",
"1. Footprint. Does it run light, work offline and keep going on an old device? Check bundle size, number of dependencies, background processes, whether a network is needed to function, telemetry, and any AI calls that could be optional or local.",
"2. Lock-in. Can a person leave with their stuff in an open format? Check export and import in standard formats (JSON, CSV, Markdown), whether an account is really required, whether data sits in plain files or a documented schema, and whether an API is documented.",
"3. Self-direction. Can a normal person learn it by using it and point it at their own purposes? Check first-run clarity, sensible defaults, undo, settings, accessibility, and dark patterns such as streaks, nag modals, fake urgency and engagement bait.",
"4. Power. Who holds the controls? Check for an OSI-approved licence and a source link, how decisions get made, a way to reach the maker, pricing that does not shut people out, no selling or sharing of user data, telemetry that is off or opt-in, and a self-hosting path.",
"5. Longevity. Does it keep working if the maker disappears or the person stops paying? Check offline use, standard formats, pinned and minimal dependencies, a documented self-hosting path if a server is needed, a licence that allows forks, support for older devices and browsers, and whether data is held hostage after cancelling.",
"6. Delivery. Does it do the job without ads, engagement bait or promises it cannot keep? Check that the core task works end to end, that the README and site copy are honest, that limitations are listed, and that errors are helpful.",
"",
"STEP 3. PROPOSE, THEN STOP AND WAIT",
"Show the human the scores and a numbered list of proposed changes. For each one give: what you would change and in which files, which of the six questions it moves and roughly by how much, how risky or reversible it is, and how much effort it takes. Group them as 'small and safe', 'changes behaviour' and 'needs your decision' (licence, pricing, removing features, migrating data, privacy policy). Common candidates: add export and import in an open format; remove analytics or make them opt-in; remove dark patterns and upsell nags; add a LICENSE and a source link if the human owns the rights and agrees; explain in plain English what happens to people's data; store data locally where no server is needed; drop dependencies you do not need; add a Limitations section to the README.",
"Then ask: 'Which of these should I do? You can approve all, pick some by number, or none.' Do not continue until the human answers. If they approve nothing, skip to Step 5 with the audit alone.",
"",
"STEP 4. IMPLEMENT ONLY WHAT WAS APPROVED",
"Create a new git branch for the work and never commit to the main or production branch. Make each approved change a small separate commit with a message that says which of the six questions it moves. If you find something else worth changing while you work, add it to a list for later and do not do it. Never push, deploy, publish or open a pull request. When you finish, show the human the list of commits and tell them how to review, merge or discard the branch. Pushing and deploying is the human's job, unless they explicitly ask you to do it.",
"",
"STEP 5. RE-SCORE",
"Score the six questions again with evidence. Give the total out of 30. Where nothing changed, say so. Note anything you could not verify.",
"",
"STEP 6. PREPARE A SUBMISSION (optional, and only if the human wants one)",
"Ask: 'Would you like me to prepare a submission to the directory?' If they say no, stop here. If yes, prepare a suggestion with these fields: name, url, what (one or two sentences), size (S, M or L: who makes it), scope (gadget, tool or system), cat (category: agents, notes, files, maps, search, news, browsers, apps, video, music, home, office, passwords, photos, effects, design, talk, social, email, books or collect), price, source (link to public code, if any), img (a logo or screenshot link we may use, if any), data (what happens to people's data), rel (your connection: I made it, I help make it, or I just use it), self (your honest scores and evidence from Step 5) and update (yes, with a list of what changed, if the tool is already listed).",
"Build a prefilled link by URL-encoding those values into https://toolsforconviviality.org/suggest/?name=...&url=...&what=...&size=...&scope=...&cat=...&price=...&source=...&img=...&data=...&rel=...&self=...&update=...",
"Give the link to the human. They open it, check the text, and send it to hello@toolsforconviviality.org themselves. Never send email, post a form or contact the directory on the human's behalf. There is no guarantee of any score: the directory scores every tool independently, and your self-assessment is only a starting point.",
"",
"STEP 7. REPORT",
"Tell the human what you proposed, what they approved, what you changed and on which branch, the scores before and after with evidence, which decisions are still waiting on them, and the prefilled link if they asked for one."
].join("\n");

function forAgents() {
  const dec = [
    "Work offline, keep dependencies few, drop telemetry, make AI features optional.",
    "Add export and import in open formats, avoid required accounts, document the data.",
    "Clear first run, sensible defaults, undo, and no streaks, nags or fake urgency.",
    "Publish the source under an open licence, keep pricing fair, collect no data you don't need.",
    "Use standard formats and a self-hosting path, so it survives its maker.",
    "Do the one job well, say what it can't do, and show no ads."
  ];
  return `<p class="crumbs"><a href="#home">Home</a> / For AI agents</p>
  <div class="page-head" style="margin-top:14px"><h1>For AI agents: build a more convivial tool</h1><p>A prompt you can paste into a coding agent to audit a project against our six questions, improve it, and submit it to the directory.</p></div>
  <div class="prose">
    <p class="note">Prefer to do it yourself? Read the <a href="#improve">field guide for human makers</a>, a free PDF with the same audit.</p>
    <p>If you are building software with an AI coding agent, this page is for you, and for the agent. The prompt below makes the agent read your project, score it on the six questions we use for every tool, propose improvements and wait for your approval before it changes anything, then offer to prepare a submission to this directory. It works for a new tool or for one that is already listed and has since improved.</p>
    <p>It does not promise a good score. Every submission is reviewed and scored independently, and the agent's self-assessment is only a starting point. What it does is point your agent at the things that make a tool easy to use, easy to leave and hard to turn against its users, and those are the same things that raise the score.</p>
    <h2>How to use it</h2>
    <p>Open your project in a coding agent such as Claude Code, Codex or Cursor, paste the prompt, and answer the questions it asks you along the way. The prompt is built to stop and ask. It reads your project and shows you its audit and a numbered list of proposed changes first, changes nothing until you approve specific items, works on a new branch in small commits, and never pushes, deploys, publishes or sends anything on its own. Licensing, pricing, data and privacy changes always need a separate yes.</p>
  </div>
  <div class="prompt-box">
    <div class="prompt-bar"><span>Prompt for your coding agent</span><button class="btn" type="button" id="copy-prompt" style="width:auto;padding:6px 12px;font-size:13px">Copy prompt</button></div>
    <pre id="agent-prompt" tabindex="0">${esc(AGENT_PROMPT)}</pre>
  </div>
  <div class="prose"><h2>What the prompt changes</h2><p>Each of our six questions turns into a set of build decisions.</p></div>
  <div class="criteria">${CRITERIA.map((k, i) => `<div class="crit"><span class="from">${k.name}</span><h3>${esc(k.q)}</h3><p>${esc(dec[i])}</p></div>`).join("")}</div>
  <div class="prose">
    <h2>Submitting and re-submitting</h2>
    <p>The last step of the prompt, which only runs if you want it, builds a link to the <a href="#submit">suggestion form</a> with everything filled in, including the agent's own scores and evidence. You open it, check it, and send it by email. The form sends nothing by itself, and nobody should submit on your behalf without you seeing it first. To update a tool that is already listed, say so in the form and list what changed, and we will look at it again.</p>
    <p>You can also read the <a href="#method">full rubric</a> and the <a href="#what">idea behind it</a>, or look at the <a href="#directory">directory</a>, ranked from most to least convivial, to see where tools stand today.</p>
    <p class="note">Agents: this page is also summarised at <a href="/llms.txt">/llms.txt</a>.</p>
  </div>`;
}

function benchmarks() {
  return `<p class="crumbs"><a href="#home">Home</a> / Benchmarks</p>
  <div class="page-head" style="margin-top:14px"><h1>Benchmarks: how the giants score</h1><p>A few extra large tools, scored with the same six questions, so you can see what everything else is measured against.</p></div>
  <div class="prose">
    <p>The directory is for small and medium tools. Now and then we review a giant too, so a score of 25 has something to be compared with. These reviews are examples, not recommendations, and they are not listed in the directory. We also <a href="#giants">ranked all of them and charted where they lose points</a>.</p>
  </div>
  <div class="tool-list">${BENCH.map(t => row(t)).join("")}</div>
  <div class="prose">
    <h2>What they show</h2>
    <p>The giants tend to be excellent at the job and hard to leave. They score high on Delivery, because they work for nearly everyone, and low on Power, because one company holds the controls. See each giant <a href="#compare">next to its best replacement</a>, open the <a href="#directory">directory</a> to see the alternatives, or read <a href="#method">how we score</a> to see how the questions work.</p>
  </div>`;
}

function giants() {
  const avg = (l, f) => l.reduce((a, t) => a + f(t), 0) / l.length, one = n => n.toFixed(1);
  const at = v => (v / 5 * 100).toFixed(2) + "%";
  const rows = CRITERIA.map((k, i) => ({ k, b: avg(BENCH, t => t.s[i]), a: avg(TOOLS, t => t.s[i]) }));
  const bt = avg(BENCH, total), at30 = avg(TOOLS, total);
  const ranked = BENCH.slice().sort((x, y) => total(y) - total(x) || x.name.localeCompare(y.name));
  return `<p class="crumbs"><a href="#home">Home</a> / <a href="#benchmarks">Benchmarks</a> / Big tech, scored</p>
  <div class="page-head" style="margin-top:14px"><h1>We scored ${BENCH.length} big tech products on a book from 1973</h1><p>They are very good at the job, and hardly any of them let you hold the controls.</p></div>
  <div class="prose">
    <p>In the early 1970s a group in Berkeley put a computer terminal in a record shop so that anyone who wandered in could leave a message on it. <a href="https://www.computerhistory.org/fellowawards/hall/lee-felsenstein/" target="_blank" rel="noopener">Community Memory</a> was an early online community, and its engineer, Lee Felsenstein, went on to help shape the personal computer. One of the books that <a href="https://en.wikipedia.org/wiki/Lee_Felsenstein" target="_blank" rel="noopener">influenced him</a> was Ivan Illich's <i>Tools for Conviviality</i>, published in 1973.</p>
    <p>Its third chapter names six ways a tool can tip out of balance and start running the person who picked it up. We turned those six into <a href="#method">questions about software</a>, each scored from 0 to 5, and put ${BENCH.length} well-known products through them, from Gmail to TikTok, next to the ${TOOLS.length} smaller tools in our <a href="#directory">directory</a>.</p>
    <h2>The big products win one question out of six</h2>
  </div>
  <figure class="gfig">
    <figcaption><b>Average score on each question, out of 5</b><span class="gkey"><i class="gd big"></i> ${BENCH.length} big products <i class="gd small"></i> ${TOOLS.length} smaller tools</span></figcaption>
    ${rows.map(r => `<div class="grow"><span class="gname">${r.k.name}</span><span class="gtrack" role="img" aria-label="${r.k.name}: big products ${one(r.b)}, smaller tools ${one(r.a)}"><i class="gline" style="left:${at(Math.min(r.a, r.b))};width:${at(Math.abs(r.a - r.b))}"></i><i class="gd big" style="left:${at(r.b)}"></i><i class="gd small" style="left:${at(r.a)}"></i><b class="gv" style="left:${at(r.b)}">${one(r.b)}</b><b class="gv" style="left:${at(r.a)}">${one(r.a)}</b></span></div>`).join("")}
    <div class="grow gaxis" aria-hidden="true"><span></span><span class="gtrack">${[0, 1, 2, 3, 4, 5].map(n => `<b style="left:${at(n)}">${n}</b>`).join("")}</span></div>
  </figure>
  <div class="prose">
    <p>Out of 30, the big products average ${one(bt)} and the smaller tools ${one(at30)}. The big ones are ahead on Delivery, the question of whether the thing does its job, and anyone who has tried to talk a family group out of WhatsApp knows how far that goes. ${BENCH.filter(t => t.s[5] === 5).length} of the ${BENCH.length} get full marks there, against ${TOOLS.filter(t => t.s[5] === 5).length} of the ${TOOLS.length} smaller tools.</p>
    <h2>Power is the widest gap</h2>
    <p>Power asks who holds the controls: who owns the thing, whether its code is open, whether the price shuts people out and whether your data is the product. ${BENCH.filter(t => t.s[3] < 2).length} of the ${BENCH.length} big products score 0 or 1. The rest get a 2, and they are ${joinNames(BENCH.filter(t => t.s[3] >= 2).map(t => `<a href="#bench-${t.slug}">${esc(t.name)}</a>`))}.</p>
    <p>Lock-in comes next. ${TOOLS.filter(t => t.s[1] === 5).length} of the smaller tools get a 5 because you can pack up and go with your files in a format something else can read. None of the big products do, and the only one with a 4 is <a href="#bench-google-search">Google Search</a>.</p>
    <h2>All ${BENCH.length}, ranked</h2>
    <p><a href="#bench-openai-codex">OpenAI Codex</a> comes top, helped by a command line tool whose code is public under the Apache-2.0 licence. <a href="#bench-tiktok">TikTok</a> and <a href="#bench-instagram">Instagram</a> are at the bottom, both paid for by advertising and both built around a feed that picks what you see next. The blue line marks the smaller tools' average.</p>
  </div>
  <div class="glist" style="--avg:${(at30 / 30 * 100).toFixed(2)}%">${ranked.map(t => `<a href="#bench-${t.slug}"><span class="gname">${esc(t.name)}</span><span class="gbar"><i style="width:${(total(t) / 30 * 100).toFixed(2)}%"></i></span><b>${total(t)}</b></a>`).join("")}</div>
  <div class="prose">
    <h2>What is wrong with this test</h2>
    <p>We picked the smaller tools because they looked like good replacements, so they start with an advantage, and a random app from an app store would probably do worse. The rubric is ours as well. Illich was writing about schools, hospitals and cars, and he never gave anything a mark out of 30.</p>
    <p>A total also hides a lot. Two products can both land on 15 for different reasons, and a point either way between neighbours means very little, so open the review before you settle an argument with it.</p>
    <p>All of this is our opinion, based on public sources. If you think a score is wrong, <a href="#submit">tell us which one and why</a>, or look up what would <a href="#compare">replace each product</a> and what you would give up by switching.</p>
  </div>`;
}

const PDF_URL = "/assets/improve-your-conviviality-score.pdf";
function pdfCard(lead) {
  return `<div class="pdf-card"><img src="/assets/improve-cover.webp" width="120" height="170" alt="Cover of the field guide Improve your conviviality score"><div><h3>${lead || "Improve your conviviality score"}</h3><p>A free 12-page PDF for people who make software: twelve changes that move the score, what reviewers look at for each question, a plain answer on money, and a worksheet.</p><a class="btn" href="${PDF_URL}" download>Download the PDF <span>PDF, 12 pages</span></a> <a href="#improve" style="margin-left:12px">Read the summary</a></div></div>`;
}

function improve() {
  const quick = [
    ["Add a full export in an open format (JSON, CSV or Markdown).", "Lock-in"],
    ["Remove analytics and third-party trackers, or make them opt-in.", "Power"],
    ["Remove streaks, nag screens and fake urgency.", "Self-direction"],
    ["Write in plain words what happens to people's data.", "Power"],
    ["Add a Limitations section to the README, and keep marketing copy true.", "Delivery"],
    ["Drop dependencies and background work the job doesn't need.", "Footprint"],
    ["Let people use it without an account unless the job really needs one.", "Lock-in"],
    ["Store data on the person's own device wherever no server is needed.", "Longevity"],
    ["Make the core job work offline.", "Footprint"],
    ["Document how to run it yourself, or say plainly why you can't.", "Longevity"],
    ["Publish the source under an open licence and link to it.", "Power"],
    ["Keep export and read access working after someone stops paying.", "Lock-in"]
  ];
  return `<p class="crumbs"><a href="#home">Home</a> / Improve my conviviality score</p>
  <div class="page-head" style="margin-top:14px"><h1>Improve my conviviality score</h1><p>A field guide for people who make software. It shows what each of the six questions looks at and which changes move a score most.</p></div>
  ${pdfCard("Download the field guide")}
  <div class="prose">
    <h2>Start with the quick list</h2>
    <p>These twelve changes are roughly in order of effort against payoff. The first five usually take an afternoon each, and the last few need a decision from you.</p>
    <ol>${quick.map(q => `<li>${q[0]} <i>(${q[1]})</i></li>`).join("")}</ol>
    <h2>Then work through the six questions</h2>
    <p>The PDF gives each question a page with what a reviewer looks at, what a 1, a 3 and a 5 look like, what to change this week and this month, and the evidence worth showing. The questions are the same ones used on <a href="#method">How we score</a>.</p>
    <ul>${CRITERIA.map(k => `<li><b>${k.name}.</b> ${k.q}</li>`).join("")}</ul>
    <h2>What about money?</h2>
    <p>Conviviality scores how a tool earns, and it doesn't score whether the tool charges. Cryptomator charges about 30 euros for mobile editing and scores 27, and Bitwarden has paid plans and scores 25. One-time purchases, subscriptions for hosting or sync, paid support, and donations don't cost a tool any points. Advertising, selling data, charging to export and trial traps do. We have no evidence that a higher score earns more, and the PDF says so, along with a way to count what you would give up. The short version: charge for the service, not for the exit. What the score does give you is a plain list of what to fix, and it costs nothing to earn.</p>
    <h2>Using an AI coding agent?</h2>
    <p>The same audit exists as a prompt you can paste into Claude Code, Codex or Cursor. See <a href="#agents">For AI agents</a>.</p>
    <h2>When you're ready</h2>
    <p>Use the <a href="#submit">suggestion form</a> to submit or re-submit your tool. It prepares a message for you to check and send. We review independently, date the result, and a score can change as the tool does.</p>
  </div>`;
}

function method() {
  return `<p class="crumbs"><a href="#home">Home</a> / How we score</p>
  <div class="page-head" style="margin-top:14px"><h1>How we score</h1><p>Every tool is scored on six questions, 0 to 5 each, for a total out of 30. The questions come from the six ways Ivan Illich said tools tip out of balance, translated for software.</p></div>
  <div class="criteria">${CRITERIA.map(k => `<div class="crit"><span class="from">From “${k.from}”</span><h3>${k.name}</h3><p>${k.q}</p></div>`).join("")}</div>
  <div class="prose">
    <h2>What the totals mean</h2>
    <p>The total becomes a verdict, shown on every review as a badge that runs from full blue for convivial to red for restrictive. The verdict is our opinion, dated and open to change.</p>
  </div>
  <div class="bands">
    <div class="band-cell b1"><b>Convivial</b><span>25 to 30</span></div>
    <div class="band-cell b2"><b>Leaning convivial</b><span>18 to 24</span></div>
    <div class="band-cell b3"><b>Mixed</b><span>10 to 17</span></div>
    <div class="band-cell b4"><b>Restrictive</b><span>0 to 9</span></div>
  </div>
  <div class="prose">
    <h2>Size: who makes it</h2>
    <dl class="def">${Object.entries(SIZES).map(([k, v]) => `<dt>${k}</dt><dd>${v.def}</dd>`).join("")}</dl>
    <h2>Scope: how much of your life it holds</h2>
    <dl class="def">${Object.entries(SCOPES).map(([k, v]) => `<dt>${v.name}</dt><dd>${v.def}</dd>`).join("")}</dl>
    <p>Scope sets how deep a review goes. A gadget gets a short card. A system that holds your passwords or photos gets the long treatment.</p>
    <h2>The ranking</h2>
    <p>Every tool in the directory is ranked by its total in the <a href="#directory">directory</a>, so you can see at a glance which ones come out most convivial. A total hides detail, though, so open a review to see how a tool did on each of the six questions, and compare within a category when you are choosing, because a password manager and a painting program do different jobs.</p>
    <h2>Benchmarks</h2>
    <p>Now and then we score one of the giants, so you can see what everything else is measured against. These <a href="#benchmarks">benchmark reviews</a> use the same questions and the same scale, and they stay outside the directory.</p>
    <h2>A designer's way to read the questions</h2>
    <p>If you work in design, think of the six questions as a heuristic evaluation of the tool's relationship with its people. Footprint is efficiency, and Lock-in asks whether a file is a door you can walk through or a wall. Self-direction covers learnability, user control and the absence of dark patterns such as streaks, nag screens and fake urgency. Power looks at who the product answers to, Longevity at whether your work outlasts the vendor, and Delivery at whether the interface keeps the promises its marketing makes.</p>
    <h2>Badges</h2>
    <p>Every tool in the directory has a badge on its review page that shows its score and verdict. A badge reports a dated review and is not a certification, we charge nothing for it, and it comes in versions for light and dark pages. It always shows the tool's current score, so it changes if the review does, and the maker is asked to link it to the review.</p>
    <h2>Credit where it's due</h2>
    <p>The idea of a convivial tool comes from Ivan Illich's 1973 book <i>Tools for Conviviality</i>, and the six questions follow the structure of its third chapter. The rubric itself is our own interpretation. Andrea Vetter's Matrix for Convivial Technology (2018) took on a similar task for engineers and is well worth reading.</p>
  </div>
  ${pdfCard()}`;
}

function about() {
  return `<p class="crumbs"><a href="#home">Home</a> / About</p>
  <div class="page-head" style="margin-top:14px"><h1>About this directory</h1><p>A public directory of small, independent software for people who want to depend a little less on the largest companies on the internet.</p></div>
  <div class="prose">
    <p><b>This website is an independent project inspired by Ivan Illich's book, with no connection to his estate or publisher.</b></p>
    <p>We review tools from independent makers, from one-person vibe-coded experiments to established open-source projects, and score them on how much they put the possibilities in your hands. Now and then we review one of the giants too, as <a href="#benchmarks">benchmarks</a>, so there is something to measure against.</p>
    <h2>Who makes this</h2>
    <p>I'm Jeff Humble, a tech and UX guy based in Berlin. I started this site as a way to show off the tools I like: small, honest ones that do their job and leave you free to go. For years I couldn't say what they had in common, until I read Ivan Illich's book and found the word for it.</p>
    <p>It matters more now that AI can help almost anyone build software. There will be far more tools, and we need a new standard for judging which ones deserve our time. I wanted to reward the tools that protect the people using them, so that makers have a reason to build that way.</p>
    <p>If you find the directory useful and want to help keep it running, you can <a href="https://buy.stripe.com/eVqfZhfm68Cugz5bGs7bW01" target="_blank" rel="noopener">buy us a coffee</a> with a one-off tip through Stripe. The tip is entirely optional, and the site stays free to read either way.</p>
    <h2>About the book</h2>
    <p>The book is <i>Tools for Conviviality</i>, published in 1973. This website is an independent project inspired by Ivan Illich's book, with no connection to his estate or publisher. We paraphrase its ideas and quote it rarely and briefly, with a source.</p>
    <p>Please read the book itself. You can <a href="https://www.worldcat.org/oclc/828971" target="_blank" rel="noopener">find it in a library near you</a>, <a href="https://bookshop.org/p/books/tools-for-conviviality-ivan-illich/eb3b8f563b3662fe" target="_blank" rel="noopener">buy it from an independent bookshop through Bookshop.org</a>, or order it from your local bookshop.</p>
    <h2>About the reviews</h2>
    <p>Scores reflect our judgement on the date shown on each review and may change as tools change.</p>
    <h2>Corrections</h2>
    <p>If you make a tool we have reviewed, or you spot a mistake in any review, including the benchmarks, tell us through the <a href="#submit">suggestion form</a> or at <span class="addr">hello@toolsforconviviality.org</span> and we will check it and correct it. Reviews state our opinion and rely on public sources, and where something is only alleged, we say so and keep it out of the score. Product and company names belong to their owners, and we are not affiliated with any of them.</p>
    <h2>Pictures</h2>
    <p>Logos and screenshots on this site belong to the people who make the tools. We show them so you can recognise what you are reading about, and each screenshot says where it came from and when it was taken. A script fetches them from each tool's own public page, identifies itself as ToolsForConvivialityBot, and skips any site whose robots.txt says no. If you make a tool listed here and would rather we use a different image, or none, write to <span class="addr">hello@toolsforconviviality.org</span> and we will change it.</p>
  </div>`;
}

function submit() {
  const opts = o => Object.entries(o).map(([k, v]) => `<option value="${k}">${k.length < 3 ? k + " · " : ""}${v.name}</option>`).join("");
  return `<p class="crumbs"><a href="#home">Home</a> / Suggest a tool</p>
  <div class="page-head" style="margin-top:14px"><h1>Suggest a tool</h1><p>Made something small and useful, or found something we should know about? Vibe-coded apps are welcome. Fill this in and we'll review it against the same six questions as everything else.</p></div>
  <form id="suggest" novalidate>
    <div class="row2">
      <div class="field"><label for="f-name">Tool name</label><input id="f-name" required></div>
      <div class="field"><label for="f-url">Link</label><input id="f-url" type="url" placeholder="https://"></div>
    </div>
    <div class="field"><label for="f-what">What does it do, in a sentence or two?</label><textarea id="f-what"></textarea></div>
    <div class="row2">
      <div class="field"><label for="f-size">Who makes it</label><select id="f-size">${opts(SIZES)}</select></div>
      <div class="field"><label for="f-scope">Scope</label><select id="f-scope">${opts(SCOPES)}</select></div>
    </div>
    <div class="row2">
      <div class="field"><label for="f-cat">Category</label><select id="f-cat">${CATS.map(c => `<option>${esc(c.name)}</option>`).join("")}<option>Something else</option></select></div>
      <div class="field"><label for="f-price">Price</label><input id="f-price" placeholder="Free, pay once, subscription…"></div>
    </div>
    <div class="field"><label for="f-source">Source code link, if public</label><input id="f-source"></div>
    <div class="field"><label for="f-img">A logo or screenshot we may use, if you have one</label><input id="f-img" type="url" placeholder="https://… link to an image or press kit"></div>
    <div class="field"><label for="f-data">What happens to people's data?</label><textarea id="f-data" placeholder="Stays on the device, synced to our server, needs an account…"></textarea></div>
    <div class="field"><label for="f-upd">Is this a new tool, or an update to one already listed?</label><select id="f-upd"><option value="new">New tool</option><option value="update">Update to a listed tool</option></select></div>
    <div class="field"><label for="f-self">Your own answers to the six questions, with scores out of 5 and evidence (optional)</label><textarea id="f-self" placeholder="Footprint 4: works offline, 3 dependencies. Lock-in 5: exports JSON and Markdown…"></textarea></div>
    <div class="field"><label for="f-rel">Your connection to it</label><select id="f-rel"><option>I made it</option><option>I help make it</option><option>I just use it</option></select></div>
    <button class="btn" type="submit" style="width:auto">Prepare my suggestion <span aria-hidden="true">→</span></button>
  </form>
  <div class="submit-out" id="out" hidden>
    <p>Here is your suggestion. Copy it and email it to <span class="addr">hello@toolsforconviviality.org</span>.</p>
    <pre id="out-text"></pre>
    <div class="copyline"><button class="btn" type="button" id="copy">Copy suggestion</button><span id="copied" class="label" aria-live="polite"></span></div>
  </div>`;
}

function guides() {
  const hid = CATS.filter(c => c.hidden);
  return `<div class="cat-page"><p class="crumbs"><a href="#home">Home</a> / More categories</p>
  <div class="page-head" style="margin-top:14px"><h1>More categories</h1><p>Smaller jobs that do not need a place on the homepage. Each has its own comparison and its own benchmark review.</p></div>
  <div class="guide-list">${hid.map(g => { const l = toolsIn(g.id); return `<a class="guide-card" href="#cat-${g.id}"><b>${esc(CATCOPY[g.id] ? CATCOPY[g.id].h1 : g.name)}</b><small>${g.parent ? esc(catOf(g.parent).name) + " · " : ""}${l.length} tools: ${l.slice(0, 5).map(x => esc(x.name)).join(", ")}${l.length > 5 ? ` +${l.length - 5}` : ""}</small></a>`; }).join("")}</div></div>`;
}
function suggestCategory() {
  return `<p class="crumbs"><a href="#home">Home</a> / Suggest a category</p>
  <div class="page-head" style="margin-top:14px"><h1>Suggest a category</h1><p>Is there a kind of software the directory doesn't cover yet? Tell us which one. We add a category when the best-known tool in it is not convivial and a better one exists, so the most useful suggestions name that leader and say what it gets wrong.</p></div>
  <form id="suggest-cat" novalidate>
    <div class="field"><label for="c-name">Category</label><input id="c-name" placeholder="For example: website builders, backup, budgeting"></div>
    <div class="field"><label for="c-job">What job does this kind of software do?</label><textarea id="c-job" rows="3" placeholder="In a sentence or two, as you would explain it to a friend."></textarea></div>
    <div class="field"><label for="c-leader">The best-known tool in it today</label><input id="c-leader" placeholder="The one most people reach for first"></div>
    <div class="field"><label for="c-why">What does it get wrong?</label><textarea id="c-why" rows="4" placeholder="Lock-in, tracking, nag screens, pricing that punishes leaving, anything that took options away from you."></textarea></div>
    <div class="field"><label for="c-alts">Better tools you know of</label><textarea id="c-alts" rows="3" placeholder="Names and links, if you have them. Small and independent is welcome."></textarea></div>
    <div class="row2">
      <div class="field"><label for="c-name2">Your name (optional)</label><input id="c-name2" autocomplete="name"></div>
      <div class="field"><label for="c-reach">Where we can reach you (optional)</label><input id="c-reach" placeholder="Email, a site, a profile…"></div>
    </div>
    <button class="btn" type="submit" style="width:auto">Prepare my suggestion <span aria-hidden="true">→</span></button>
  </form>
  <div class="submit-out" id="out" hidden>
    <p>Here is your suggestion. Copy it and email it to <span class="addr">hello@toolsforconviviality.org</span>.</p>
    <pre id="out-text"></pre>
    <div class="copyline"><button class="btn" type="button" id="copy">Copy suggestion</button><span id="copied" class="label" aria-live="polite"></span></div>
  </div>`;
}

function involve() {
  return `<p class="crumbs"><a href="#home">Home</a> / Get involved</p>
  <div class="page-head" style="margin-top:14px"><h1>Get involved</h1><p>This project is new, and it could grow into something bigger. If you design, write, build, research or just have strong opinions about software, there is room to help shape it.</p></div>
  <div class="prose">
    <p>Right now it is a volunteer effort and not a paid position, and it may grow into something more formal one day if enough people care about it. Say whatever you like below: what you could bring, what you would change, what you think of the directory so far. Rough ideas are welcome. If you have a tool to suggest, there is <a href="#submit">a form for that</a>. If you are wondering how decisions get made here, <a href="#governance">this page explains</a>.</p>
  </div>
  <form id="involve" novalidate>
    <div class="row2">
      <div class="field"><label for="i-name">Your name</label><input id="i-name" autocomplete="name"></div>
      <div class="field"><label for="i-reach">Where we can reach you</label><input id="i-reach" placeholder="Email, a site, a profile…"></div>
    </div>
    <div class="field"><label for="i-who">What you do, in a line</label><input id="i-who" placeholder="Product designer, developer, librarian, curious person…"></div>
    <div class="field"><label for="i-how">How you might like to help</label><select id="i-how"><option>Not sure yet</option><option>Design</option><option>Writing or reviewing tools</option><option>Code</option><option>Research</option><option>Spreading the word</option><option>Something else</option></select></div>
    <div class="field"><label for="i-ideas">Your ideas, in any shape</label><textarea id="i-ideas" rows="6" placeholder="Anything that would make the directory more useful, more fun or more of a community. Big or small, half-formed is fine."></textarea></div>
    <div class="field"><label for="i-feedback">Feedback on the site so far</label><textarea id="i-feedback" rows="5" placeholder="What works, what confuses you, what is missing, what you would cut."></textarea></div>
    <div class="field"><label for="i-more">Anything else</label><textarea id="i-more" rows="3" placeholder="Links to your work, a tool you love, a question…"></textarea></div>
    <button class="btn" type="submit" style="width:auto">Prepare my message <span aria-hidden="true">→</span></button>
  </form>
  <div class="submit-out" id="out" hidden>
    <p>Here is your message. Copy it and email it to <span class="addr">hello@toolsforconviviality.org</span>.</p>
    <pre id="out-text"></pre>
    <div class="copyline"><button class="btn" type="button" id="copy">Copy message</button><span id="copied" class="label" aria-live="polite"></span></div>
  </div>`;
}

function governance() {
  return `<p class="crumbs"><a href="#home">Home</a> / Governance</p>
  <div class="page-head" style="margin-top:14px"><h1>Governance</h1><p>Who decides what, and how that could change. Last updated 5 November 2026.</p></div>
  <div class="prose">
    <p><b>This website is an independent project inspired by Ivan Illich's book, with no connection to his estate or publisher.</b></p>
    <h2>Who runs it</h2>
    <p>One person, Jeff Humble in Berlin, decides what gets reviewed, how it is scored and what is published. This page says how he tries to act as if more people were watching.</p>
    <h2>Scoring</h2>
    <p>Every tool gets the same six questions, scored 0 to 5 for a total out of 30, with fixed verdict bands, and the giants we review as benchmarks get the same test. The questions are on <a href="#method">how we score</a>. Anyone can propose a change through the <a href="#involve">get-involved form</a>, and if a question or band changes we will say so and rescore everything together.</p>
    <h2>Reviews and corrections</h2>
    <p>Reviews are based on public sources and judged against the rubric. Each carries a date, and the scores are our opinion. If you spot a mistake, tell us through the forms on this site, and we will fix factual errors and note any change that moves a score. A maker can ask us to stop using their images.</p>
    <h2>Money</h2>
    <p>The site sets no tracking cookies and counts visits with GoatCounter, which stores no personal data (see the privacy policy). It earns money mainly through the optional "Buy us a coffee" tip, and that money goes toward the domain, hosting and our time.</p>
    <h2>What might change</h2>
    <p>This project is new and may grow into something more formal, with a written charter, if enough people want to help.</p>
  </div>`;
}
function impressum() {
  return `<p class="crumbs"><a href="#home">Home</a> / Legal notice</p>
  <div class="page-head" style="margin-top:14px"><h1>Legal notice</h1><p>Impressum. Information pursuant to § 5 DDG (German Digital Services Act).</p></div>
  <div class="prose">
    <p><b>This website is an independent project inspired by Ivan Illich's book, with no connection to his estate or publisher.</b></p>
    <p>Jeffrey Humble<br>Peschkestr. 5<br>12161 Berlin<br>Germany</p>
    <p>Email: <span class="addr">hello@toolsforconviviality.org</span></p>
    <p>Responsible for content under § 18 (2) MStV: Jeffrey Humble, address as above.</p>
    <p>VAT identification number under § 27a UStG: DE334424725</p>
    <p>Consumer dispute resolution: we are neither obliged nor willing to take part in dispute resolution proceedings before a consumer arbitration board.</p>
  </div>`;
}

function privacy() {
  return `<p class="crumbs"><a href="#home">Home</a> / Privacy policy</p>
  <div class="page-head" style="margin-top:14px"><h1>Privacy policy</h1><p>Datenschutz. Kept short because there is little to say. Last updated 31 October 2026.</p></div>
  <div class="prose">
    <p>This site sets no cookies and loads no advertising or profiling trackers. Fonts are served from this site's own server.</p>
    <h2>Counting visits</h2>
    <p>We count visits with <a href="https://www.goatcounter.com/" target="_blank" rel="noopener">GoatCounter</a>, an open-source analytics service, so we can see which pages people read and where they came from. When you open a page, your browser asks GoatCounter's servers for a small script, and the script reports the page you are on, its title, the page you came from and your country. According to <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener">GoatCounter's privacy policy</a> it keeps only aggregated counts, stores no IP address, no User-Agent and no tracker ID, sets no cookies and stores nothing in your browser, and shares nothing with third parties. It uses your IP address and your browser's User-Agent for up to eight hours in memory to recognise a repeat visit and to work out your country, and does not save them. We have switched off the browser, system, region, language and screen size options, and we do not store individual page views. The total count shown in the footer is public and is read from GoatCounter when you open a page. Our basis is our legitimate interest in knowing how the site is used (Art. 6(1)(f) GDPR). You can block the script with a content blocker and the site works the same.</p>
    <p>This site is hosted on GitHub Pages, run by GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. To deliver the site, GitHub processes technical data such as your IP address in its server logs, and that data may be processed in the United States. How GitHub handles it is described in <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's privacy statement</a>.</p>
    <h2>If you buy us a coffee</h2>
    <p>The "Buy us a coffee" link takes you to a payment page hosted by Stripe, and Stripe's <a href="https://stripe.com/privacy" target="_blank" rel="noopener">privacy policy</a> applies there, including any cookies it sets. Nothing from Stripe loads on this site before you click. Stripe processes your card or wallet details, which we never see, and it may do so in the United States under its own safeguards.</p>
    <p>Stripe gives us a record of each payment, which can include your name, email address, billing country, the amount and the date. We use it to keep our accounts and meet tax and bookkeeping duties, and to answer you if you write to us or ask for a refund. The legal basis is carrying out the payment (Art. 6(1)(b) GDPR) and our legal duties (Art. 6(1)(c) GDPR). We keep payment records as long as German tax and accounting law requires. We do not add you to a mailing list or send you anything because you paid.</p>
    <p>The share card on the thank-you page is drawn in your browser and is not uploaded anywhere. If you choose to share it, the image goes to the app you pick, and that app's rules apply.</p>
    <h2>Suggestions and contact</h2>
    <p>The suggestion form and the get-involved form don't send anything by themselves. They prepare a text for you to email us, and we use what you send only to review the tool, read your ideas and reply to you.</p>
    <p>You have the right to access, correct or delete data we hold about you, and to complain to a data protection authority. Contact: <span class="addr">hello@toolsforconviviality.org</span>.</p>
  </div>`;
}

function thanks() {
  return `<section class="nf">
    <div class="nf-num" aria-hidden="true"><i class="nf-c"></i></div>
    <h1>Thank you for the coffee</h1>
    <p class="nf-lede">Your tip goes toward the domain, the hosting and the time spent reviewing tools. Nothing is delivered in return. The directory stays free, with no accounts and no cookies. If you would like to tell people about it, here is a card to share, and sharing is entirely optional.</p>
    <canvas id="coffee-card" class="coffee-card" role="img" aria-label="Share card that reads: I bought Tools for Conviviality a coffee. toolsforconviviality.org"></canvas>
    <div class="nf-links" style="margin-top:22px">
      <button class="btn primary" type="button" id="share-coffee">Share that you bought us a coffee <span aria-hidden="true">↗</span></button>
      <button class="btn ghost" type="button" id="save-card">Save the image <span aria-hidden="true">↓</span></button>
      <button class="btn ghost" type="button" id="copy-share">Copy the message <span aria-hidden="true">⧉</span></button>
    </div>
    <p class="label share-status" id="share-status" aria-live="polite"></p>
    <p class="nf-or">Or keep looking around</p>
    <div class="nf-links"><a class="btn" href="#directory">Browse the directory <span>→</span></a><a class="btn" href="#what">What is conviviality? <span>→</span></a><a class="btn ghost" href="#submit">Suggest a tool <span>→</span></a></div>
    <p class="nf-lede" style="margin-top:34px;font-size:15px">Something look wrong with your payment? Write to <span class="addr">hello@toolsforconviviality.org</span> and we will sort it out.</p>
  </section>`;
}

const SHARE_URL = "https://toolsforconviviality.org";
const SHARE_TEXT = "I just bought Tools for Conviviality a coffee. It is a free guide to software that serves its users: " + SHARE_URL;
const SHARE_FILE = "i-bought-tools-for-conviviality-a-coffee.png";
function drawCoffeeCard(cv, mark) {
  const c = cv.getContext && cv.getContext("2d"); if (!c) return;
  const W = 1080, H = 1080, BLUE = "#193bc5", CREAM = "#f1f2ed", INK = "#19242d", MUTED = "#536274";
  const SANS = '"Instrument Sans", "Helvetica Neue", Arial, sans-serif';
  cv.width = W; cv.height = H;
  const wrap = (text, max) => { const out = []; let line = ""; for (const w of text.split(" ")) { const t = line ? line + " " + w : w; if (line && c.measureText(t).width > max) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
  c.fillStyle = CREAM; c.fillRect(0, 0, W, H);
  c.fillStyle = BLUE; c.fillRect(0, 0, W, 168);
  if (mark) { const o = document.createElement("canvas"); o.width = o.height = 96; const x = o.getContext("2d"); x.drawImage(mark, 0, 0, 96, 96); x.globalCompositeOperation = "source-in"; x.fillStyle = CREAM; x.fillRect(0, 0, 96, 96); c.drawImage(o, 72, 36); }
  c.fillStyle = CREAM; c.textBaseline = "middle"; c.font = "600 44px " + SANS; c.fillText("Tools for Conviviality", mark ? 186 : 72, 84);
  c.fillStyle = INK; c.textBaseline = "alphabetic"; c.font = "500 92px " + SANS;
  const head = wrap("I bought Tools for Conviviality a coffee.", W - 144), lh = 100, y1 = 330;
  head.forEach((l, i) => c.fillText(l, 72, y1 + i * lh));
  const k = 1.3, areaTop = y1 + (head.length - 1) * lh + 40, areaBottom = H - 168 - 40;
  const y0 = areaTop + (areaBottom - areaTop - 237 * k) / 2 + 87 * k, x0 = 72;   // y0: top of the cup body
  c.save(); c.translate(x0, y0); c.scale(k, k);
  c.fillStyle = BLUE; c.beginPath(); c.moveTo(0, 0); c.lineTo(140, 0); c.lineTo(124, 140); c.quadraticCurveTo(122, 150, 112, 150); c.lineTo(28, 150); c.quadraticCurveTo(18, 150, 16, 140); c.closePath(); c.fill();
  c.strokeStyle = BLUE; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.arc(134, 62, 34, -Math.PI / 2, Math.PI / 2); c.stroke();
  c.lineWidth = 10; [40, 70, 100].forEach((dx, i) => { const sg = i % 2 ? -1 : 1; c.beginPath(); c.moveTo(dx, -22); c.bezierCurveTo(dx + 16 * sg, -42, dx - 16 * sg, -62, dx, -82); c.stroke(); });
  c.restore();
  c.fillStyle = MUTED; c.font = "500 42px " + SANS;
  const tx = x0 + 190 * k, side = wrap("A free guide to software that serves its users.", W - tx - 72), mid = y0 + 75 * k;
  side.forEach((l, i) => c.fillText(l, tx, mid - (side.length - 1) * 28 + 14 + i * 56));
  c.fillStyle = BLUE; c.fillRect(0, H - 168, W, 168);
  c.fillStyle = CREAM; c.textBaseline = "middle"; c.font = "600 58px " + SANS; c.fillText("toolsforconviviality.org", 72, H - 84);
}
function initShare() {
  const cv = document.getElementById("coffee-card"); if (!cv || cv.dataset.ready) return; cv.dataset.ready = "1";
  const say = t => { const s = document.getElementById("share-status"); if (s) s.textContent = t; };
  const img = new Image();
  const ready = Promise.all([
    new Promise(r => { img.onload = r; img.onerror = r; img.src = "/mark.svg"; }),
    document.fonts ? Promise.all(['500 92px "Instrument Sans"', '600 44px "Instrument Sans"'].map(f => document.fonts.load(f))).catch(() => {}) : null
  ]).then(() => drawCoffeeCard(cv, img.complete && img.naturalWidth ? img : null));
  const blob = async () => { await ready; return new Promise(r => cv.toBlob(r, "image/png")); };
  const save = async () => { const b = await blob(); if (!b) return false; const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = SHARE_FILE; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return true; };
  const copy = async () => { try { await navigator.clipboard.writeText(SHARE_TEXT); return true; } catch { return false; } };
  document.getElementById("save-card").onclick = async () => say((await save()) ? "Image saved." : "Could not save the image.");
  document.getElementById("copy-share").onclick = async () => say((await copy()) ? "Message copied." : "Could not copy. Select the text yourself: " + SHARE_TEXT);
  document.getElementById("share-coffee").onclick = async () => {
    const b = await blob(), file = b && new File([b], SHARE_FILE, { type: "image/png" });
    try {
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: SHARE_TEXT }); say("Shared. Thank you."); return; }
      if (navigator.share) { await navigator.share({ text: SHARE_TEXT }); say("Shared. Use Save the image to add the card to your post."); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    const a = await save(), b2 = await copy();
    say(a && b2 ? "Image saved and message copied. Paste both into your post." : a ? "Image saved. Use Copy the message for the text." : "Sharing is not available here. Use the buttons below the card.");
  };
}

function notFound() {
  return `<section class="nf">
    <div class="nf-num" aria-hidden="true"><span>4</span><i class="nf-c"></i><span>4</span></div>
    <h1>Nothing here, and nothing to export</h1>
    <p class="nf-lede">That page left and took its stuff with it. We can't score it, but it would not have done well on Lock-in.</p>
    <div class="nf-links"><a class="btn" href="#home">Back to the start <span>→</span></a><a class="btn" href="#directory">Browse the directory <span>→</span></a></div>
    <p class="nf-or">Or try a category</p>
    <div class="jump nf-jump">${CATS.map(c => `<a href="#cat-${c.id}">${esc(c.name)}</a>`).join("")}</div>
  </section>`;
}

const SITE = "https://toolsforconviviality.org";
const ROUTES = { home: "/", directory: "/directory/", benchmarks: "/benchmarks/", agents: "/for-agents/", improve: "/improve-my-conviviality-score/", what: "/what-is-conviviality/", method: "/how-we-score/", about: "/about/", submit: "/suggest/", impressum: "/legal-notice/", privacy: "/privacy/", thanks: "/thanks/", compare: "/compare/", ranking: "/directory/?order=score", involve: "/get-involved/", suggestcat: "/suggest-a-category/", governance: "/governance/", guides: "/more-categories/", giants: "/big-tech-scores/" };
const idToPath = id => ROUTES[id] || (id.startsWith("cat-") ? `/category/${id.slice(4)}/` : id.startsWith("tool-") ? `/tools/${id.slice(5)}/` : id.startsWith("bench-") ? `/benchmarks/${id.slice(6)}/` : id.startsWith("size-") ? `/size/${id.slice(5)}/` : id.startsWith("cmp-") ? `/compare/${id.slice(4)}/` : "/");
function currentId() {
  let p = location.pathname.replace(/index\.html$/, ""); if (!p.endsWith("/")) p += "/";
  for (const [id, path] of Object.entries(ROUTES)) if (path === p) return id;
  const m = p.match(/^\/(category|tools|size|benchmarks|compare)\/([A-Za-z0-9-]+)\/$/);
  if (m) return ({ category: "cat-", tools: "tool-", size: "size-", benchmarks: "bench-", compare: "cmp-" })[m[1]] + m[2];
  return "__404";
}
// Short benchmark names for "X: alternative to Y" page titles, where the full "instead" text is too long.
const ALTNAME = { code: "Claude Code", agents: "Manus", "ai-images": "Midjourney", dictation: "Otter.ai", notes: "Notion", files: "Google Drive", passwords: "Google Passwords", photos: "Google Photos", effects: "Instagram filters", design: "Adobe Photoshop", talk: "WhatsApp", meet: "Zoom", social: "Instagram", books: "Kindle", apps: "Google Play", office: "Microsoft 365", spreadsheets: "Excel", slides: "PowerPoint", translate: "Google Translate", collect: "Pinterest" };
const clip = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…";
const APPCAT = { tv: "MultimediaApplication", "kids-languages": "EducationalApplication", "remove-bg": "DesignApplication", "websites": "BusinessApplication", "spreadsheets": "BusinessApplication", "slides": "BusinessApplication", "writing": "BusinessApplication", "donations": "BusinessApplication", "email-marketing": "BusinessApplication", "analytics": "BusinessApplication", "whiteboards": "BusinessApplication", "code": "DeveloperApplication", "local-ai": "UtilitiesApplication", "tts": "MultimediaApplication", "dictation": "UtilitiesApplication", "translate": "ReferenceApplication", "calendar": "BusinessApplication", "meet": "CommunicationApplication", "ai-images": "MultimediaApplication", notes: "BusinessApplication", files: "UtilitiesApplication", maps: "TravelApplication", search: "ReferenceApplication", news: "ReferenceApplication", passwords: "SecurityApplication", browsers: "BrowserApplication", apps: "UtilitiesApplication", video: "MultimediaApplication", music: "MultimediaApplication", home: "UtilitiesApplication", office: "BusinessApplication", photos: "MultimediaApplication", effects: "MultimediaApplication", social: "SocialNetworkingApplication", talk: "CommunicationApplication", collect: "ReferenceApplication", books: "ReferenceApplication", agents: "UtilitiesApplication", design: "DesignApplication", email: "CommunicationApplication" };
function crumbs(items) { return { "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) }; }
function listLd(list) { return { "@type": "ItemList", itemListElement: list.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + idToPath("tool-" + t.slug), name: t.name })) }; }
function seo(id) {
  const out = (title, desc, extra) => Object.assign({ title: (extra && extra.nosuffix ? title : title + " | Tools for Conviviality"), desc: clip(desc, 158), image: SITE + "/assets/og-default.png", noindex: false, type: "website", ld: [] }, extra || {});
  if (id === "home") return out("", "Find small, independent software scored against Ivan Illich's ideas about tools: open-source, privacy-respecting alternatives to Google, Microsoft and Big Tech apps.", { title: "Tools for Conviviality: a directory of small, independent software", ld: [{ "@type": "WebSite", name: "Tools for Conviviality", url: SITE + "/", description: "An independent directory of small, convivial software." }] });
  if (id === "directory") return out("Directory and leaderboard of convivial software", `All ${TOOLS.length} reviewed tools, scored out of 30 against Illich's six tests, with the most convivial tools one click away. Filter by maker, scope and verdict, or jump to a category.`, { ld: [crumbs([["Home", "/"], ["Directory", "/directory/"]]), listLd(TOOLS.slice().sort((a, b) => total(b) - total(a) || a.name.localeCompare(b.name)))] });
  if (id.startsWith("cat-")) { const c = catOf(id.slice(4)); if (!c) return out("Page not found", "That page doesn't exist.", { noindex: true });
    const list = toolsIn(c.id); const k = CATCOPY[c.id]; return out(k ? k.h1 : `${c.name}: alternatives to ${c.instead}`, k ? `${k.lede} ${list.map(x => x.name).join(", ")}, each reviewed and scored for how convivial it is.` : `${c.verb}, instead of ${c.instead}.`, { ld: [crumbs([["Home", "/"], ["Directory", "/directory/"], [c.name, idToPath(id)]]), listLd(list)] }); }
  if (id === "compare") return out("Compare the giants with the tools that replace them", "Side-by-side scores for big products such as WhatsApp, Gmail and Chrome and the best small tool that can replace each, on Illich's six tests.", { ld: [crumbs([["Home", "/"], ["Compare", "/compare/"]])] });
  if (id.startsWith("cmp-")) { const p = pairOf(id.slice(4)); if (!p) return out("Page not found", "That page doesn't exist.", { noindex: true });
    const [tool, big] = pairTools(p);
    const cs = compareSummary(p).split(/(?<=\.)\s+/), two = cs.length > 1 ? cs[0] + " " + cs[1] : cs[0], cd = two.length <= 158 ? (two + " What you give up, and how to move.").length <= 158 ? two + " What you give up, and how to move." : two : cs[0] + " See where each wins and how to move.";
    return out(`${big.name} vs ${tool.name}: scores side by side`, cd, { nosuffix: true, ld: [crumbs([["Home", "/"], ["Compare", "/compare/"], [`${big.name} vs ${tool.name}`, idToPath(id)]]), listLd([big, tool])] }); }
  if (id === "improve") return out("Improve my conviviality score: a field guide for software makers", "A free 12-page PDF and checklist for making your app more convivial, with what reviewers look at for each of the six questions and a plain answer on how it affects your income.", { ld: [crumbs([["Home", "/"], ["Improve my conviviality score", "/improve-my-conviviality-score/"]])] });
  if (id === "agents") return out("For AI agents: build a more convivial tool", "A prompt for coding agents that audits a project against six questions from Ivan Illich, makes it more convivial, and prepares a submission to the directory.", { ld: [crumbs([["Home", "/"], ["For AI agents", "/for-agents/"]])] });
  if (id === "giants") return out(`We scored ${BENCH.length} big tech products on a 1973 book`, "Gmail, TikTok, ChatGPT and 43 others against six questions from Ivan Illich. They win on doing the job and lose badly on who holds the controls.", { nosuffix: true, type: "article", image: SITE + "/assets/og-big-tech-scores.png", ld: [{ "@type": "Article", headline: `We scored ${BENCH.length} big tech products on a book from 1973`, datePublished: "2026-12-25", image: SITE + "/assets/og-big-tech-scores.png", author: { "@type": "Organization", name: "Tools for Conviviality", url: SITE + "/" } }, crumbs([["Home", "/"], ["Benchmarks", "/benchmarks/"], ["Big tech, scored", "/big-tech-scores/"]])] });
  if (id === "benchmarks") return out("Benchmarks: how Word, WhatsApp and Gmail score", "How a few of the biggest tools score on the same six questions we use for small ones, as examples of what everything else is measured against.", { ld: [crumbs([["Home", "/"], ["Benchmarks", "/benchmarks/"]])] });
  if (id.startsWith("bench-")) { const t = BENCH.find(x => x.slug === id.slice(6)); if (!t) return out("Page not found", "That page doesn't exist.", { noindex: true });
    const n = total(t); return out(`${t.name} benchmark review: ${band(n)} (${n}/30)`, `${n}/30, ${band(n)}. ${t.one} How ${t.name} scores on the six questions we use for every tool.`, { nosuffix: true, type: "article",
      ld: [{ "@type": "Review", name: `${t.name} benchmark review`, datePublished: revDate(t), author: { "@type": "Organization", name: "Tools for Conviviality", url: SITE + "/" }, reviewBody: t.body.join(" "),
        reviewRating: { "@type": "Rating", ratingValue: n, bestRating: 30, worstRating: 0, name: band(n) }, itemReviewed: { "@type": "SoftwareApplication", name: t.name, url: t.url, description: t.one, applicationCategory: APPCAT[t.cat] || "UtilitiesApplication", operatingSystem: t.platforms } },
        crumbs([["Home", "/"], ["Benchmarks", "/benchmarks/"], [t.name, idToPath(id)]])] }); }
  if (id.startsWith("tool-")) { const t = TOOLS.find(x => x.slug === id.slice(5)); if (!t) return out("Page not found", "That page doesn't exist.", { noindex: true });
    const n = total(t), c = catOf(t.cat), im = IMG[t.slug], soc = im && im.social && im.social[1200];
    const alt = `${t.name}: alternative to ${ALTNAME[c.id] || c.instead} (${n}/30)`;
    return out(alt.length <= 60 ? alt : `${t.name} review: ${band(n)} (${n}/30)`, `Scored ${n}/30 (${band(n)}). ${t.one} Instead of ${t.replaces}.`, { nosuffix: true,
      image: soc ? SITE + A(soc) : SITE + "/assets/og-default.png", type: "article",
      ld: [{ "@type": "Review", name: `${t.name} review`, datePublished: revDate(t), author: { "@type": "Organization", name: "Tools for Conviviality", url: SITE + "/" },
        reviewBody: t.body.join(" "), reviewRating: { "@type": "Rating", ratingValue: n, bestRating: 30, worstRating: 0, name: band(n) },
        itemReviewed: { "@type": "SoftwareApplication", name: t.name, url: t.url, description: t.one, applicationCategory: APPCAT[t.cat] || "UtilitiesApplication", operatingSystem: t.platforms } },
        crumbs([["Home", "/"], [c.name, "/category/" + c.id + "/"], [t.name, idToPath(id)]])] }); }
  if (id === "what") return out("What is conviviality? Illich's idea applied to software", "Ivan Illich called tools convivial when people can use them freely and bend them to their own purposes. What that means for the software you use every day.", { ld: [crumbs([["Home", "/"], ["What is conviviality?", "/what-is-conviviality/"]])] });
  if (id === "method") return out("How we score tools: six questions from Ivan Illich", "Every tool is scored 0 to 5 on six questions about footprint, lock-in, self-direction, power, longevity and delivery, for a total out of 30.", { ld: [crumbs([["Home", "/"], ["How we score", "/how-we-score/"]])] });
  if (id === "about") return out("About this directory", "A public directory of small, independent software for people who want to depend a little less on the largest companies on the internet.");
  if (id === "submit") return out("Suggest a tool for the directory", "Made something small and useful, or found a tool we should know about? Vibe-coded apps are welcome. Send it in and we will review it.");
  if (id === "impressum") return out("Legal notice (Impressum)", "Legal notice for Tools for Conviviality.", { noindex: true });
  if (id === "suggestcat") return out("Suggest a category", "Tell us which kind of software the directory is missing, and which well-known tool in it is not convivial.", { noindex: true });
  if (id === "involve") return out("Get involved", "This project is new and could grow into something bigger. Share your ideas, your skills or your feedback on the directory. It is volunteer work, not a paid position.", { ld: [crumbs([["Home", "/"], ["Get involved", "/get-involved/"]])] });
  if (id === "guides") return out("More categories", "Smaller comparisons that sit inside a bigger category, such as tools for removing the background from a photo.");
  if (id === "governance") return out("Governance", "Who decides what at Tools for Conviviality, and how that could change.", { noindex: true });
  if (id === "thanks") return out("Thank you", "Thank you for supporting Tools for Conviviality.", { noindex: true });
  if (id === "privacy") return out("Privacy policy", "This site sets no cookies and counts visits without tracking people.", { noindex: true });
  if (id.startsWith("size-")) return out("Directory by maker size", "Tools filtered by the size of their maker.", { noindex: true });
  return out("Page not found", "That page doesn't exist.", { noindex: true });
}
// The footer counter reads the site total from GoatCounter. It stays hidden if the number is not available.
(function hitCounter() {
  if (navigator.webdriver) return;
  fetch("https://toolsforconviviality.goatcounter.com/counter/TOTAL.json").then(r => r.ok ? r.json() : null).then(d => {
    const n = d && d.count_unique != null && String(d.count_unique).replace(/\D/g, ""); if (!n) return;
    document.getElementById("hit-digits").innerHTML = n.padStart(6, "0").split("").map(c => `<b>${c}</b>`).join("");
    document.getElementById("hit-counter").hidden = false;
  }).catch(() => {});
})();
// GoatCounter: the site changes pages without reloading, so each page view is reported by hand, once per path.
let gcLast = null, gcPending = null, gcTimer = null;
function countView(path, title) {
  if (navigator.webdriver || path === gcLast) return;
  gcLast = path; gcPending = { path, title };
  if (gcTimer) return;
  gcTimer = setInterval(() => {
    if (!window.goatcounter || !window.goatcounter.count) return;
    clearInterval(gcTimer); gcTimer = null;
    if (gcPending) { window.goatcounter.count(gcPending); gcPending = null; }
  }, 100);
}
function applySeo(id) {
  const s = seo(id), path = id === "__404" ? location.pathname : idToPath(id), $ = x => document.getElementById(x);
  document.title = s.title;
  $("m-desc").setAttribute("content", s.desc);
  $("m-robots").setAttribute("content", s.noindex ? "noindex,follow" : "index,follow,max-image-preview:large");
  $("m-canon").setAttribute("href", SITE + path);
  countView(path, s.title);
  $("og-type").setAttribute("content", s.type); $("og-title").setAttribute("content", s.title); $("og-desc").setAttribute("content", s.desc);
  $("og-url").setAttribute("content", SITE + path); $("og-image").setAttribute("content", s.image);
  $("ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": s.ld });
}
const fixLinks = root => root.querySelectorAll('a[href^="#"]').forEach(a => a.setAttribute("href", idToPath(a.getAttribute("href").slice(1))));
function setView(html) { view.innerHTML = html; fixLinks(view); animateBadge(); }
function animateBadge() {
  if (navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".score-badge").forEach(box => {
    const n = +box.dataset.n, vis = [...box.querySelectorAll(".bimg")].find(x => x.offsetParent !== null); if (!vis) return;
    fetch(vis.dataset.src).then(r => r.text()).then(txt => {
      if (!vis.isConnected) return;
      vis.innerHTML = txt.replace(/ id="[^"]*"/g, "").replace(/ aria-labelledby="[^"]*"/, "");
      const svg = vis.querySelector("svg"); if (!svg) return;
      svg.setAttribute("aria-label", "Tools for Conviviality review: " + n + " out of 30"); svg.removeAttribute("width"); svg.removeAttribute("height");
      svg.querySelectorAll("path").forEach((p, i) => { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 800, delay: 120 + i * 160, easing: "cubic-bezier(.3,.7,.2,1)", fill: "backwards" }); });
      const sc = svg.querySelectorAll("text")[0], vd = svg.querySelectorAll("text")[1];
      if (vd) vd.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 900, fill: "backwards" });
      if (sc) { const t0 = performance.now() + 150, D = 1000; const tick = now => { const k = Math.min(1, Math.max(0, (now - t0) / D)); sc.textContent = Math.round((1 - Math.pow(1 - k, 3)) * n) + "/30"; if (k < 1) requestAnimationFrame(tick); }; sc.textContent = "0/30"; requestAnimationFrame(tick); }
    }).catch(() => {});
  });
}

function render() {
  if (location.hash && location.pathname === "/") {   // old #tool-x style links keep working
    const hid = location.hash.slice(1), target = idToPath(hid);
    if (hid === "home" || target !== "/") history.replaceState({}, "", target);
  }
  const h = currentId();
  let html, nav = "";
  if (h === "home") html = home();
  else if (h.startsWith("cat-")) { html = category(h.slice(4)); nav = "directory"; }
  else if (h.startsWith("tool-")) { html = tool(h.slice(5)); nav = "directory"; }
  else if (h.startsWith("bench-")) { html = tool(h.slice(6), true); nav = "benchmarks"; }
  else if (h === "improve") { html = improve(); nav = ""; }
  else if (h === "agents") { html = forAgents(); nav = ""; }
  else if (h === "benchmarks") { html = benchmarks(); nav = "benchmarks"; }
  else if (h.startsWith("size-")) { html = directory({ size: h.slice(5) }); nav = "directory"; }
  else if (h === "directory") { html = directory({ sort: new URLSearchParams(location.search).get("order") === "score" ? "score" : "az" }); nav = "directory"; }
  else if (h === "what") { html = what(); nav = "what"; }
  else if (h === "method") { html = method(); nav = "method"; }
  else if (h === "about") html = about();
  else if (h === "submit") { html = submit(); nav = "submit"; }
  else if (h === "impressum") html = impressum();
  else if (h === "privacy") html = privacy();
  else if (h === "compare") { html = compareIndex(); nav = ""; }
  else if (h.startsWith("cmp-")) { html = compare(h.slice(4)); nav = ""; }
  else if (h === "involve") { html = involve(); nav = ""; }
  else if (h === "suggestcat") { html = suggestCategory(); nav = ""; }
  else if (h === "guides") { html = guides(); nav = ""; }
  else if (h === "giants") { html = giants(); nav = ""; }
  else if (h === "governance") html = governance();
  else if (h === "thanks") html = thanks();
  else html = notFound();
  setView(html);
  applySeo(h);
  document.querySelectorAll("[data-nav]").forEach(a => { if (a.dataset.nav === nav) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  bind();
}

function bind() {
  if (document.getElementById("coffee-card")) initShare();
  const another = document.getElementById("another");
  if (another) another.onclick = () => { featureIndex = (featureIndex + 1 + Math.floor(Math.random() * (TOOLS.length - 1))) % TOOLS.length; render(); document.getElementById("another")?.focus(); };
  document.querySelectorAll(".fbtn").forEach(b => b.onclick = () => { filt[b.dataset.f] = b.dataset.v; setView(directory()); bind(); });
  const form = document.getElementById("suggest");
  if (form && !form.dataset.filled) {   // links built by an AI agent can prefill the form: /suggest/?name=...&url=...
    form.dataset.filled = "1";
    const q = new URLSearchParams(location.search);
    const set = (id, key, pick) => { const el = document.getElementById(id), val = q.get(key); if (!el || !val) return; if (el.tagName === "SELECT") { const o = [...el.options].find(o => pick(o, val.toLowerCase())); if (o) el.value = o.value; } else el.value = val.slice(0, 2000); };
    set("f-name", "name"); set("f-url", "url"); set("f-what", "what"); set("f-price", "price"); set("f-source", "source"); set("f-img", "img"); set("f-data", "data"); set("f-self", "self");
    set("f-size", "size", (o, v) => o.value.toLowerCase() === v); set("f-scope", "scope", (o, v) => o.value.toLowerCase() === v);
    set("f-cat", "cat", (o, v) => { const c = CATS.find(x => x.id === v.split(",")[0].trim() || x.name.toLowerCase() === v); return c ? o.text === c.name : o.text.toLowerCase() === v; });
    set("f-rel", "rel", (o, v) => o.text.toLowerCase() === v);
    set("f-upd", "update", (o, v) => o.value === (v === "no" || v === "new" ? "new" : "update"));
  }
  const cform = document.getElementById("suggest-cat");
  if (cform) cform.onsubmit = e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim() || "(not given)";
    const text = `Category: ${v("c-name")}\nThe job it does: ${v("c-job")}\nBest-known tool today: ${v("c-leader")}\nWhat it gets wrong: ${v("c-why")}\nBetter tools I know of: ${v("c-alts")}\nName: ${v("c-name2")}\nReach me at: ${v("c-reach")}`;
    document.getElementById("out-text").textContent = text;
    const out = document.getElementById("out"); out.hidden = false;
    document.getElementById("copy").onclick = async () => {
      const msg = document.getElementById("copied");
      try { await navigator.clipboard.writeText(text); msg.textContent = "Copied"; }
      catch { const r = document.createRange(); r.selectNodeContents(document.getElementById("out-text")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); msg.textContent = "Selected, press copy"; }
    };
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  const iform = document.getElementById("involve");
  if (iform) iform.onsubmit = e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim() || "(not given)";
    const text = `Name: ${v("i-name")}\nReach me at: ${v("i-reach")}\nWhat I do: ${v("i-who")}\nHow I might help: ${v("i-how")}\n\nMy ideas:\n${v("i-ideas")}\n\nFeedback on the site:\n${v("i-feedback")}\n\nAnything else:\n${v("i-more")}`;
    document.getElementById("out-text").textContent = text;
    const out = document.getElementById("out"); out.hidden = false;
    document.getElementById("copy").onclick = async () => {
      const msg = document.getElementById("copied");
      try { await navigator.clipboard.writeText(text); msg.textContent = "Copied"; }
      catch { const r = document.createRange(); r.selectNodeContents(document.getElementById("out-text")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); msg.textContent = "Selected, press copy"; }
    };
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  const cp = document.getElementById("copy-prompt");
  if (cp) cp.onclick = async () => { try { await navigator.clipboard.writeText(AGENT_PROMPT); cp.textContent = "Copied"; } catch { const r = document.createRange(); r.selectNodeContents(document.getElementById("agent-prompt")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); cp.textContent = "Selected, press copy"; } };
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim() || "(not given)";
    const text = `Tool: ${v("f-name")}\nLink: ${v("f-url")}\nWhat it does: ${v("f-what")}\nWho makes it: ${v("f-size")}\nScope: ${v("f-scope")}\nCategory: ${v("f-cat")}\nPrice: ${v("f-price")}\nSource: ${v("f-source")}\nImage we may use: ${v("f-img")}\nNew or update: ${v("f-upd")}\nSelf-assessment: ${v("f-self")}\nData: ${v("f-data")}\nConnection: ${v("f-rel")}`;
    document.getElementById("out-text").textContent = text;
    const out = document.getElementById("out"); out.hidden = false;
    document.getElementById("copy").onclick = async () => {
      const msg = document.getElementById("copied");
      try { await navigator.clipboard.writeText(text); msg.textContent = "Copied"; }
      catch { const r = document.createRange(); r.selectNodeContents(document.getElementById("out-text")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); msg.textContent = "Selected, press copy"; }
    };
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
}

const themeBtn = document.getElementById("theme");
const isDark = () => { const t = document.documentElement.getAttribute("data-theme"); return t ? t === "dark" : !matchMedia("(prefers-color-scheme: light)").matches; };
const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
const paintTheme = () => { themeBtn.innerHTML = isDark() ? SUN : MOON; themeBtn.title = isDark() ? "Switch to light mode" : "Switch to dark mode"; };
themeBtn.onclick = () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("tfc-theme", next); } catch (e) {}
  paintTheme();
};
matchMedia("(prefers-color-scheme: light)").addEventListener("change", paintTheme);
paintTheme();
document.addEventListener("click", e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href^='/']");
  if (!a || a.target === "_blank" || a.hasAttribute("download") || /\.[a-z0-9]+$/i.test(a.pathname) || a.origin !== location.origin) return;
  e.preventDefault();
  if (a.pathname + a.search !== location.pathname + location.search) history.pushState({}, "", a.pathname + a.search);
  render(); window.scrollTo(0, 0);
});
window.addEventListener("popstate", () => { render(); window.scrollTo(0, 0); });
document.getElementById("foot-cats").innerHTML = '<span class="label">Categories</span>' + groupedCats().flatMap(g => g.cats).map(c => `<a href="#cat-${c.id}">${esc(c.name)}</a>`).join("") + '<a href="#guides"><b>More categories</b></a>';
fixLinks(document);
render();
