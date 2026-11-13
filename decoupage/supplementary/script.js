const escapeHtml = (value) =>
  value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character],
  );

const getGlobalCaption = (section) =>
  section.match(/^\[global caption\]\s*(.+)$/im)?.[1]?.trim() ?? "None";

const parsePrompt = (prompt) => {
  const visual = prompt.match(/\[VISUAL\]([\s\S]*?)\[SPEECH\]/i)?.[1] ?? "";
  const speech = prompt.match(/\[SPEECH\]([\s\S]*?)\[SOUND\]/i)?.[1] ?? "";
  const sound = prompt.match(/\[SOUND\]([\s\S]*)$/i)?.[1] ?? "";

  const characters = [...visual.matchAll(/^\[(character\d+)\]\s*(.+)$/gim)].map((match) => ({
    id: match[1],
    description: match[2].trim(),
  }));

  const shots = [...visual.matchAll(/^\[shot\s+(\d+)\]\s*(.+)$/gim)].map((match) => ({
    number: match[1],
    caption: match[2].trim(),
  }));

  const speechEntries = [
    ...speech.matchAll(/^\[([0-9.]+)-([0-9.]+)\](?:\[(character\d+|bg)\])?\s*(.+)$/gim),
  ].map((match) => ({
    start: match[1],
    end: match[2],
    speaker: match[3] ?? null,
    text: match[4].trim(),
  }));

  return {
    visualCaption: getGlobalCaption(visual),
    characters,
    shots,
    speechCaption: getGlobalCaption(speech),
    speechEntries,
    soundCaption: getGlobalCaption(sound),
  };
};

const speakerLabel = (speaker) => {
  if (!speaker) return "No speech";
  if (speaker.toLowerCase() === "bg") return "Background";
  return speaker.replace(/character/i, "Character ");
};

const longFormGrid = document.querySelector("#long-form-grid");

if (longFormGrid && Array.isArray(window.longFormCases)) {
  longFormGrid.innerHTML = window.longFormCases
    .map((item) => {
      const parsed = parsePrompt(item.prompt);
      const characters = parsed.characters
        .map(
          (character) =>
            `<div><dt>${escapeHtml(speakerLabel(character.id))}</dt><dd>${escapeHtml(character.description)}</dd></div>`,
        )
        .join("");
      const shots = parsed.shots
        .map(
          (shot, shotIndex) => {
            const shotTime = item.shotTimes?.[shotIndex];
            return `<li><div class="shot-meta"><span class="shot-label">Shot ${escapeHtml(shot.number)}</span>${shotTime ? `<time>${escapeHtml(shotTime)}</time>` : ""}</div><p>${escapeHtml(shot.caption)}</p></li>`;
          },
        )
        .join("");
      const speech = parsed.speechEntries
        .map((entry) => {
          const isSilence = !entry.speaker || entry.text === "<NO SPEECH>";
          return `<p class="${isSilence ? "silence" : ""}"><time>${escapeHtml(entry.start)}–${escapeHtml(entry.end)}</time><strong>${escapeHtml(speakerLabel(entry.speaker))}</strong>${isSilence ? "" : `<span>${escapeHtml(entry.text)}</span>`}</p>`;
        })
        .join("");
      const shotTiming = (item.shotTimes ?? [])
        .map((range, shotIndex) => {
          const [start, end] = range.replace(/s$/i, "").split("–").map(Number);
          const duration = Number.isFinite(start) && Number.isFinite(end) ? Math.max(end - start, 0.01) : 1;
          return `<div class="shot-segment" style="--shot-duration: ${duration}" title="Shot ${shotIndex + 1} · ${escapeHtml(range)}"><span>S${shotIndex + 1}</span></div>`;
        })
        .join("");
      const shotTimingKey = (item.shotTimes ?? [])
        .map(
          (range, shotIndex) =>
            `<span><strong>S${shotIndex + 1}</strong>${escapeHtml(range)}</span>`,
        )
        .join("");

      return `
        <article class="long-form-card case-card reveal" data-case="${escapeHtml(item.slug)}">
          <header class="long-form-card-header">
            <div>
              <p class="case-index">60 seconds</p>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.subtitle)}</p>
            </div>
            <span class="case-tag">${escapeHtml(String(item.shotCount))} shots</span>
          </header>
          <div class="video-frame long-form-video">
            <video controls playsinline preload="metadata" aria-label="${escapeHtml(item.title)} 60-second generation">
              <source src="${escapeHtml(item.video)}" type="video/mp4" />
              Your browser does not support embedded MP4 video.
            </video>
            <span class="duration-badge" aria-hidden="true">01:00</span>
          </div>
          <div class="shot-timing" aria-label="Shot switching times for ${escapeHtml(item.title)}">
            <div class="shot-timing-header"><span>Shot timing</span><span>${escapeHtml(String(item.shotCount))} shots across 60 seconds</span></div>
            <div class="shot-track" aria-hidden="true">${shotTiming}</div>
            <div class="shot-time-key">${shotTimingKey}</div>
          </div>
          <div class="case-details" data-prompt-details>
            <details>
              <summary><span>Visual</span><span class="summary-hint">Global caption &amp; characters</span></summary>
              <div class="detail-body">
                <p>${escapeHtml(parsed.visualCaption)}</p>
                <dl class="character-list">${characters}</dl>
              </div>
            </details>
            <details>
              <summary><span>Shots</span><span class="summary-hint">${escapeHtml(String(item.shotCount))} timed shots</span></summary>
              <ol class="timeline detail-body">${shots}</ol>
            </details>
            <details>
              <summary><span>Speech</span><span class="summary-hint">Timed dialogue &amp; silence</span></summary>
              <div class="detail-body">
                <p class="voice-caption"><strong>Voice direction.</strong> ${escapeHtml(parsed.speechCaption)}</p>
                <div class="transcript">${speech}</div>
              </div>
            </details>
            <details>
              <summary><span>Sound</span><span class="summary-hint">Ambient audio</span></summary>
              <p class="detail-body sound-copy">${escapeHtml(parsed.soundCaption)}</p>
            </details>
          </div>
        </article>`;
    })
    .join("");
}

const contentOrder = ["long-form", "results", "comparison", "role-assignment", "controller-ablation", "abstract"];
const mainContent = document.querySelector("main");

contentOrder.forEach((sectionId) => {
  const section = document.getElementById(sectionId);
  if (mainContent && section) mainContent.append(section);
});

const detailControls = document.querySelectorAll("[data-details-action]");

detailControls.forEach((control) => {
  control.addEventListener("click", () => {
    const shouldOpen = control.dataset.detailsAction === "open";
    const section = control.closest("section");
    const scopedDetails = section?.querySelectorAll("[data-prompt-details] details") ?? [];
    scopedDetails.forEach((detail) => {
      detail.open = shouldOpen;
    });
  });
});

const mediaElements = document.querySelectorAll("video, audio");

mediaElements.forEach((media) => {
  media.addEventListener("play", () => {
    mediaElements.forEach((otherMedia) => {
      if (otherMedia !== media && !otherMedia.paused) {
        otherMedia.pause();
      }
    });
  });
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navigationLinks.forEach((link) => {
          const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", isCurrent);
          if (isCurrent) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-35% 0px -55%", threshold: 0 },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
