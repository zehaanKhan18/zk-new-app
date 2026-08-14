/**
 * OmniStudio AI - Hackathon Toolkit & Pitch Deck Suite Controller
 */

window.HackathonStudio = {
  pitchTimeSeconds: 180, // 3 minutes default
  remainingSeconds: 180,
  timerInterval: null,
  isTimerRunning: false,

  init() {
    this.bindEvents();
    this.generateHackathonReadme("OmniStudio AI", "All-in-one AI creation suite with PPT video creator, web deployer, Canva board, & data tools.");
  },

  bindEvents() {
    const startTimerBtn = document.getElementById('hackathon-timer-start');
    const resetTimerBtn = document.getElementById('hackathon-timer-reset');
    const set3MinBtn = document.getElementById('hackathon-set-3m');
    const set5MinBtn = document.getElementById('hackathon-set-5m');
    const genReadmeBtn = document.getElementById('hackathon-gen-readme');

    if (startTimerBtn) startTimerBtn.addEventListener('click', () => this.toggleTimer());
    if (resetTimerBtn) resetTimerBtn.addEventListener('click', () => this.resetTimer());

    if (set3MinBtn) {
      set3MinBtn.addEventListener('click', () => {
        this.pitchTimeSeconds = 180;
        this.resetTimer();
        if (window.App) window.App.showToast("Set pitch timer to 3 Minutes", "info");
      });
    }

    if (set5MinBtn) {
      set5MinBtn.addEventListener('click', () => {
        this.pitchTimeSeconds = 300;
        this.resetTimer();
        if (window.App) window.App.showToast("Set pitch timer to 5 Minutes", "info");
      });
    }

    if (genReadmeBtn) {
      genReadmeBtn.addEventListener('click', () => {
        const title = document.getElementById('hackathon-project-title');
        const desc = document.getElementById('hackathon-project-desc');
        this.generateHackathonReadme(
          title ? title.value.trim() || "OmniStudio AI" : "OmniStudio AI",
          desc ? desc.value.trim() || "All-in-One AI Studio" : "All-in-One AI Studio"
        );
      });
    }
  },

  toggleTimer() {
    const btn = document.getElementById('hackathon-timer-start');
    const icon = document.getElementById('timer-start-icon');

    if (this.isTimerRunning) {
      clearInterval(this.timerInterval);
      this.isTimerRunning = false;
      if (icon) icon.className = "ri-play-fill";
      if (window.App) window.App.showToast("Pitch timer paused", "info");
    } else {
      this.isTimerRunning = true;
      if (icon) icon.className = "ri-pause-fill";
      if (window.App) window.App.showToast("Pitch timer started!", "success");

      this.timerInterval = setInterval(() => {
        if (this.remainingSeconds > 0) {
          this.remainingSeconds--;
          this.updateTimerDisplay();
        } else {
          clearInterval(this.timerInterval);
          this.isTimerRunning = false;
          if (icon) icon.className = "ri-play-fill";
          if (window.App) window.App.showToast("⏰ TIME IS UP! Great pitch!", "warning");
        }
      }, 1000);
    }
  },

  resetTimer() {
    clearInterval(this.timerInterval);
    this.isTimerRunning = false;
    this.remainingSeconds = this.pitchTimeSeconds;
    const icon = document.getElementById('timer-start-icon');
    if (icon) icon.className = "ri-play-fill";
    this.updateTimerDisplay();
  },

  updateTimerDisplay() {
    const clockEl = document.getElementById('pitch-timer-clock');
    if (!clockEl) return;

    const mins = Math.floor(this.remainingSeconds / 60);
    const secs = this.remainingSeconds % 60;
    clockEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  },

  generateHackathonReadme(title, desc) {
    const readmeBox = document.getElementById('hackathon-readme-box');
    if (!readmeBox) return;

    const readmeContent = `# 🏆 ${title}

> ${desc}

![License](https://img.shields.io/badge/License-MIT-purple.svg) ![Build](https://img.shields.io/badge/Build-Passing-emerald.svg) ![Hackathon Ready](https://img.shields.io/badge/Hackathon-Winner-gold.svg)

---

## 🚀 Key Features & Judging Highlights
- **🎬 AI Animated Presentation & Video Creator**: Instant keyframe animated slides with video playback timeline.
- **⚡ AI Web Builder & 1-Click Deployment**: Code editor, live sandbox execution, & SSL cloud edge deployment pipeline.
- **🎨 Canva-Grade Graphic Canvas**: Drag-and-drop vector shapes, layers, and PNG export.
- **📊 HTML Data Sheets & Analytics**: Interactive editable spreadsheet tables & CSV exporter.
- **🌐 Neural Translator**: Instant translation into 12+ global languages with speech audio.

---

## 🛠️ Tech Stack & Architecture
- **Frontend**: HTML5, CSS3 Glassmorphism, Vanilla JS
- **Canvas & Rendering Engine**: HTML5 Canvas 2D Context API, Web Animation API
- **Sandbox Container**: Sandboxed \`<iframe>\` DOM Compiler & Virtual Cloud Deployment Pipeline

---

## ⚡ Quick Start
\`\`\`bash
# Open directly in browser
open index.html
\`\`\`

---

## 📜 Devpost / Devfolio Submission Pitch Script
1. **The Problem**: Creators waste hours toggling between slide apps, code editors, and design tools.
2. **Our Solution**: ${title} unifies slide-video creation, web development, data sheets, and graphics into ONE instant AI workplace.
`;

    readmeBox.textContent = readmeContent;
    if (window.App) window.App.showToast("Generated Hackathon README & Pitch script!", "success");
  },

  generateHackathonPitchDeck() {
    if (window.PPTStudio) {
      window.PPTStudio.generateDeck("Hackathon Winner Pitch Deck: Problem, Solution, Demo, Market & Impact");
      window.App.switchTab('video-ppt');
      if (window.App) window.App.showToast("Generated 5-Slide Hackathon Pitch Deck!", "success");
    }
  }
};
