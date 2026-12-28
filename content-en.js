// ============================================================
//  ENGLISH CONTENT for sub pages — mirrors content.js (Vietnamese).
//  Formatting: **bold**   `code / path`
//  Donation details (account numbers, QR, links) are read from content.js;
//  here only the method names and notes are translated.
// ============================================================
window.CONTENT_EN = {
  // ---------------- ABOUT ----------------
  about: {
    eyebrow: "About",
    title: "Small tools that take the repetition out of design work",
    lead:
      "QuickForm shares plugins, apps and AI skills for designers and content creators. Every tool starts from a real, repetitive task in day-to-day work, and is shared with the community for free.",
    story: [
      "Anyone who has done design for a while knows the tasks you repeat hundreds of times a week: copying effects from one layer to another, renaming artboards one by one, typing names onto name cards, building a lunar calendar for Tết… Each one is small, but together they add up to hours of manual work.",
      "QuickForm started from exactly those tasks. When something gets repeated often enough, it becomes a tool: one click instead of ten. Tools that hold up in real work get packaged, documented in plain language and published here.",
      "Everything is free. If a tool gets you home a little earlier, that's enough.",
    ],
    values: [
      { icon: "bolt", title: "Fewer steps", text: "Each tool solves one specific job in a few clicks or a single shortcut." },
      { icon: "gift", title: "Free", text: "No fees, no account. Download, install and start working." },
      { icon: "chat", title: "Made in Vietnam", text: "Built by a Vietnamese designer, with guides in Vietnamese and English." },
      { icon: "shield", title: "Runs on your machine", text: "Tools run inside your Adobe app and never send your design files anywhere." },
    ],
    process: [
      { title: "Spot the repetition", text: "Note the tasks that eat time in real projects." },
      { title: "Build the tool", text: "Write it as a UXP plugin, CEP panel or script for the right app." },
      { title: "Use it for real", text: "Run it on everyday working files and fix it until it's solid." },
      { title: "Share it", text: "Package an installer, write a guide and publish it here." },
    ],
    roadmap: [
      { status: "In progress", active: true, title: "NTD Panel for After Effects", text: "Common editing actions gathered into one panel." },
      { status: "In progress", active: true, title: "VidNote", text: "Leave notes and feedback directly on video, pinned to timecodes." },
      { status: "Idea", title: "FrameNote · SoundNote", text: "Feedback on images and audio, the same way VidNote works for video." },
      { status: "Idea", title: "FlowBoard", text: "A progress board for creative projects." },
    ],
    cta: "Found a bug, or have a repetitive task you'd love to automate? Tell QuickForm. It might become the next tool.",
  },

  // ---------------- INSTALL GUIDE ----------------
  install: {
    title: "Installation guide",
    lead: "QuickForm tools come in 4 types, and each installs a little differently. Check the tool's type on its detail page (UXP Plugin, CEP Panel, ScriptUI Panel or Windows app), then follow the matching section below.",
    before: [
      "Most installers are for **Windows 10/11**. Tools with a **Mac** version show an extra **Download for Mac** button on their page.",
      "**Fully close the Adobe app** before installing, and reopen it afterwards.",
      "Only download installers from this site. If your computer says a file isn't safe, see **Security warnings when installing** below.",
    ],
    security: {
      title: "Security warnings when installing",
      pics: ["Windows blocks extracting: tick Unblock", "Mac blocks the installer: click Open Anyway", "Windows blocks an .exe: click More info, then Run anyway", "Windows asks before opening the .bat: click Run"],
      lead: "QuickForm files don't have a paid certificate, so your computer may warn you. Only follow these steps for files you downloaded from this site.",
      win: [
        "**Edge blocks the file:** press **Ctrl+J**, click **⋯** next to the file → **Keep** → **Show more** → **Keep anyway**.",
        "**Your browser says the file is dangerous or has a virus:** stop and don't open it. Send a screenshot through the Contact page.",
        "**Windows blocks extracting:** right-click the .zip → **Properties** → tick **Unblock** → **OK**, then extract again.",
        "**An .exe shows the blue \"Windows protected your PC\" window:** click **More info** → **Run anyway**. Only apps that come as an .exe show this, such as CapCut Packer and QF Việt Hóa Font.",
        "**The .bat file shows \"Open File - Security Warning\":** click **Run**. PCs with Smart App Control turned on block .bat files completely; in that case, copy the folder by hand.",
        "**Your antivirus deletes or quarantines the file:** don't turn your antivirus off. Send a screenshot of the warning through the Contact page so it can be checked.",
      ],
      mac: [
        "**macOS 15 or later:** open the installer once and click **Done**. Go to **System Settings → Privacy & Security**, scroll down, click **Open Anyway** and enter your Mac password.",
        "**macOS 14 or earlier:** right-click the installer → **Open** → **Open**.",
        "**No Open Anyway button:** open the installer once more, then go back to Privacy & Security.",
      ],
    },
    manualCopy: {
      title: "Can't run the .bat file? Copy the folder by hand",
      steps: [
        "Close your Adobe app. Right-click the downloaded .zip → **Extract All**.",
        "Press **Windows + R**, paste `%APPDATA%\\Adobe` and press Enter. Open the `CEP` folder, then `extensions`. Create any missing folder with exactly that name.",
        "Copy the whole panel folder into `extensions`. Delete an older folder with the same name first.",
        "Open Photoshop / Illustrator → **Window → Extensions** (newer versions: **Window → Extensions (Legacy)**) → choose the panel.",
      ],
    },
    types: [
      {
        id: "uxp",
        name: "UXP Plugin",
        apps: ["ps"],
        summary: "Photoshop's modern plugin format. Opened from the **Plugins** menu.",
        steps: [
          "Unzip the downloaded .zip file.",
          "Right-click `CAI_DAT.bat` → **Run as administrator** and wait for it to finish.",
          "Open Photoshop → **Plugins** menu → choose the tool to open its panel.",
          "Set up keyboard shortcuts (if the tool has them) following the included `HUONG_DAN.txt`.",
        ],
        note: "Some plugins need a specific Photoshop version (for example Simple Copy Tool needs Photoshop Beta 27.x). Check Requirements on the detail page.",
        uninstall: "Run the installer again and choose uninstall, or delete the plugin folder the installer copied, then restart Photoshop.",
      },
      {
        id: "cep",
        name: "CEP Panel",
        apps: ["ps", "ai"],
        summary: "Panels opened from **Window → Extensions** in Photoshop / Illustrator.",
        steps: [
          "Close your Adobe app. Right-click the downloaded .zip → **Extract All**.",
          "Open the extracted folder and double-click `CAI DAT - bam dup vao day.bat`. Wait for **DA CAI XONG!** (installed).",
          "Open Photoshop / Illustrator → **Window → Extensions** (newer versions: **Window → Extensions (Legacy)**) → choose the panel.",
        ],
        note: "Don't edit, add or rename any file inside the panel folder. That breaks its signature and the app may not open the panel. Mac versions have their own steps on each tool's page.",
        uninstall: "Delete the panel's folder from the `CEP\\extensions` folder above, then restart the app.",
      },
      {
        id: "scriptui",
        name: "ScriptUI Panel",
        apps: ["ae"],
        summary: "Panel scripts for After Effects, opened from the **Window** menu.",
        steps: [
          "Copy the `.jsx` / `.jsxbin` file to `C:\\Program Files\\Adobe\\Adobe After Effects <version>\\Support Files\\Scripts\\ScriptUI Panels`.",
          "Open After Effects → **Edit → Preferences → Scripting & Expressions** → enable **Allow Scripts to Write Files and Access Network**.",
          "Restart After Effects → **Window** menu → choose the panel at the bottom of the list.",
        ],
        note: "The panel can be docked into the workspace like any other After Effects panel.",
        uninstall: "Delete the script file from the ScriptUI Panels folder above.",
      },
      {
        id: "app",
        name: "Windows app",
        apps: ["cc"],
        summary: "Standalone Windows software that doesn't run inside Photoshop or Illustrator.",
        steps: [
          "Right-click the downloaded .zip → **Extract All**.",
          "Open the extracted folder and double-click the **.exe** file.",
          "If Windows shows a blue window, click **More info** → **Run anyway**. Only do this with files downloaded from this site.",
        ],
        note: "Don't run the .exe from inside the unextracted .zip.",
        uninstall: "Delete the .exe file, unless the app's page says otherwise.",
      },
    ],
    troubleshoot: [
      { q: "The panel doesn't show up in Window → Extensions", a: "Check that the panel folder sits directly inside `%APPDATA%\\Adobe\\CEP\\extensions`, not inside an extra folder. Fully close the app, then reopen it." },
      { q: "The panel opens but is completely blank", a: "Close the panel and restart the app. If it's still blank, check your app version against Requirements, then send a screenshot via the Contact page." },
      { q: "The plugin isn't in the Plugins menu (Photoshop)", a: "Make sure the installer ran as administrator and that Photoshop matches the required version. Restart Photoshop after installing." },
      { q: "The keyboard shortcut doesn't work", a: "Another program may already use that shortcut. Review the included shortcut guide, or switch to a different combination." },
      { q: "My antivirus blocks the installer", a: "Our installers aren't code-signed, so they're sometimes flagged. Don't turn your antivirus off. Follow **Security warnings when installing** above." },
    ],
    update: "When a new version is out (see the **Changelog**), download the new installer and install over the old one. Saved settings are usually kept.",
  },

  // ---------------- FAQ ----------------
  faq: {
    title: "Frequently asked questions",
    lead: "Can't find what you need? Send your question via the Contact page.",
    groups: [
      {
        name: "General",
        items: [
          { q: "Are the tools really free?", a: "Yes. Every tool on this site is free, with no account and no hidden paid tier." },
          { q: "Can I use them for commercial work?", a: "Yes. You can use the tools to create work for yourself or for clients. Just please don't resell or re-host the installers elsewhere (see Terms)." },
          { q: "Who makes these tools?", a: "QuickForm is a personal project. Every tool is built and used in real design work before it's shared. More on the About page." },
        ],
      },
      {
        name: "Installation & compatibility",
        items: [
          { q: "Does it run on macOS?", a: "Auto Fill Name v3 has a Mac version. The other tools are Windows only for now." },
          { q: "Which Adobe version do I need?", a: "Each tool lists it under Requirements on its detail page. Most CEP panels run on CC 2019 and later; UXP plugins may need a recent Photoshop." },
          { q: "What's the difference between UXP Plugin, CEP Panel and ScriptUI?", a: "They're 3 ways Adobe lets you extend its apps. They install differently and open from different menus. See the Install guide for details." },
          { q: "How do I update to a new version?", a: "Download the new installer from the detail page and install over the old version. Changes are listed in the Changelog." },
        ],
      },
      {
        name: "Safety & data",
        items: [
          { q: "Do the tools send my design files anywhere?", a: "No. The tools run inside your Adobe app on your computer and only work with the file you have open." },
          { q: "Why does Windows or my antivirus show a warning?", a: "QuickForm installers don't have a paid code-signing certificate, so they can be flagged. Only download from this site, and get in touch first if you're unsure." },
          { q: "What does the .bat file in the .zip do?", a: "It copies the plugin folder into `%APPDATA%\\Adobe\\CEP\\extensions` and replaces that plugin's older copy. It needs no admin rights and changes nothing else. You can open it in Notepad to read it, or copy the folder by hand." },
        ],
      },
      {
        name: "Support",
        items: [
          { q: "Where do I report a bug?", a: "On the Contact page. Include the tool name, version, your Adobe app and a screenshot of the error so it can be fixed faster." },
          { q: "Can I suggest a new tool?", a: "Absolutely. Describe the task you keep doing by hand, as specifically as you can. Many tools here started from suggestions like that." },
        ],
      },
    ],
  },

  // ---------------- CONTACT ----------------
  contact: {
    title: "Contact",
    lead: "Bug reports, feedback or ideas for new tools: pick whichever channel suits you. Messages with complete details get answered faster.",
    channelNote: {
      Facebook: "Direct messages and new tool announcements.",
      Zalo: "The quickest way to report a bug or send a screenshot.",
      TikTok: "Demo videos and usage tips.",
      GitHub: "Release downloads and technical bug reports.",
    },
    bugTemplate: [
      "Tool name and version (e.g. Simple Copy Tool v2.1)",
      "Adobe app and version (e.g. Photoshop Beta 27.2)",
      "Operating system (e.g. Windows 11)",
      "The steps that lead to the error",
      "A screenshot or screen recording of the error",
    ],
    ideaTips: [
      "What are you doing by hand, and how often?",
      "In which app (Photoshop, Illustrator, After Effects…)?",
      "What should the result look like? Attach a sample file if you can.",
    ],
  },

  // ---------------- DONATE ----------------
  donate: {
    eyebrow: "Donate",
    title: "Support the developer",
    lead:
      "Every tool on QuickForm is free and always will be. If a tool saves you time, buying a coffee helps make time for new tools, bug fixes and updates for new Adobe versions.",
    uses: [
      { icon: "bolt", title: "New tools", text: "More time to turn repetitive tasks into the next tool." },
      { icon: "shield", title: "Maintenance & fixes", text: "Updates for new Adobe releases and fixes for reported bugs." },
      { icon: "chat", title: "Guides", text: "Videos and written guides for every tool." },
    ],
    methods: [
      { name: "Bank transfer (Vietnam)", note: "Scan the VietQR code with any Vietnamese banking app." },
      { name: "MoMo wallet", note: "Scan the code or send to the phone number." },
      { name: "PayPal / international", note: "For supporters outside Vietnam." },
    ],
    other: [
      "**Share** this site with friends and colleagues who design.",
      "**Follow** on Facebook / TikTok to hear about new tools.",
      "**Report bugs and send feedback** via the Contact page to make the tools better for everyone.",
    ],
    thanks: "Thank you for your support! Every contribution, however small, really matters.",
  },

  // ---------------- TERMS & PRIVACY ----------------
  terms: {
    title: "Terms & privacy",
    updated: "12/2026",
    sections: [
      {
        h: "License to use",
        p: [
          "You may download and use the tools on this site for free, for personal and professional purposes, including commercial work (creating products for yourself or for clients).",
          "Do not resell, re-host or redistribute the installers elsewhere without permission. Please share a link to this site instead of sharing the files.",
        ],
      },
      {
        h: "No warranty",
        p: [
          "The tools are provided as is, free of charge. Although they're tested in real work, there's no guarantee they will work correctly in every situation.",
          "Save your work before running a tool on important files. QuickForm is not responsible for any data loss arising from use of the tools.",
        ],
      },
      {
        h: "Trademarks",
        p: [
          "Adobe, Photoshop, Illustrator and After Effects are trademarks of Adobe Inc. Windows is a trademark of Microsoft. CapCut is a trademark of its respective owner. QuickForm is an independent project, not affiliated with or endorsed by these companies. The Ps / Ai / Ae marks and the CapCut and Windows logos on this site only indicate which app a tool runs in.",
        ],
      },
      {
        h: "Privacy",
        p: [
          "This site has no account sign-up, no forms that collect information, and no advertising cookies.",
          "The site uses Cloudflare Web Analytics to count page views and download clicks. The figures are aggregate only (pages viewed, referring site, country, browser and device type). It doesn't use cookies and isn't used to identify you.",
          "The site only stores a few small settings in your own browser (for example, your language choice and whether you've seen the intro animation). Fonts are loaded from Google Fonts; the hosting provider may keep basic access logs (IP address, time) under its own policy.",
          "The tools run on your computer and don't send your design files anywhere.",
        ],
      },
      {
        h: "Changes",
        p: ["These terms may be updated as the site changes. The date of the last update is shown at the top of this page."],
      },
    ],
  },
};
