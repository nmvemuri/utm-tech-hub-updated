/* ============================================================
   UTM Tech Hub — UI behaviours
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  /* ---- Mobile nav toggle ---- */
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));

  /* ---- Hero AUTO-PLAY demo reel (obfusca.ai-style, no live input) ----
     The box types scripted prompts by itself and shows the assistant
     answering, then loops. To actually chat, users go to the Ask AI page. */
  const heroDemo = document.getElementById("heroDemo");
  if (heroDemo && window.UTMChat) {
    const body = document.getElementById("heroBody");
    const typed = document.getElementById("heroTyped");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const GREET =
      "👋 Hi! I'm the <strong>UTM Assistant</strong>. Ask me about WiFi, hardware, software or tech jobs.";
    const script = [
      {
        q: "My laptop won't turn on 😟",
        a: "Let's troubleshoot 🔧\n- Try a **different charger & outlet**\n- Hold the **power button 10 seconds**\n- Still stuck? Our **free repair clinic** can help.",
      },
      {
        q: "How do I start a career in tech?",
        a: "You're in the right place! 🚀\n- Join **Universal Tech Pathways** training\n- Free **resume & interview** prep\n- Direct **job placement** support",
      },
      {
        q: "I need low-cost home internet",
        a: "We've got you 📶\n- We help Austin residents enroll in **affordable internet** programs\n- Free WiFi setup at our Hwy 290 hub",
      },
      {
        q: "Wait — is this really free?",
        a: "100% free 💙 UTM is a nonprofit connecting **communities in need** to tech — support, devices and training at no cost.",
      },
    ];

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const render = window.UTMChat.render;
    let current = null; // the slide currently on screen

    const bubble = (slide, who, html) => {
      const el = document.createElement("div");
      el.className = "msg " + who;
      el.innerHTML = html;
      slide.appendChild(el);
      slide.scrollTop = slide.scrollHeight;
      return el;
    };

    async function typeInto(text) {
      typed.textContent = "";
      for (let i = 0; i < text.length; i++) {
        typed.textContent += text[i];
        await wait(28 + Math.random() * 45);
      }
    }

    // Build a fresh slide (pre-filled with the greeting) and SWIPE it in from the
    // right, sliding the previous prompt out to the left for a smooth transition.
    async function swipeInSlide() {
      const slide = document.createElement("div");
      slide.className = "demo-slide" + (current ? " enter" : "");
      slide.innerHTML = '<div class="msg bot">' + GREET + "</div>";
      body.appendChild(slide);
      if (current) {
        void slide.offsetWidth; // commit the off-screen start state…
        current.classList.add("exit"); // …then animate both at once
        slide.classList.remove("enter");
        const old = current;
        current = slide;
        await wait(560); // matches the CSS transition duration
        old.remove();
      } else {
        current = slide;
      }
      return slide;
    }

    async function runOnce(item) {
      const slide = await swipeInSlide();
      await wait(650);
      await typeInto(item.q); // faux "user" typing into the input
      await wait(420);
      typed.textContent = ""; // input clears → message sent
      bubble(slide, "user", render(item.q));
      const typing = bubble(slide, "bot typing", "<span></span><span></span><span></span>");
      await wait(1100);
      typing.remove();
      bubble(slide, "bot", render(item.a));
      await wait(3400);
    }

    if (reduce) {
      // Reduced-motion: one static exchange, no swipe.
      const slide = document.createElement("div");
      slide.className = "demo-slide";
      body.appendChild(slide);
      const item = script[0];
      bubble(slide, "bot", GREET);
      bubble(slide, "user", render(item.q));
      bubble(slide, "bot", render(item.a));
    } else {
      (async () => {
        let i = 0;
        // eslint-disable-next-line no-constant-condition
        while (true) {
          await runOnce(script[i % script.length]);
          i++;
        }
      })();
    }
  }

  /* ---- Donate amount selector ---- */
  const amounts = document.querySelectorAll(".amount");
  const custom = document.querySelector(".amount-custom");
  amounts.forEach((a) =>
    a.addEventListener("click", () => {
      amounts.forEach((x) => x.classList.remove("active"));
      a.classList.add("active");
      if (custom) custom.value = "";
    })
  );
  if (custom)
    custom.addEventListener("input", () => amounts.forEach((x) => x.classList.remove("active")));

  /* ---- Demo form handlers (no backend) ---- */
  document.querySelectorAll("form[data-demo]").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = f.querySelector("[data-note]") || f;
      const msg = document.createElement("p");
      msg.style.cssText = "color:#46e08a;font-weight:600;margin:14px 0 0;text-align:center";
      msg.textContent = f.dataset.demo;
      note.appendChild(msg);
      f.reset();
      amounts.forEach((x) => x.classList.remove("active"));
    })
  );

  /* ---- Resource Library filters ---- */
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".res-card");
  filters.forEach((f) =>
    f.addEventListener("click", () => {
      filters.forEach((x) => x.classList.remove("active"));
      f.classList.add("active");
      const cat = f.dataset.filter;
      cards.forEach((c) => {
        c.style.display = cat === "all" || c.dataset.cat === cat ? "" : "none";
      });
    })
  );
});
