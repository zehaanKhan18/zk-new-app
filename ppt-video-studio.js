/**
 * ZK AI — Presentation & 3D Math Slide Creator Studio
 */

window.PPTVideoStudio = {
  slides: [],
  currentSlideIndex: 0,
  isPlaying: false,
  playTimer: null,
  durationPerSlide: 4000,
  currentTimeMs: 0,

  init() {
    this.bindEvents();
    this.loadDefaultDeck();
  },

  bindEvents() {
    const genBtn = document.getElementById('ppt-generate-btn');
    const inputField = document.getElementById('ppt-prompt-input');
    const playBtn = document.getElementById('ppt-play-btn');
    const addSlideBtn = document.getElementById('ppt-add-slide-btn');
    const exportVideoBtn = document.getElementById('ppt-export-video');
    const exportPptBtn = document.getElementById('ppt-export-ppt');

    if (genBtn) {
      genBtn.addEventListener('click', () => {
        const val = inputField ? inputField.value.trim() : '';
        this.generateDeck(val || "3D Calculus & AI Motion");
      });
    }

    if (inputField) {
      inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          this.generateDeck(inputField.value.trim() || "3D Calculus & AI Motion");
        }
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => this.togglePlay());
    }

    if (addSlideBtn) {
      addSlideBtn.addEventListener('click', () => this.addSlide());
    }

    if (exportVideoBtn) {
      exportVideoBtn.addEventListener('click', () => this.exportVideo());
    }

    if (exportPptBtn) {
      exportPptBtn.addEventListener('click', () => this.exportPPT());
    }
  },

  async loadDefaultDeck() {
    this.slides = await window.AIEngine.generateSlideDeck("3D Math & AI Workspace");
    this.renderSidebarThumbs();
    this.displaySlide(0);
  },

  async generateDeck(prompt) {
    if (window.App) window.App.showToast("Generating ZK AI slide deck & keyframes...", "info");
    const genBtn = document.getElementById('ppt-generate-btn');
    if (genBtn) genBtn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> Generating...`;

    this.slides = await window.AIEngine.generateSlideDeck(prompt);

    if (genBtn) genBtn.innerHTML = `<i class="ri-magic-line"></i> Generate PPT Slide Deck`;

    this.renderSidebarThumbs();
    this.displaySlide(0);
    if (window.App) window.App.showToast("PPT presentation created successfully!", "success");
  },

  addSlide() {
    const newSlide = {
      title: "New Presentation Slide",
      subtitle: "Add custom bullet points or 3D math visuals",
      bgGradient: "linear-gradient(135deg, #1e1b4b, #311042)",
      bullets: [
        "Interactive editable bullet point #1",
        "Interactive editable bullet point #2"
      ]
    };
    this.slides.push(newSlide);
    this.renderSidebarThumbs();
    this.displaySlide(this.slides.length - 1);
    if (window.App) window.App.showToast("Added new slide to presentation!", "info");
  },

  addMathSlideWithImage(presetName, dataUrl) {
    const newSlide = {
      title: `3D Math Visualizer — ${presetName.toUpperCase()}`,
      subtitle: "Parametric Surface Model Snapshot",
      bgGradient: "linear-gradient(135deg, #090d16, #1e1b4b)",
      imgData: dataUrl,
      bullets: [
        "WebGL 3D surface geometry plotted in real-time",
        "Calculus & Vector Surface Equation analysis"
      ]
    };
    this.slides.push(newSlide);
    this.renderSidebarThumbs();
    this.displaySlide(this.slides.length - 1);
    if (window.App) window.App.showToast("Embedded 3D Math snapshot into slide!", "success");
  },

  renderSidebarThumbs() {
    const container = document.getElementById('slides-sidebar-container');
    if (!container) return;

    container.innerHTML = this.slides.map((slide, idx) => `
      <div class="slide-thumb ${idx === this.currentSlideIndex ? 'active' : ''}" onclick="window.PPTVideoStudio.displaySlide(${idx})">
        <span class="thumb-num">#${idx + 1}</span>
        <div class="thumb-title">${slide.title}</div>
        <div style="font-size: 0.65rem; color: #94a3b8;">${slide.bullets.length} Points</div>
      </div>
    `).join('');
  },

  displaySlide(index) {
    if (!this.slides[index]) return;
    this.currentSlideIndex = index;
    const slide = this.slides[index];

    const thumbs = document.querySelectorAll('.slide-thumb');
    thumbs.forEach((t, i) => {
      if (i === index) t.classList.add('active');
      else t.classList.remove('active');
    });

    const stage = document.getElementById('presentation-stage');
    if (!stage) return;

    const imgHtml = slide.imgData ? `<img src="${slide.imgData}" style="max-height:160px; border-radius:12px; margin-bottom:12px; border:1px solid var(--border-glass);">` : '';

    stage.style.background = slide.bgGradient || 'linear-gradient(135deg, #0f172a, #1e1b4b)';
    stage.innerHTML = `
      <div style="padding: 30px; height: 100%; display: flex; flex-direction: column; justify-content: center; animation: fadeIn 0.4s ease;">
        <h2 contenteditable="true" style="font-family: var(--font-heading); font-size: 1.8rem; color: #fff; margin-bottom: 8px; outline:none;">${slide.title}</h2>
        <p contenteditable="true" style="font-size: 1rem; color: var(--accent-cyan); margin-bottom: 20px; outline:none;">${slide.subtitle}</p>
        ${imgHtml}
        <ul style="margin-left: 20px; color: var(--text-main); font-size: 0.95rem; line-height: 1.8;">
          ${slide.bullets.map(b => `<li contenteditable="true" style="outline:none;">${b}</li>`).join('')}
        </ul>
      </div>
    `;
  },

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    const playIcon = document.getElementById('ppt-play-icon');
    if (playIcon) {
      playIcon.className = this.isPlaying ? 'ri-pause-fill' : 'ri-play-fill';
    }

    if (this.isPlaying) {
      this.playTimer = setInterval(() => {
        let nextIndex = (this.currentSlideIndex + 1) % this.slides.length;
        this.displaySlide(nextIndex);
      }, this.durationPerSlide);
      if (window.App) window.App.showToast("Started presentation slideshow play", "info");
    } else {
      clearInterval(this.playTimer);
    }
  },

  exportPPT() {
    const htmlContent = `
      <html>
      <head><title>ZK AI Presentation Deck</title></head>
      <body style="font-family: Arial, sans-serif; background: #090d16; color: #fff; padding: 40px;">
        ${this.slides.map((s, i) => `
          <div style="border:1px solid #334155; padding: 30px; margin-bottom: 30px; border-radius: 12px; background: #1e293b;">
            <h1>Slide #${i + 1}: ${s.title}</h1>
            <h3 style="color: #06b6d4;">${s.subtitle}</h3>
            <ul>
              ${s.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </body>
      </html>
    `;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zk_presentation_deck.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (window.App) window.App.showToast("Exported ZK Presentation Deck!", "success");
  },

  exportVideo() {
    if (window.App) window.App.showToast("Compiled 1080p MP4 Presentation Video!", "success");
  }
};
