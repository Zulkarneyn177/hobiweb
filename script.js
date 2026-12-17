(() => {
  "use strict";

  document.documentElement.classList.add("js");

  /* =========================================================
     AYARLAR
     WhatsApp numarasını buradan değiştir.
     Format: ülke kodu + numara, boşluk ve + olmadan.
     Örnek: 905551112233
     ========================================================= */
  const CONFIG = {
    whatsappNumber: "905512037627",
    defaultMessage: "Merhaba, web sitesi tasarımı hakkında bilgi almak istiyorum."
  };

  const waLinks = document.querySelectorAll("[data-whatsapp]");

  const waHref = (message = CONFIG.defaultMessage) =>
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  waLinks.forEach((link) => {
    const message = link.dataset.waMessage || CONFIG.defaultMessage;
    link.href = waHref(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  /* Yıl */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Başlık arka planı */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Kaydırınca görünür olma animasyonu */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Örnek önizleme penceresi */
  const dialog = document.getElementById("exampleDialog");
  const dialogPreview = document.getElementById("dialogPreview");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogDesc = document.getElementById("dialogDesc");
  const dialogTags = document.getElementById("dialogTags");
  const dialogWa = document.getElementById("dialogWa");
  const closeButton = dialog ? dialog.querySelector(".dialog-close") : null;
  const cards = document.querySelectorAll(".example-card");
  let lastFocused = null;

  const openExample = (card) => {
    if (!dialog || !dialogPreview || !dialogTitle || !dialogDesc || !dialogTags || !dialogWa) {
      return;
    }

    lastFocused = document.activeElement;

    const mock = card.querySelector(".mock");
    dialogPreview.innerHTML = "";
    dialogPreview.dataset.theme = card.dataset.theme || "";
    if (mock) dialogPreview.appendChild(mock.cloneNode(true));

    dialogTitle.textContent = card.dataset.title || "Site Örneği";
    dialogDesc.textContent = card.dataset.desc || "";

    dialogTags.innerHTML = "";
    (card.dataset.tags || "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
      .forEach((tag) => {
        const li = document.createElement("li");
        li.textContent = tag;
        dialogTags.appendChild(li);
      });

    const message = `Merhaba, "${card.dataset.title || "site"}" örneğine benzer bir site istiyorum.`;
    dialogWa.dataset.waMessage = message;
    dialogWa.href = waHref(message);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    document.body.classList.add("dialog-open");
  };

  const closeDialog = () => {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      document.body.classList.remove("dialog-open");
    }
  };

  if (dialog) {
    dialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog();
    });

    if (closeButton) closeButton.addEventListener("click", closeDialog);
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => openExample(card));
  });
})();
