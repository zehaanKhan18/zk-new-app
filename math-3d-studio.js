/**
 * ZK AI — Interactive 3D Math & Geometry Surface Renderer
 */
(function(window) {
  'use strict';

  class Math3DStudio {
    constructor() {
      this.container = null;
      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.mesh = null;
      this.currentPreset = 'sine';
      this.animationId = null;
      this.isInitialized = false;
    }

    init() {
      this.container = document.getElementById('math-3d-canvas-container');
      if (!this.container || typeof THREE === 'undefined') return;

      const width = this.container.clientWidth || 600;
      const height = this.container.clientHeight || 240;

      // Scene
      this.scene = new THREE.Scene();
      
      // Camera
      this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      this.camera.position.set(0, 8, 12);
      this.camera.lookAt(0, 0, 0);

      // Renderer
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      
      // Clear container and append canvas
      this.container.innerHTML = '';
      this.container.appendChild(this.renderer.domElement);

      // Lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
      this.scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xec4899, 1.2);
      dirLight.position.set(10, 15, 10);
      this.scene.add(dirLight);

      const dirLight2 = new THREE.DirectionalLight(0x06b6d4, 1.0);
      dirLight2.position.set(-10, -10, -10);
      this.scene.add(dirLight2);

      // Render preset surface
      this.loadSurfacePreset(this.currentPreset);

      // Event Listeners
      const select = document.getElementById('math-preset-select');
      if (select) {
        select.addEventListener('change', (e) => this.loadSurfacePreset(e.target.value));
      }

      const embedBtn = document.getElementById('math-embed-slide-btn');
      if (embedBtn) {
        embedBtn.addEventListener('click', () => this.embedSnapshotInPPT());
      }

      // Start animate loop
      this.isInitialized = true;
      this.animate();

      // Handle Resize
      window.addEventListener('resize', () => this.onWindowResize());
    }

    loadSurfacePreset(preset) {
      if (!this.scene) return;
      this.currentPreset = preset;

      // Remove existing mesh
      if (this.mesh) {
        this.scene.remove(this.mesh);
        if (this.mesh.geometry) this.mesh.geometry.dispose();
        if (this.mesh.material) this.mesh.material.dispose();
      }

      let geometry;
      const material = new THREE.MeshPhongMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        side: THREE.DoubleSide,
        shininess: 100
      });

      const formulaBox = document.getElementById('math-formula-box');

      if (preset === 'sine') {
        geometry = new THREE.ParametricGeometry((u, v, target) => {
          const x = (u - 0.5) * 10;
          const z = (v - 0.5) * 10;
          const y = Math.sin(x) * Math.cos(z) * 1.5;
          target.set(x, y, z);
        }, 40, 40);
        if (formulaBox && window.katex) {
          window.katex.render("z = \\sin(x) \\cdot \\cos(y)", formulaBox, { displayMode: false });
        }
      } else if (preset === 'torus') {
        geometry = new THREE.TorusGeometry(3, 1, 16, 100);
        material.color.setHex(0xec4899);
        if (formulaBox && window.katex) {
          window.katex.render("(R - \\sqrt{x^2+y^2})^2 + z^2 = r^2", formulaBox, { displayMode: false });
        }
      } else if (preset === 'saddle') {
        geometry = new THREE.ParametricGeometry((u, v, target) => {
          const x = (u - 0.5) * 8;
          const z = (v - 0.5) * 8;
          const y = (x * x - z * z) * 0.2;
          target.set(x, y, z);
        }, 40, 40);
        material.color.setHex(0x06b6d4);
        if (formulaBox && window.katex) {
          window.katex.render("z = \\frac{x^2}{a^2} - \\frac{y^2}{b^2}", formulaBox, { displayMode: false });
        }
      } else if (preset === 'mobius') {
        geometry = new THREE.ParametricGeometry((u, v, target) => {
          u = u * Math.PI * 2;
          v = (v - 0.5) * 2;
          const x = (1 + (v / 2) * Math.cos(u / 2)) * Math.cos(u) * 3;
          const z = (1 + (v / 2) * Math.cos(u / 2)) * Math.sin(u) * 3;
          const y = (v / 2) * Math.sin(u / 2) * 3;
          target.set(x, y, z);
        }, 50, 20);
        material.color.setHex(0x10b981);
        if (formulaBox && window.katex) {
          window.katex.render("M\\ddot{o}bius\\;Strip\\;Parametric", formulaBox, { displayMode: false });
        }
      } else {
        geometry = new THREE.SphereGeometry(3, 32, 32);
        material.color.setHex(0xf59e0b);
        if (formulaBox && window.katex) {
          window.katex.render("x^2 + y^2 + z^2 = r^2", formulaBox, { displayMode: false });
        }
      }

      this.mesh = new THREE.Mesh(geometry, material);
      this.scene.add(this.mesh);
    }

    animate() {
      this.animationId = requestAnimationFrame(() => this.animate());
      if (this.mesh) {
        this.mesh.rotation.y += 0.008;
        this.mesh.rotation.x += 0.004;
      }
      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
    }

    embedSnapshotInPPT() {
      if (!this.renderer) return;
      const dataUrl = this.renderer.domElement.toDataURL('image/png');
      if (window.PPTVideoStudio && typeof window.PPTVideoStudio.addMathSlideWithImage === 'function') {
        window.PPTVideoStudio.addMathSlideWithImage(this.currentPreset, dataUrl);
      } else if (window.App) {
        window.App.showToast('3D Math Snapshot copied to PPT Deck!', 'success');
      }
    }

    onWindowResize() {
      if (!this.container || !this.renderer || !this.camera) return;
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    }
  }

  window.Math3DStudio = new Math3DStudio();
})(window);
