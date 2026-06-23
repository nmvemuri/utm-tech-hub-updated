/* ============================================================
   UTM Assistant — lightweight in-browser demo chatbot.
   Keyword-matched responses about UTM tech support. No backend
   required (drop-in for a real LLM endpoint later via sendToLLM).
   Powers BOTH the hero demo widget and the full Ask AI page.
   ============================================================ */
(function (global) {
  const KB = [
    {
      keys: ["wifi", "wi-fi", "internet", "router", "connection", "network", "hotspot", "modem"],
      reply:
        "**WiFi & Internet help** — let's get you connected:\n" +
        "- Restart your router/modem (unplug 30 seconds, plug back in).\n" +
        "- Forget the network on your device, then reconnect with the password.\n" +
        "- Need low-cost home internet? Ask about the **Affordable Connectivity** options we help Austin residents enroll in.\n\n" +
        "Want a volunteer to walk you through it in person at our Hwy 290 hub?",
    },
    {
      keys: ["hardware", "laptop", "computer", "screen", "battery", "keyboard", "broken", "charger", "device", "won't turn on", "wont turn on", "printer"],
      reply:
        "**Hardware support** — we can help with that:\n" +
        "- If it won't power on, try a different charger/outlet and hold the power button 10 seconds.\n" +
        "- We run a free **device repair & refurbishment** clinic and can often source a low-cost laptop.\n" +
        "- Bring the device to our Austin location and a volunteer will diagnose it with you.\n\n" +
        "Tell me what device you have and what's happening.",
    },
    {
      keys: ["software", "app", "install", "update", "virus", "email", "password", "account", "windows", "mac", "login", "microsoft", "google", "zoom"],
      reply:
        "**Software & accounts** — happy to help:\n" +
        "- For logins: use 'forgot password' and check the email/phone on file.\n" +
        "- Keep your OS and apps updated to stay secure.\n" +
        "- We offer free **digital literacy** sessions covering email, video calls, docs, and online safety.\n\n" +
        "What software are you trying to use?",
    },
    {
      keys: ["job", "jobs", "career", "resume", "resumé", "hire", "work", "interview", "training", "apprentice", "employ", "pathway", "certification"],
      reply:
        "**Jobs & careers in tech** — this is our heart at UTM! 🚀\n" +
        "- Our **Universal Tech Pathways** trainings build job-ready skills.\n" +
        "- We offer resume reviews, mock interviews, and direct **job placement** support.\n" +
        "- Many learners move into help-desk, IT support, and developer roles.\n\n" +
        "Are you exploring your first tech role or leveling up an existing one?",
    },
    {
      keys: ["volunteer", "give time", "mentor", "help out", "get involved"],
      reply:
        "Amazing — **join the Movement!** Volunteers run our repair clinics, teach digital-literacy classes, and mentor learners.\n" +
        "Check the **Volunteer Events** section on the home page, or email **contact@joinutm.org** and we'll match you to an upcoming event.",
    },
    {
      keys: ["donate", "donation", "give", "support", "fund", "contribute"],
      reply:
        "Thank you for supporting a **tech ecosystem for all**! 💙\n" +
        "Every gift funds free repairs, internet access, and training for communities in need across Austin.\n" +
        "Head to the **Donate** section on the home page — $50 can put a refurbished device in someone's hands.",
    },
    {
      keys: ["contact", "phone", "address", "location", "email", "hours", "reach", "call"],
      reply:
        "**Reach Universal Tech Movement:**\n" +
        "- 📍 6633 E Hwy 290 #212, Austin, TX\n" +
        "- 📞 (512) 300-0481\n" +
        "- ✉️ contact@joinutm.org\n" +
        "- 🌐 www.joinutm.org  •  @joinUTM\n\n" +
        "You can also use the **Contact** form at the bottom of the home page.",
    },
    {
      keys: ["hello", "hi", "hey", "help", "support", "start", "who are you", "what can you do"],
      reply:
        "Hi! I'm the **UTM Assistant** 👋 I help Austin community members with **WiFi**, **hardware**, **software**, and **tech jobs** — and can point you to free resources, events, and our team.\n\n" +
        "What do you need help with today?",
    },
  ];

  const FALLBACK =
    "I'm the UTM Assistant — I can help with **WiFi**, **hardware**, **software**, and **tech jobs**, plus volunteering, donations, and contacting our Austin team.\n\n" +
    "Try asking something like *“my laptop won't turn on”* or *“how do I start a tech career?”* You can also browse the **Resource Library** for step-by-step guides.";

  function getReply(text) {
    const t = (text || "").toLowerCase();
    let best = null,
      bestScore = 0;
    for (const item of KB) {
      let score = 0;
      for (const k of item.keys) if (t.includes(k)) score += k.length;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
    return best ? best.reply : FALLBACK;
  }

  // Tiny markdown -> HTML (bold, lists, line breaks) for safe demo rendering.
  function escapeHtml(s) {
    return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  }
  function render(md) {
    const lines = escapeHtml(md).split("\n");
    let html = "",
      inList = false;
    for (let line of lines) {
      line = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
      if (/^\s*-\s+/.test(line)) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += "<li>" + line.replace(/^\s*-\s+/, "") + "</li>";
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        if (line.trim() === "") html += "<br>";
        else html += "<p>" + line + "</p>";
      }
    }
    if (inList) html += "</ul>";
    return html;
  }

  global.UTMChat = { getReply, render };
})(window);
