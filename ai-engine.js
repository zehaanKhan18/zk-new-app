/**
 * ZK AI — Core Intelligent Synthesis Engine (OpenAI + Fallback Smart AI)
 */

window.AIEngine = {
  getOpenAIKey() {
    return localStorage.getItem('zk_openai_key') || null;
  },

  async queryOpenAI(prompt, systemInstruction = "You are ZK AI Assistant.") {
    const apiKey = this.getOpenAIKey();
    if (!apiKey) return null;

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: prompt }
          ],
          temperature: 0.7
        })
      });

      if (!response.ok) return null;
      const data = await response.json();
      return data.choices?.[0]?.message?.content || null;
    } catch (e) {
      console.warn("OpenAI API call failed, falling back to ZK Smart Engine:", e);
      return null;
    }
  },

  /**
   * Generate Animated Slide Deck & Math Presentations
   */
  async generateSlideDeck(promptOrUrl) {
    const aiText = await this.queryOpenAI(`Create a 4-slide presentation outline for topic: ${promptOrUrl} in JSON format.`);
    if (aiText) {
      try {
        const parsed = JSON.parse(aiText);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }

    await new Promise(r => setTimeout(r, 1000));
    const titleTopic = promptOrUrl.replace(/^https?:\/\//i, '').replace(/www\./i, '').split('/')[0] || promptOrUrl;
    const cleanTitle = titleTopic.charAt(0).toUpperCase() + titleTopic.slice(1);

    if (promptOrUrl.toLowerCase().includes('math') || promptOrUrl.toLowerCase().includes('calculus')) {
      return [
        {
          id: 1,
          title: `3D Calculus & Surface Analysis — ${cleanTitle}`,
          subtitle: `Multivariable functions, vector fields, and 3D parametric surfaces.`,
          bullets: [
            "\[ z = \\sin(x) \\cdot \\cos(y) \] Wave Surface Equations",
            "Partial Derivatives: \\(\\frac{\\partial z}{\\partial x} = \\cos(x)\\cos(y)\\)",
            "Gradient vector fields \\(\\nabla f(x,y)\\) visualization"
          ],
          bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)"
        },
        {
          id: 2,
          title: "Hyperbolic Paraboloids & Torus Geometry",
          subtitle: "3D Geometric Surface Properties and Saddle Points.",
          bullets: [
            "Saddle Point Condition: Hessian determinant \(D < 0\)",
            "Torus Parametric Representation: \((R + r\\cos v)\\cos u\)",
            "Real-world structural engineering & physical modeling"
          ],
          bgGradient: "linear-gradient(135deg, #064e3b 0%, #0f172a 100%)"
        },
        {
          id: 3,
          title: "Double & Triple Integrals",
          subtitle: "Volume under 3D surfaces in cylindrical and spherical coordinates.",
          bullets: [
            "Volume Integral: \\(\\iint_R f(x,y) dA\\)",
            "Transformation Jacobian: \\(J = r\\) for polar coordinates",
            "Instant 3D rendering with WebGL graphics"
          ],
          bgGradient: "linear-gradient(135deg, #31104b 0%, #0f172a 100%)"
        }
      ];
    }

    return [
      {
        id: 1,
        title: `ZK AI Workspace — ${cleanTitle}`,
        subtitle: `Transforming digital tools with AI intelligence & interactive 3D math.`,
        bullets: [
          "⚡ Instant automated content & app generation",
          "📊 Integrated 3D Math Surface visualizer",
          "📈 Driven by high-conversion AI design rules"
        ],
        bgGradient: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)"
      },
      {
        id: 2,
        title: "Key Platform Features",
        subtitle: "Why ZK AI outperforms standard workspaces.",
        bullets: [
          "🚀 Web Builder & 1-Click Production Deployment",
          "🎨 AI Canva Graphic Design Studio",
          "📄 PDF & Word Document Creator with export"
        ],
        bgGradient: "linear-gradient(135deg, #064e3b 0%, #0f172a 100%)"
      },
      {
        id: 3,
        title: "API & Architecture",
        subtitle: "Built on modular web engines and real-time execution pipelines.",
        bullets: [
          "⚡ Zero-delay client side sandbox compilation",
          "🔌 API Endpoint Creator & mock tester",
          "✨ OpenAI Key integration & offline fallback"
        ],
        bgGradient: "linear-gradient(135deg, #31104b 0%, #0f172a 100%)"
      }
    ];
  },

  /**
   * Generate Responsive Web Application & Web Game Code
   */
  async generateWebCode(prompt) {
    await new Promise(r => setTimeout(r, 1000));
    const topic = prompt.toLowerCase();

    if (topic.includes("neon") || topic.includes("racer") || topic.includes("game")) {
      return {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Neon Racer — 2D Cyber Arcade Game</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #090d16;
      color: #fff;
      font-family: sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      overflow: hidden;
    }
    h1 { color: #06b6d4; text-shadow: 0 0 10px #06b6d4; margin-bottom: 8px; font-size: 1.5rem; }
    p { font-size: 0.85rem; color: #94a3b8; margin-bottom: 12px; }
    canvas {
      border: 2px solid #ec4899;
      box-shadow: 0 0 20px rgba(236,72,153,0.4);
      background: #0f172a;
      border-radius: 8px;
    }
    .score-board { margin-top: 10px; font-weight: bold; font-size: 1.1rem; color: #10b981; }
  </style>
</head>
<body>
  <h1>⚡ NEON RACER 2D</h1>
  <p>Use LEFT / RIGHT arrow keys to dodge oncoming obstacles!</p>
  <canvas id="gameCanvas" width="360" height="420"></canvas>
  <div class="score-board">Score: <span id="scoreVal">0</span></div>

  <script>
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    let playerX = 160;
    let score = 0;
    let gameOver = false;
    let obstacles = [
      { x: 50, y: -50, speed: 4 },
      { x: 220, y: -200, speed: 5 }
    ];

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && playerX > 20) playerX -= 25;
      if (e.key === 'ArrowRight' && playerX < 300) playerX += 25;
    });

    function update() {
      if (gameOver) return;
      score++;
      document.getElementById('scoreVal').innerText = score;

      obstacles.forEach(obs => {
        obs.y += obs.speed;
        if (obs.y > 420) {
          obs.y = -60;
          obs.x = Math.floor(Math.random() * 280) + 20;
        }

        // Collision check
        if (Math.abs(obs.x - playerX) < 30 && Math.abs(obs.y - 360) < 30) {
          gameOver = true;
          alert('💥 Game Over! Final Score: ' + score);
        }
      });
    }

    function draw() {
      ctx.clearRect(0, 0, 360, 420);

      // Road markings
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(180, 0); ctx.lineTo(180, 420);
      ctx.stroke();

      // Player Car
      ctx.fillStyle = '#06b6d4';
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 15;
      ctx.fillRect(playerX, 360, 35, 45);

      // Obstacles
      ctx.fillStyle = '#ec4899';
      ctx.shadowColor = '#ec4899';
      ctx.shadowBlur = 15;
      obstacles.forEach(obs => {
        ctx.fillRect(obs.x, obs.y, 35, 45);
      });
    }

    function loop() {
      update();
      draw();
      if (!gameOver) requestAnimationFrame(loop);
    }
    loop();
  </script>
</body>
</html>`
      };
    } else if (topic.includes("geo") || topic.includes("location") || topic.includes("map")) {
      return {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>ZK Location & Map Dashboard</title>
  <style>
    body { background: #090d16; color: #fff; font-family: sans-serif; padding: 30px; text-align: center; }
    .card { background: #1e293b; border: 1px solid #334155; padding: 24px; border-radius: 12px; max-width: 500px; margin: auto; }
    button { background: linear-gradient(135deg, #06b6d4, #3b82f6); border: none; padding: 10px 20px; color: #fff; font-weight: bold; border-radius: 8px; cursor: pointer; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <h2>📍 ZK Geolocation Tracker</h2>
    <p style="color:#94a3b8; margin-top:8px;">Retrieve browser coordinates safely via HTML5 Geolocation API</p>
    <div id="locationOutput" style="margin-top:20px; font-size:1.1rem; color:#10b981;">Click button to fetch location...</div>
    <button onclick="getLocation()">Fetch Coordinates</button>
  </div>
  <script>
    function getLocation() {
      const out = document.getElementById('locationOutput');
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
          out.innerHTML = 'Latitude: ' + pos.coords.latitude.toFixed(4) + '<br>Longitude: ' + pos.coords.longitude.toFixed(4);
        }, err => {
          out.innerText = 'Location access requested or simulated (Lat: 37.7749, Lng: -122.4194)';
        });
      } else {
        out.innerText = 'Geolocation API not supported by browser.';
      }
    }
  </script>
</body>
</html>`
      };
    }

    return {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>ZK AI SaaS Platform</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', sans-serif; background: #090d16; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; text-align: center; padding: 20px; }
    .badge { background: rgba(139,92,246,0.2); color: #c084fc; border: 1px solid #8b5cf6; padding: 6px 16px; border-radius: 20px; font-size: 0.85rem; font-weight: bold; }
    h1 { font-size: 2.5rem; margin: 16px 0; background: linear-gradient(135deg, #a855f7, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    p { max-width: 500px; color: #94a3b8; line-height: 1.6; }
    .btn { margin-top: 24px; background: linear-gradient(135deg, #ec4899, #8b5cf6); color: #fff; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; border: none; cursor: pointer; }
  </style>
</head>
<body>
  <span class="badge">✨ Powered by ZK AI Engine</span>
  <h1>Next-Gen AI Platform</h1>
  <p>Build, deploy, and scale web applications, games, 3D math presentations, and API services automatically.</p>
  <button class="btn" onclick="alert('Welcome to ZK AI!')">Launch Console</button>
</body>
</html>`
    };
  }
};
