/**
 * ZK AI — Canva-Style Interactive Graphic Design Studio with AI Prompt Generator
 */

window.CanvaStudio = {
  canvas: null,
  ctx: null,
  elements: [],
  selectedId: null,
  isDragging: false,
  dragOffset: { x: 0, y: 0 },
  currentColor: "#ec4899",

  init() {
    this.canvas = document.getElementById('graphic-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = 750;
    this.canvas.height = 420;

    this.bindEvents();
    this.loadTemplate('cyberpunk');
    this.render();
  },

  bindEvents() {
    this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
    this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.canvas.addEventListener('mouseup', () => this.handleMouseUp());

    // Color picker
    const colorPicker = document.getElementById('canva-color-picker');
    if (colorPicker) {
      colorPicker.addEventListener('input', (e) => {
        this.currentColor = e.target.value;
        if (this.selectedId !== null) {
          const el = this.elements.find(item => item.id === this.selectedId);
          if (el) {
            el.color = this.currentColor;
            this.render();
          }
        }
      });
    }

    // AI Prompt Button
    const genPromptBtn = document.getElementById('canva-gen-prompt-btn');
    if (genPromptBtn) {
      genPromptBtn.addEventListener('click', () => {
        const input = document.getElementById('canva-prompt-input');
        const promptText = input ? input.value : 'Cyberpunk Banner';
        this.generateGraphicFromPrompt(promptText);
      });
    }

    // Tool Buttons
    const addTextBtn = document.getElementById('canva-add-text');
    const addRectBtn = document.getElementById('canva-add-rect');
    const addCircleBtn = document.getElementById('canva-add-circle');
    const addStarBtn = document.getElementById('canva-add-star');
    const exportBtn = document.getElementById('canva-export-btn');
    const clearBtn = document.getElementById('canva-clear-btn');

    if (addTextBtn) addTextBtn.addEventListener('click', () => this.addText("New Graphic Label"));
    if (addRectBtn) addRectBtn.addEventListener('click', () => this.addRect());
    if (addCircleBtn) addCircleBtn.addEventListener('click', () => this.addCircle());
    if (addStarBtn) addStarBtn.addEventListener('click', () => this.addStarBadge());
    if (exportBtn) exportBtn.addEventListener('click', () => this.exportImage());
    if (clearBtn) clearBtn.addEventListener('click', () => this.clearCanvas());
  },

  generateGraphicFromPrompt(promptText) {
    const topic = (promptText || 'Graphic Banner').toLowerCase();
    this.elements = [];

    let bgGradColor1 = '#1e1b4b';
    let bgGradColor2 = '#311042';
    let accentColor = '#ec4899';
    let mainTitle = 'ZK AI DESIGN STUDIO';
    let subtitle = 'Prompt-Driven Graphic Creation';

    if (topic.includes('cyberpunk') || topic.includes('tech') || topic.includes('game')) {
      bgGradColor1 = '#090d16';
      bgGradColor2 = '#1e1b4b';
      accentColor = '#06b6d4';
      mainTitle = 'NEON CYBERPUNK 2026';
      subtitle = 'Next-Gen Game & Tech SaaS Banner';
    } else if (topic.includes('sale') || topic.includes('poster') || topic.includes('promo')) {
      bgGradColor1 = '#311042';
      bgGradColor2 = '#831843';
      accentColor = '#f59e0b';
      mainTitle = 'MEGA TECH LAUNCH';
      subtitle = '50% Off Lifetime AI Access';
    }

    // Background Card
    this.elements.push({
      id: 1,
      type: 'rect',
      x: 20,
      y: 20,
      w: 710,
      h: 380,
      color: bgGradColor1,
      radius: 20
    });

    // Accent Banner Card
    this.elements.push({
      id: 2,
      type: 'rect',
      x: 50,
      y: 50,
      w: 650,
      h: 320,
      color: bgGradColor2,
      radius: 16
    });

    // Main Title
    this.elements.push({
      id: 3,
      type: 'text',
      x: 90,
      y: 160,
      text: mainTitle,
      fontSize: 36,
      fontFamily: 'Outfit',
      color: '#ffffff'
    });

    // Subtitle
    this.elements.push({
      id: 4,
      type: 'text',
      x: 90,
      y: 220,
      text: subtitle,
      fontSize: 20,
      fontFamily: 'Inter',
      color: accentColor
    });

    // Badge Circle
    this.elements.push({
      id: 5,
      type: 'circle',
      x: 600,
      y: 200,
      radius: 60,
      color: accentColor
    });

    // Badge Text
    this.elements.push({
      id: 6,
      type: 'text',
      x: 565,
      y: 205,
      text: '★ ZK AI',
      fontSize: 18,
      fontFamily: 'Outfit',
      color: '#ffffff'
    });

    this.selectedId = 3;
    this.render();
    this.updateLayersUI();
    if (window.App) window.App.showToast(`AI Designed graphic for "${promptText}"!`, 'success');
  },

  loadTemplate(type) {
    if (type === 'cyberpunk') {
      this.generateGraphicFromPrompt('Cyberpunk Tech SaaS');
    } else {
      this.generateGraphicFromPrompt('Neon Sale Promo');
    }
  },

  addText(customText) {
    const newEl = {
      id: Date.now(),
      type: 'text',
      x: 150,
      y: 280,
      text: customText || 'Edit Graphic Text',
      fontSize: 24,
      fontFamily: 'Outfit',
      color: this.currentColor
    };
    this.elements.push(newEl);
    this.selectedId = newEl.id;
    this.render();
    this.updateLayersUI();
  },

  addRect() {
    const newEl = {
      id: Date.now(),
      type: 'rect',
      x: 200,
      y: 150,
      w: 180,
      h: 120,
      color: this.currentColor,
      radius: 12
    };
    this.elements.push(newEl);
    this.selectedId = newEl.id;
    this.render();
    this.updateLayersUI();
  },

  addCircle() {
    const newEl = {
      id: Date.now(),
      type: 'circle',
      x: 350,
      y: 200,
      radius: 50,
      color: this.currentColor
    };
    this.elements.push(newEl);
    this.selectedId = newEl.id;
    this.render();
    this.updateLayersUI();
  },

  addStarBadge() {
    this.addText('★ TOP PICK ★');
  },

  handleMouseDown(e) {
    const rect = this.canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    for (let i = this.elements.length - 1; i >= 0; i--) {
      const el = this.elements[i];
      if (this.hitTest(el, mouseX, mouseY)) {
        this.selectedId = el.id;
        this.isDragging = true;
        this.dragOffset = { x: mouseX - el.x, y: mouseY - el.y };
        this.render();
        this.updateLayersUI();
        return;
      }
    }

    this.selectedId = null;
    this.render();
    this.updateLayersUI();
  },

  handleMouseMove(e) {
    if (!this.isDragging || this.selectedId === null) return;
    const rect = this.canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const el = this.elements.find(item => item.id === this.selectedId);
    if (el) {
      el.x = mouseX - this.dragOffset.x;
      el.y = mouseY - this.dragOffset.y;
      this.render();
    }
  },

  handleMouseUp() {
    this.isDragging = false;
  },

  hitTest(el, x, y) {
    if (el.type === 'rect') {
      return x >= el.x && x <= el.x + el.w && y >= el.y && y <= el.y + el.h;
    } else if (el.type === 'circle') {
      const dx = x - el.x;
      const dy = y - el.y;
      return (dx * dx + dy * dy) <= (el.radius * el.radius);
    } else if (el.type === 'text') {
      return x >= el.x && x <= el.x + 300 && y >= el.y - el.fontSize && y <= el.y + 10;
    }
    return false;
  },

  render() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = '#090d16';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.elements.forEach(el => {
      this.ctx.save();
      this.ctx.fillStyle = el.color;

      if (el.type === 'rect') {
        this.ctx.beginPath();
        if (this.ctx.roundRect) {
          this.ctx.roundRect(el.x, el.y, el.w, el.h, el.radius || 0);
        } else {
          this.ctx.rect(el.x, el.y, el.w, el.h);
        }
        this.ctx.fill();
      } else if (el.type === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(el.x, el.y, el.radius, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (el.type === 'text') {
        this.ctx.font = `bold ${el.fontSize || 20}px ${el.fontFamily || 'Outfit'}`;
        this.ctx.fillText(el.text, el.x, el.y);
      }

      if (el.id === this.selectedId) {
        this.ctx.strokeStyle = '#06b6d4';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([4, 4]);

        if (el.type === 'rect') {
          this.ctx.strokeRect(el.x - 4, el.y - 4, el.w + 8, el.h + 8);
        } else if (el.type === 'circle') {
          this.ctx.beginPath();
          this.ctx.arc(el.x, el.y, el.radius + 4, 0, Math.PI * 2);
          this.ctx.stroke();
        } else if (el.type === 'text') {
          this.ctx.strokeRect(el.x - 4, el.y - el.fontSize - 2, 280, el.fontSize + 12);
        }
      }

      this.ctx.restore();
    });
  },

  updateLayersUI() {
    const layersContainer = document.getElementById('canva-layers-list');
    if (!layersContainer) return;

    layersContainer.innerHTML = this.elements.map(el => `
      <div class="layer-item ${el.id === this.selectedId ? 'active' : ''}" onclick="window.CanvaStudio.selectLayer(${el.id})">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="width:10px; height:10px; border-radius:50%; background:${el.color}"></span>
          <span>${el.type.toUpperCase()}: ${el.text ? el.text.substring(0, 12) : 'Shape'}</span>
        </div>
        <i class="ri-delete-bin-line" style="color:#ef4444" onclick="event.stopPropagation(); window.CanvaStudio.deleteLayer(${el.id})"></i>
      </div>
    `).join('');
  },

  selectLayer(id) {
    this.selectedId = id;
    this.render();
    this.updateLayersUI();
  },

  deleteLayer(id) {
    this.elements = this.elements.filter(el => el.id !== id);
    if (this.selectedId === id) this.selectedId = null;
    this.render();
    this.updateLayersUI();
  },

  clearCanvas() {
    this.elements = [];
    this.selectedId = null;
    this.render();
    this.updateLayersUI();
  },

  exportImage() {
    const dataUrl = this.canvas.toDataURL("image/png");
    const link = document.createElement('a');
    link.download = 'zk_canva_design.png';
    link.href = dataUrl;
    link.click();
    if (window.App) window.App.showToast("Exported ZK Graphic Poster PNG!", "success");
  }
};
