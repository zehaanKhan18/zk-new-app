/**
 * ZK AI — Main Application Router & Controller
 */

window.App = {
  activeTab: 'web-builder',

  init() {
    this.bindNavigation();
    this.bindModals();
    
    // Initialize child studio modules
    if (window.WebBuilderStudio) window.WebBuilderStudio.init();
    if (window.PPTVideoStudio) window.PPTVideoStudio.init();
    if (window.Math3DStudio) window.Math3DStudio.init();
    if (window.CanvaStudio) window.CanvaStudio.init();
    if (window.DocStudio) window.DocStudio.init();
    if (window.APICreatorStudio) window.APICreatorStudio.init();
    if (window.TranslatorStudio) window.TranslatorStudio.init();
    if (window.DataSheetStudio) window.DataSheetStudio.init();
    if (window.HackathonStudio) window.HackathonStudio.init();
    if (window.Copilot) window.Copilot.init();

    this.showToast("Welcome to ZK AI! All intelligent creation tools are ready.", "info");
  },

  bindNavigation() {
    // Desktop Tab Buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetTab = e.currentTarget.dataset.tab;
        if (targetTab) this.switchTab(targetTab);
      });
    });

    // Mobile Navigation Buttons
    document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetTab = e.currentTarget.dataset.tab;
        if (targetTab === 'copilot') {
          if (window.Copilot) window.Copilot.toggleDrawer(true);
        } else if (targetTab) {
          this.switchTab(targetTab);
        }
      });
    });

    // Save Button
    const saveBtn = document.getElementById('save-project-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        this.showToast("ZK AI Workspace state auto-saved!", "success");
      });
    }
  },

  bindModals() {
    const openAiBtn = document.getElementById('openai-settings-btn');
    const modal = document.getElementById('openai-settings-modal');
    const saveKeyBtn = document.getElementById('save-openai-key-btn');
    const keyInput = document.getElementById('openai-api-key-input');

    if (openAiBtn && modal) {
      openAiBtn.addEventListener('click', () => {
        if (keyInput) keyInput.value = localStorage.getItem('zk_openai_key') || '';
        modal.classList.add('show');
      });
    }

    if (saveKeyBtn && modal) {
      saveKeyBtn.addEventListener('click', () => {
        const keyVal = keyInput ? keyInput.value.trim() : '';
        if (keyVal) {
          localStorage.setItem('zk_openai_key', keyVal);
          this.showToast("OpenAI API Key saved to localStorage!", "success");
        } else {
          localStorage.removeItem('zk_openai_key');
          this.showToast("Cleared OpenAI API Key. Offline Smart AI Active.", "info");
        }
        modal.classList.remove('show');
      });
    }
  },

  switchTab(tabId) {
    this.activeTab = tabId;

    // Update Header Desktop Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      if (btn.dataset.tab === tabId) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    // Update Mobile Nav
    document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
      if (btn.dataset.tab === tabId) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    // Update Studio Views
    document.querySelectorAll('.studio-panel').forEach(panel => {
      if (panel.id === `studio-${tabId}`) panel.classList.add('active');
      else panel.classList.remove('active');
    });

    // Handle tab resize events
    if (tabId === 'canva-studio' && window.CanvaStudio) {
      setTimeout(() => window.CanvaStudio.render(), 100);
    }
    if (tabId === 'video-ppt' && window.Math3DStudio && !window.Math3DStudio.isInitialized) {
      setTimeout(() => window.Math3DStudio.init(), 100);
    }
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const iconMap = {
      success: 'ri-checkbox-circle-fill',
      info: 'ri-information-fill',
      warning: 'ri-error-warning-fill'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i class="${iconMap[type] || 'ri-information-fill'}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(40px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.App.init();
});
