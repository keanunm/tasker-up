/**
 * TASKER UP! — AI Engine & Multi-Agent Connectivity Module
 * Supports Google Gemini, Anthropic Claude, and Google Antigravity (Local SDK Bridge),
 * plus Tasker Up! MCP API Key generation and client config snippets.
 * All raw API keys stay exclusively in localStorage (tasker_up_ai_secrets_v1).
 */
(function () {
  'use strict';

  const CONFIG_KEY = 'tasker_up_ai_config_v1';
  const SECRETS_KEY = 'tasker_up_ai_secrets_v1';
  let bridgeVerifiedThisSession = false;

  const DEFAULT_CONFIG = {
    interactiveEnabled: false,
    autoCompleteTasks: true,
    provider: 'gemini', // 'gemini' | 'claude' | 'antigravity'
    antigravityMode: 'browser', // 'browser' (direct via Gemini key, zero Python) | 'bridge' (local 127.0.0.1:8765 SDK)
    geminiModel: 'gemini-2.5-flash',
    claudeModel: 'claude-sonnet-5-6',
    antigravityUrl: 'http://127.0.0.1:8765',
    mcpKeyPrefix: '',
    mcpKeyHash: '',
    mcpKeyCreatedAt: 0
  };

  const DEFAULT_SECRETS = {
    geminiKey: '',
    claudeKey: '',
    antigravityToken: '',
    mcpApiKey: ''
  };

  function getConfig() {
    try {
      const raw = localStorage.getItem(CONFIG_KEY);
      if (!raw) return Object.assign({}, DEFAULT_CONFIG);
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_CONFIG, parsed || {});
    } catch (e) {
      return Object.assign({}, DEFAULT_CONFIG);
    }
  }

  function saveConfig(partial) {
    const next = Object.assign({}, getConfig(), partial || {});
    try {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(next));
    } catch (e) {}
    return next;
  }

  function getSecrets() {
    try {
      const raw = localStorage.getItem(SECRETS_KEY);
      if (!raw) return Object.assign({}, DEFAULT_SECRETS);
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_SECRETS, parsed || {});
    } catch (e) {
      return Object.assign({}, DEFAULT_SECRETS);
    }
  }

  function saveSecrets(partial) {
    const next = Object.assign({}, getSecrets(), partial || {});
    try {
      localStorage.setItem(SECRETS_KEY, JSON.stringify(next));
    } catch (e) {}
    return next;
  }

  function getProviderDisplayName(provider) {
    const p = provider || getConfig().provider || 'gemini';
    if (p === 'claude') return 'Claude AI';
    if (p === 'antigravity') return 'Antigravity AI';
    return 'Gemini AI';
  }

  function isMcpBridgeActive() {
    const cfg = getConfig();
    return !!(cfg.mcpKeyHash && String(cfg.mcpKeyHash).trim());
  }

  function hasDirectBrowserTransport(providerOverride = null) {
    const cfg = getConfig();
    const sec = getSecrets();
    const p = providerOverride || cfg.provider || 'gemini';
    if (p === 'gemini') return !!(sec.geminiKey && sec.geminiKey.trim());
    if (p === 'claude') return !!(sec.claudeKey && sec.claudeKey.trim());
    if (p === 'antigravity') {
      if (cfg.antigravityMode === 'bridge') {
        if (!bridgeVerifiedThisSession && isMcpBridgeActive()) return false;
        return !!(cfg.antigravityUrl && cfg.antigravityUrl.trim());
      }
      return !!(sec.geminiKey && sec.geminiKey.trim());
    }
    return false;
  }

  function getAntigravityEffectiveMode() {
    const cfg = getConfig();
    const sec = getSecrets();
    if (cfg.antigravityMode === 'bridge' && (bridgeVerifiedThisSession || !isMcpBridgeActive())) return 'bridge';
    if (sec.geminiKey && sec.geminiKey.trim()) return 'browser';
    if (isMcpBridgeActive()) return 'mcp';
    return 'browser';
  }

  function isProviderReady(providerOverride = null) {
    const cfg = getConfig();
    const p = providerOverride || cfg.provider || 'gemini';
    if (p === 'antigravity') {
      return hasDirectBrowserTransport('antigravity') || isMcpBridgeActive();
    }
    return hasDirectBrowserTransport(p);
  }

  // ==========================================
  // CRYPTO HELPERS (SHA-256 & Key Generation)
  // ==========================================
  async function sha256Hex(str) {
    const enc = new TextEncoder().encode(String(str || ''));
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest('SHA-256', enc);
      return Array.from(new Uint8Array(buf))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
    }
    // Minimal fallback hash if subtle crypto unavailable on insecure origin
    let h = 2166136261;
    for (let i = 0; i < enc.length; i++) {
      h ^= enc[i];
      h = Math.imul(h, 16777619);
    }
    return 'fnv-' + (h >>> 0).toString(16).padStart(8, '0');
  }

  function generateRandomHex(bytesLen = 16) {
    const arr = new Uint8Array(bytesLen);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < bytesLen; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function generateMcpKey() {
    const apiKey = 'tu_live_' + generateRandomHex(16);
    const keyHash = await sha256Hex(apiKey);
    const prefix = apiKey.slice(0, 14) + '…';
    saveSecrets({ mcpApiKey: apiKey });
    saveConfig({
      mcpKeyPrefix: prefix,
      mcpKeyHash: keyHash,
      mcpKeyCreatedAt: Date.now()
    });
    return { apiKey, keyHash, prefix };
  }

  function revokeMcpKey() {
    const prevHash = getConfig().mcpKeyHash || '';
    saveSecrets({ mcpApiKey: '' });
    saveConfig({
      mcpKeyPrefix: '',
      mcpKeyHash: '',
      mcpKeyCreatedAt: 0
    });
    return prevHash;
  }

  function getMcpConfigSnippet(clientName, apiKeyOverride = null) {
    const sec = getSecrets();
    const key = apiKeyOverride || sec.mcpApiKey || 'YOUR_TASKER_UP_API_KEY';
    const projectId = (window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.projectId) || 'tasker-up';
    const entry = {
      command: 'node',
      args: ['<path-to-tasker-up>/mcp/tasker-up-mcp.mjs'],
      env: {
        TASKER_UP_API_KEY: key,
        TASKER_UP_PROJECT_ID: projectId
      }
    };
    const obj = { mcpServers: { 'tasker-up': entry } };
    if (clientName === 'antigravity') {
      return '// ~/.gemini/config/mcp_config.json (Antigravity)\n' + JSON.stringify(obj, null, 2);
    }
    if (clientName === 'gemini') {
      return '// ~/.gemini/settings.json (Gemini CLI)\n' + JSON.stringify(obj, null, 2);
    }
    return '// claude_desktop_config.json or .mcp.json (Claude)\n' + JSON.stringify(obj, null, 2);
  }

  function getMcpSetupPrompt(clientName, apiKeyOverride = null) {
    const sec = getSecrets();
    const key = apiKeyOverride || sec.mcpApiKey || 'YOUR_TASKER_UP_API_KEY';
    const projectId = (window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.projectId) || 'tasker-up';

    if (clientName === 'antigravity') {
      return [
        'Please hook up my Tasker Up! MCP server for Antigravity automatically:',
        '1. Find my local "tasker-up" repo (or clone https://github.com/keanunm/tasker-up.git if I do not have it yet) and confirm Node.js 18+ and the absolute path to mcp/tasker-up-mcp.mjs.',
        '2. Safely merge this entry into ~/.gemini/config/mcp_config.json (and ~/.gemini/antigravity-ide/mcp_config.json if it exists), keeping any existing mcpServers intact:',
        '   {',
        '     "mcpServers": {',
        '       "tasker-up": {',
        '         "command": "node",',
        '         "args": ["<ABSOLUTE_PATH_TO>/mcp/tasker-up-mcp.mjs"],',
        '         "env": {',
        `           "TASKER_UP_API_KEY": "${key}",`,
        `           "TASKER_UP_PROJECT_ID": "${projectId}"`,
        '         }',
        '       }',
        '     }',
        '   }',
        '3. Verify the stdio MCP handshake (initialize + tools/list should show all 12 tools) and call list_tasks to confirm Firestore access (if 403, guide me to publish match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; } in Firebase Rules).',
        '4. Start node "<ABSOLUTE_PATH_TO>/tools/watch_mcp_chat.mjs" watch --timeout 86400 in the background so you can reply live to my Tasker Up! Chat messages and complete tasks automatically.'
      ].join('\n');
    }

    if (clientName === 'gemini') {
      return [
        'Please configure the Tasker Up! MCP server for Gemini CLI automatically:',
        '1. Find my local "tasker-up" repo (or clone https://github.com/keanunm/tasker-up.git if missing) and verify Node.js 18+ plus the absolute path to mcp/tasker-up-mcp.mjs.',
        '2. Safely merge this "tasker-up" server into ~/.gemini/settings.json under "mcpServers" without overwriting existing settings or servers:',
        '   {',
        '     "mcpServers": {',
        '       "tasker-up": {',
        '         "command": "node",',
        '         "args": ["<ABSOLUTE_PATH_TO>/mcp/tasker-up-mcp.mjs"],',
        '         "env": {',
        `           "TASKER_UP_API_KEY": "${key}",`,
        `           "TASKER_UP_PROJECT_ID": "${projectId}"`,
        '         }',
        '       }',
        '     }',
        '   }',
        '3. Verify mcp/tasker-up-mcp.mjs responds over stdio to initialize and tools/list (all 12 tools) and remind me to run /mcp or restart Gemini CLI to load tasker-up.',
        `4. Test list_tasks (if Firestore returns 403, tell me to allow match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; } in Firebase Console project ${projectId}).`
      ].join('\n');
    }

    return [
      'Please connect the Tasker Up! MCP server for Claude (Claude Code / Claude Desktop) automatically:',
      '1. Find my local "tasker-up" repo (or clone https://github.com/keanunm/tasker-up.git if missing) and verify Node.js 18+ plus the absolute path to mcp/tasker-up-mcp.mjs.',
      '2. Register "tasker-up" with my existing servers intact:',
      '   - In Claude Code: add via claude mcp add-json or .mcp.json at the project root.',
      '   - In Claude Desktop: merge into %APPDATA%/Claude/claude_desktop_config.json (Windows) or ~/Library/Application Support/Claude/claude_desktop_config.json (macOS):',
      '   {',
      '     "mcpServers": {',
      '       "tasker-up": {',
      '         "command": "node",',
      '         "args": ["<ABSOLUTE_PATH_TO>/mcp/tasker-up-mcp.mjs"],',
      '         "env": {',
      `           "TASKER_UP_API_KEY": "${key}",`,
      `           "TASKER_UP_PROJECT_ID": "${projectId}"`,
      '         }',
      '       }',
      '     }',
      '   }',
      '3. Verify mcp/tasker-up-mcp.mjs responds to initialize and tools/list (all 12 tools) and test list_tasks.',
      `4. If Firestore returns 403, remind me to publish match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; } in Firebase project ${projectId}, then restart Claude Desktop / Claude Code.`
    ].join('\n');
  }

  // ==========================================
  // JSON / ACTION BLOCK EXTRACTION HELPERS
  // ==========================================
  function extractJsonObject(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1].trim() : trimmed;
    try {
      return JSON.parse(candidate);
    } catch (e) {
      const start = candidate.indexOf('{');
      const end = candidate.lastIndexOf('}');
      if (start !== -1 && end > start) {
        try {
          return JSON.parse(candidate.slice(start, end + 1));
        } catch (e2) {
          return null;
        }
      }
      return null;
    }
  }

  function parseTaskerActions(rawReply) {
    if (!rawReply || typeof rawReply !== 'string') return { reply: '', actions: [] };
    const regex = /<tasker_actions>([\s\S]*?)<\/tasker_actions>/gi;
    const actions = [];
    let match;
    while ((match = regex.exec(rawReply)) !== null) {
      try {
        const parsed = JSON.parse(match[1].trim());
        if (Array.isArray(parsed)) {
          parsed.forEach(a => {
            if (a && typeof a === 'object' && a.action) actions.push(a);
          });
        }
      } catch (e) {}
    }
    const cleanReply = rawReply.replace(regex, '').trim();
    return { reply: cleanReply || rawReply.trim(), actions };
  }

  // ==========================================
  // PROVIDER TRANSPORT LAYER
  // ==========================================
  async function pickFallbackGeminiModel(apiKey) {
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
      if (!resp.ok) return null;
      const data = await resp.json();
      const models = (data.models || []).filter(m =>
        Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent')
      );
      const preferredOrder = ['gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.5-pro', 'gemini-1.5-flash'];
      for (const p of preferredOrder) {
        const found = models.find(m => m.name && m.name.endsWith('/' + p));
        if (found) return p;
      }
      const anyFlash = models.find(m => m.name && /flash/i.test(m.name));
      if (anyFlash) return anyFlash.name.replace(/^models\//, '');
      if (models[0] && models[0].name) return models[0].name.replace(/^models\//, '');
    } catch (e) {}
    return null;
  }

  async function callGemini({ systemPrompt, messages, attachments, modelOverride, _retried }) {
    const cfg = getConfig();
    const sec = getSecrets();
    const apiKey = (sec.geminiKey || '').trim();
    if (!apiKey) throw new Error('Gemini API key is not configured. Open Settings → AI Integrations.');

    const model = modelOverride || cfg.geminiModel || 'gemini-2.5-flash';
    const contents = (messages || []).map((m, idx) => {
      const isLastUser = idx === messages.length - 1 && m.role === 'user';
      const parts = [{ text: String(m.text || '') }];
      if (isLastUser && Array.isArray(attachments)) {
        attachments.forEach(att => {
          if ((att.kind === 'image' || att.kind === 'pdf') && att.base64Data) {
            parts.push({
              inline_data: {
                mime_type: att.mediaType || (att.kind === 'pdf' ? 'application/pdf' : 'image/jpeg'),
                data: att.base64Data
              }
            });
          } else if (att.kind === 'text' && att.textContent) {
            parts.push({ text: `\n--- Attached file: ${att.name} ---\n${att.textContent}` });
          } else if (att.kind === 'meta') {
            parts.push({ text: `\n[Attached binary file: ${att.name} (${att.type}, ${att.sizeFormatted})]` });
          }
        });
      }
      return {
        role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
        parts
      };
    });

    const body = {
      contents,
      generationConfig: { temperature: 0.4, maxOutputTokens: 2048 }
    };
    if (systemPrompt) {
      body.systemInstruction = { parts: [{ text: systemPrompt }] };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (resp.status === 404 && !_retried) {
      const fallback = await pickFallbackGeminiModel(apiKey);
      if (fallback && fallback !== model) {
        saveConfig({ geminiModel: fallback });
        return callGemini({ systemPrompt, messages, attachments, modelOverride: fallback, _retried: true });
      }
    }

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      let errMsg = `Gemini API error (${resp.status})`;
      try {
        const j = JSON.parse(errText);
        if (j && j.error && j.error.message) errMsg = j.error.message;
      } catch (e) {}
      throw new Error(errMsg);
    }

    const data = await resp.json();
    const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
    const text = Array.isArray(parts) ? parts.map(p => p.text || '').join('').trim() : '';
    return { text, model };
  }

  async function pickFallbackClaudeModel(apiKey) {
    try {
      const resp = await fetch('https://api.anthropic.com/v1/models', {
        method: 'GET',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        }
      });
      if (!resp.ok) return null;
      const data = await resp.json();
      const list = Array.isArray(data.data) ? data.data : [];
      const sonnet = list.find(m => m.id && /sonnet/i.test(m.id));
      if (sonnet) return sonnet.id;
      const haiku = list.find(m => m.id && /haiku/i.test(m.id));
      if (haiku) return haiku.id;
      if (list[0] && list[0].id) return list[0].id;
    } catch (e) {}
    return null;
  }

  async function callClaude({ systemPrompt, messages, attachments, modelOverride, _retried }) {
    const cfg = getConfig();
    const sec = getSecrets();
    const apiKey = (sec.claudeKey || '').trim();
    if (!apiKey) throw new Error('Claude API key is not configured. Open Settings → AI Integrations.');

    const model = modelOverride || cfg.claudeModel || 'claude-sonnet-5-6';
    const formattedMessages = (messages || []).map((m, idx) => {
      const isLastUser = idx === messages.length - 1 && m.role === 'user';
      const role = m.role === 'assistant' || m.role === 'model' ? 'assistant' : 'user';
      if (!isLastUser || !Array.isArray(attachments) || !attachments.length) {
        return { role, content: String(m.text || '') };
      }
      const blocks = [{ type: 'text', text: String(m.text || '') }];
      attachments.forEach(att => {
        if (att.kind === 'image' && att.base64Data) {
          blocks.push({
            type: 'image',
            source: {
              type: 'base64',
              media_type: att.mediaType || 'image/jpeg',
              data: att.base64Data
            }
          });
        } else if (att.kind === 'pdf' && att.base64Data) {
          blocks.push({
            type: 'document',
            source: {
              type: 'base64',
              media_type: 'application/pdf',
              data: att.base64Data
            }
          });
        } else if (att.kind === 'text' && att.textContent) {
          blocks.push({ type: 'text', text: `\n--- Attached file: ${att.name} ---\n${att.textContent}` });
        } else if (att.kind === 'meta') {
          blocks.push({ type: 'text', text: `\n[Attached binary file: ${att.name} (${att.type}, ${att.sizeFormatted})]` });
        }
      });
      return { role, content: blocks };
    });

    const body = {
      model,
      max_tokens: 2048,
      messages: formattedMessages
    };
    if (systemPrompt) body.system = systemPrompt;

    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify(body)
    });

    if (resp.status === 404 && !_retried) {
      const fallback = await pickFallbackClaudeModel(apiKey);
      if (fallback && fallback !== model) {
        saveConfig({ claudeModel: fallback });
        return callClaude({ systemPrompt, messages, attachments, modelOverride: fallback, _retried: true });
      }
    }

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      let errMsg = `Claude API error (${resp.status})`;
      try {
        const j = JSON.parse(errText);
        if (j && j.error && j.error.message) errMsg = j.error.message;
      } catch (e) {}
      throw new Error(errMsg);
    }

    const data = await resp.json();
    const content = Array.isArray(data.content) ? data.content : [];
    const text = content.filter(b => b.type === 'text').map(b => b.text || '').join('').trim();
    return { text, model };
  }

  async function callAntigravity({ systemPrompt, messages, attachments }) {
    const cfg = getConfig();
    const sec = getSecrets();
    if (cfg.antigravityMode !== 'bridge') {
      const apiKey = (sec.geminiKey || '').trim();
      if (!apiKey) {
        throw new Error('Paste your free Gemini API key in Settings to connect Antigravity!');
      }
      const agPrompt = 'You are Google Antigravity, a powerful agentic AI assistant designed by Google DeepMind. Deliver crisp, high-craft, directly usable results.\n\n' + (systemPrompt || '');
      const res = await callGemini({ systemPrompt: agPrompt, messages, attachments });
      return {
        text: res.text,
        model: 'antigravity (' + res.model + ')'
      };
    }

    const baseUrl = (cfg.antigravityUrl || 'http://127.0.0.1:8765').replace(/\/+$/, '');
    const headers = { 'Content-Type': 'application/json' };
    if (sec.antigravityToken && sec.antigravityToken.trim()) {
      headers['Authorization'] = 'Bearer ' + sec.antigravityToken.trim();
    }

    let resp;
    try {
      resp = await fetch(`${baseUrl}/api/chat`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          systemPrompt: systemPrompt || '',
          messages: messages || [],
          attachments: attachments || []
        })
      });
    } catch (err) {
      throw new Error(`Could not reach Antigravity Bridge at ${baseUrl}. Run: python tools/antigravity_bridge.py`);
    }

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      let msg = `Antigravity Bridge error (${resp.status})`;
      try {
        const j = JSON.parse(errText);
        if (j && j.error) msg = j.error;
      } catch (e) {}
      throw new Error(msg);
    }

    const data = await resp.json();
    return {
      text: (data && data.reply) ? String(data.reply).trim() : '',
      model: 'antigravity-sdk'
    };
  }

  async function callLLM({ provider, systemPrompt, messages, attachments }) {
    const p = provider || getConfig().provider || 'gemini';
    if (p === 'claude') return callClaude({ systemPrompt, messages, attachments });
    if (p === 'antigravity') return callAntigravity({ systemPrompt, messages, attachments });
    return callGemini({ systemPrompt, messages, attachments });
  }

  // ==========================================
  // PUBLIC HIGH-LEVEL AI OPERATIONS
  // ==========================================
  async function testConnection(providerOverride = null, modeOverride = null) {
    const cfg = getConfig();
    const p = providerOverride || cfg.provider || 'gemini';
    try {
      if (p === 'antigravity') {
        const mode = modeOverride || cfg.antigravityMode || 'browser';
        if (mode === 'bridge') {
          const sec = getSecrets();
          const baseUrl = (cfg.antigravityUrl || 'http://127.0.0.1:8765').replace(/\/+$/, '');
          const headers = {};
          if (sec.antigravityToken && sec.antigravityToken.trim()) {
            headers['Authorization'] = 'Bearer ' + sec.antigravityToken.trim();
          }
          const resp = await fetch(`${baseUrl}/api/health`, { method: 'GET', headers });
          if (!resp.ok) throw new Error(`Health check returned ${resp.status}`);
          bridgeVerifiedThisSession = true;
          const data = await resp.json().catch(() => ({}));
          return { ok: true, provider: p, model: data.model || 'antigravity-sdk', reply: data.status || 'Connected' };
        }
        const res = await callAntigravity({
          systemPrompt: 'You are a connectivity test. Reply briefly.',
          messages: [{ role: 'user', text: 'Reply with: Connected' }],
          attachments: []
        });
        return { ok: true, provider: p, model: res.model, reply: res.text || 'Connected' };
      }

      const res = await callLLM({
        provider: p,
        systemPrompt: 'You are a connectivity test. Reply briefly.',
        messages: [{ role: 'user', text: 'Reply with: Connected' }],
        attachments: []
      });
      return { ok: true, provider: p, model: res.model, reply: res.text || 'Connected' };
    } catch (err) {
      return { ok: false, provider: p, error: err && err.message ? err.message : String(err) };
    }
  }

  async function executeTask(task, workspaceContext, extractedAttachments, providerOverride = null) {
    const provider = providerOverride || getConfig().provider || 'gemini';
    const systemPrompt = [
      'You are an autonomous AI teammate embedded inside Tasker Up!, a smart task manager.',
      'When a user writes a task, your job is to DO the task directly and return a practical deliverable.',
      'Return ONLY a single valid JSON object with this exact shape (no extra prose outside JSON):',
      '{',
      '  "summary": "Short 4-10 word title of what you accomplished",',
      '  "deliverable": "Complete, directly usable result (draft, code, summary, analysis of attached files/images, or preparation notes)",',
      '  "steps": ["Optional concrete follow-up checklist step 1", "step 2"],',
      '  "autoComplete": true',
      '}',
      'Set "autoComplete": true for digital/knowledge/writing/coding/research/planning tasks fulfilled by your deliverable.',
      'Set "autoComplete": false ONLY if the task strictly requires physical real-world presence (e.g., buy groceries, go to gym, dentist appointment) — in that case, prepare everything helpful in deliverable and steps.'
    ].join('\n');

    const promptLines = [
      `Task Title: ${task.title || 'Untitled Task'}`,
      task.notes ? `Task Notes: ${task.notes}` : '',
      task.priority ? `Priority: ${task.priority}` : '',
      task.dueDate ? `Due Date: ${task.dueDate}` : '',
      workspaceContext ? `Workspace Context: ${workspaceContext}` : '',
      (extractedAttachments && extractedAttachments.length)
        ? `Attachments (${extractedAttachments.length}): ${extractedAttachments.map(a => a.name).join(', ')}`
        : ''
    ].filter(Boolean);

    const res = await callLLM({
      provider,
      systemPrompt,
      messages: [{ role: 'user', text: promptLines.join('\n') }],
      attachments: extractedAttachments || []
    });

    const parsed = extractJsonObject(res.text);
    if (parsed && typeof parsed === 'object' && (parsed.deliverable || parsed.summary)) {
      return {
        provider,
        model: res.model,
        summary: String(parsed.summary || 'AI Deliverable'),
        deliverable: String(parsed.deliverable || ''),
        steps: Array.isArray(parsed.steps) ? parsed.steps.slice(0, 6).map(s => String(s)) : [],
        autoComplete: parsed.autoComplete !== false
      };
    }

    return {
      provider,
      model: res.model,
      summary: 'AI Deliverable',
      deliverable: res.text || 'Completed task analysis.',
      steps: [],
      autoComplete: true
    };
  }

  async function chatReply(chatHistory, workspaceContext, folderContext = null, providerOverride = null) {
    const provider = providerOverride || getConfig().provider || 'gemini';
    const aiName = getProviderDisplayName(provider);
    const scopeLine = folderContext
      ? `You are collaborating inside the shared project "${folderContext.name}".`
      : 'You are in the user\'s Personal AI Assistant chat for their entire Tasker Up! workspace.';

    const systemPrompt = [
      `You are ${aiName}, a concise, helpful teammate inside Tasker Up!.`,
      scopeLine,
      workspaceContext ? `\nCurrent Workspace Snapshot:\n${workspaceContext}` : '',
      '\nKeep chat responses crisp, friendly, and directly actionable.',
      'If the user explicitly asks you to ADD or COMPLETE tasks, include an optional block at the very end of your reply:',
      '<tasker_actions>[{"action":"add_task","title":"Task title","priority":"low|medium|high","dueDate":"YYYY-MM-DD","notes":""}]</tasker_actions>',
      'Supported actions:',
      '- {"action":"add_task","title":"...","priority":"low|medium|high","dueDate":"YYYY-MM-DD","categoryName":"...","notes":"..."}',
      '- {"action":"complete_task","taskId":"..."} or {"action":"complete_task","titleMatch":"..."}',
      'Do NOT include <tasker_actions> when the user is just chatting or asking questions.'
    ].filter(Boolean).join('\n');

    const messages = (chatHistory || [])
      .filter(m => m && !m.isSystem && m.text)
      .slice(-14)
      .map(m => ({
        role: m.isAi || m.role === 'ai' ? 'assistant' : 'user',
        text: m.isAi || m.role === 'ai'
          ? m.text
          : `${m.senderName ? m.senderName + ': ' : ''}${m.text}`
      }));

    if (!messages.length) {
      messages.push({ role: 'user', text: 'Hello!' });
    }

    const res = await callLLM({
      provider,
      systemPrompt,
      messages,
      attachments: []
    });

    const parsed = parseTaskerActions(res.text);
    return {
      provider,
      model: res.model,
      reply: parsed.reply,
      actions: parsed.actions
    };
  }

  window.TaskerAI = {
    getConfig,
    saveConfig,
    getSecrets,
    saveSecrets,
    getProviderDisplayName,
    isMcpBridgeActive,
    hasDirectBrowserTransport,
    getAntigravityEffectiveMode,
    isProviderReady,
    sha256Hex,
    generateMcpKey,
    revokeMcpKey,
    getMcpConfigSnippet,
    getMcpSetupPrompt,
    callLLM,
    testConnection,
    executeTask,
    chatReply
  };
})();
