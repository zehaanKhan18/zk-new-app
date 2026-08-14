/**
 * ZK AI — API Creator & Tester Studio
 */
(function(window) {
  'use strict';

  class APICreatorStudio {
    constructor() {
      this.currentTab = 'response';
    }

    init() {
      const sendBtn = document.getElementById('api-send-test-btn');
      if (sendBtn) {
        sendBtn.addEventListener('click', () => this.sendTestRequest());
      }

      const aiBtn = document.getElementById('api-gen-route-btn');
      if (aiBtn) {
        aiBtn.addEventListener('click', () => this.generateAPISpec());
      }

      // File Tabs
      this.bindTab('tab-api-response', 'response');
      this.bindTab('tab-api-express', 'express');
      this.bindTab('tab-api-python', 'python');
      this.bindTab('tab-api-fetch', 'fetch');

      this.updateOutputView();
    }

    bindTab(id, type) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('click', () => {
          document.querySelectorAll('#studio-api-creator .file-tab').forEach(t => t.classList.remove('active'));
          el.classList.add('active');
          this.currentTab = type;
          this.updateOutputView();
        });
      }
    }

    sendTestRequest() {
      const methodSelect = document.getElementById('api-method-select');
      const pathInput = document.getElementById('api-endpoint-path');
      const method = methodSelect ? methodSelect.value : 'POST';
      const path = pathInput ? pathInput.value : '/api/v1/resource';

      let bodyObj = {};
      try {
        const bodyText = document.getElementById('api-request-body').value;
        bodyObj = JSON.parse(bodyText);
      } catch (e) {
        bodyObj = { warning: 'Invalid JSON body format' };
      }

      this.lastMockResponse = {
        status: 200,
        statusText: 'OK (Simulated via ZK AI Sandbox)',
        timestamp: new Date().toISOString(),
        endpoint: `${method} ${path}`,
        requestPayload: bodyObj,
        responseData: {
          id: 'res_' + Math.random().toString(36).substring(2, 9),
          message: 'Operation executed successfully',
          result: {
            status: 'active',
            recordsProcessed: 42,
            latencyMs: 12
          }
        }
      };

      this.updateOutputView();
      if (window.App) window.App.showToast(`Executed ${method} ${path}`, 'success');
    }

    generateAPISpec() {
      const pathInput = document.getElementById('api-endpoint-path');
      const methodSelect = document.getElementById('api-method-select');
      if (pathInput) pathInput.value = '/api/v1/ai/generate';
      if (methodSelect) methodSelect.value = 'POST';

      const bodyText = document.getElementById('api-request-body');
      if (bodyText) {
        bodyText.value = JSON.stringify({
          prompt: "Build an interactive 3D math presentation",
          format: "json",
          temperature: 0.7
        }, null, 2);
      }

      this.sendTestRequest();
      if (window.App) window.App.showToast('AI API Spec & Code Generated!', 'success');
    }

    updateOutputView() {
      const output = document.getElementById('api-response-output');
      if (!output) return;

      const path = document.getElementById('api-endpoint-path')?.value || '/api/v1/resource';
      const method = document.getElementById('api-method-select')?.value || 'POST';

      if (this.currentTab === 'response') {
        output.value = JSON.stringify(this.lastMockResponse || {
          status: 200,
          statusText: 'OK (Mock)',
          data: { message: 'Click "Send Request" to test endpoint' }
        }, null, 2);
      } else if (this.currentTab === 'express') {
        output.value = `const express = require('express');
const app = express();
app.use(express.json());

app.${method.toLowerCase()}('${path}', (req, res) => {
  const payload = req.body;
  console.log('Received payload:', payload);
  res.json({
    status: 200,
    message: 'Operation executed successfully',
    data: payload
  });
});

app.listen(3000, () => console.log('ZK API Server running on port 3000'));`;
      } else if (this.currentTab === 'python') {
        output.value = `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="ZK AI API")

class Payload(BaseModel):
    prompt: str = None
    format: str = "json"

@app.${method.toLowerCase()}("${path}")
async def handle_request(payload: Payload):
    return {
        "status": 200,
        "message": "Processed successfully",
        "payload": payload
    }`;
      } else if (this.currentTab === 'fetch') {
        output.value = `fetch('${path}', {
  method: '${method}',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    prompt: "Sample Request"
  })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error(err));`;
      }
    }
  }

  window.APICreatorStudio = new APICreatorStudio();
})(window);
