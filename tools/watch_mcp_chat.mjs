#!/usr/bin/env node
/**
 * Tasker Up! — Zero-Dependency MCP Chat Watcher & Reply Helper
 * Lets an active Antigravity session reactively wake up when a user sends a
 * message in Tasker Up!'s Chat or requests task execution over MCP (no Gemini API key needed).
 *
 * Reads TASKER_UP_API_KEY and TASKER_UP_PROJECT_ID from env, or falls back to
 * ~/.gemini/config/mcp_config.json (mcpServers['tasker-up'].env).
 *
 * Subcommands:
 *   node tools/watch_mcp_chat.mjs watch [--timeout 1800] [--interval 2000]
 *   node tools/watch_mcp_chat.mjs reply --text "..." [--folder-id ID] [--folder-name NAME] [--reply-to MSG_ID] [--sender NAME]
 *   node tools/watch_mcp_chat.mjs deliver --task-id ID --summary "..." --deliverable "..." [--steps "a||b"] [--no-autocomplete]
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MCP_SERVER_PATH = path.resolve(__dirname, '..', 'mcp', 'tasker-up-mcp.mjs');

function sha256Hex(str) {
  return crypto.createHash('sha256').update(String(str || '')).digest('hex');
}

function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('nullValue' in val) return null;
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('stringValue' in val) return String(val.stringValue);
  if ('timestampValue' in val) return new Date(val.timestampValue).getTime();
  if ('arrayValue' in val) {
    return Array.isArray(val.arrayValue.values)
      ? val.arrayValue.values.map(fromFirestoreValue)
      : [];
  }
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return null;
}

function resolveCredentials() {
  let apiKey = process.env.TASKER_UP_API_KEY || '';
  let projectId = process.env.TASKER_UP_PROJECT_ID || '';
  const storageFile = process.env.TASKER_UP_STORAGE_FILE || '';

  if (!apiKey && !storageFile) {
    const cfgCandidates = [
      path.join(os.homedir(), '.gemini', 'config', 'mcp_config.json'),
      path.join(os.homedir(), '.gemini', 'antigravity-ide', 'mcp_config.json')
    ];
    for (const cfgPath of cfgCandidates) {
      if (fs.existsSync(cfgPath)) {
        try {
          const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
          const env = parsed && parsed.mcpServers && parsed.mcpServers['tasker-up'] && parsed.mcpServers['tasker-up'].env;
          if (env && env.TASKER_UP_API_KEY) {
            apiKey = String(env.TASKER_UP_API_KEY);
            projectId = projectId || String(env.TASKER_UP_PROJECT_ID || 'tasker-up');
            break;
          }
        } catch (e) {}
      }
    }
  }

  return {
    apiKey,
    projectId: projectId || 'tasker-up',
    storageFile
  };
}

function parseFlags(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok.startsWith('--')) {
      const key = tok.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        out[key] = next;
        i++;
      } else {
        out[key] = true;
      }
    } else {
      out._.push(tok);
    }
  }
  return out;
}

async function fetchWorkspace(creds) {
  if (creds.storageFile) {
    if (!fs.existsSync(creds.storageFile)) return { tasks: [], folders: [], personalAiChat: [] };
    return JSON.parse(fs.readFileSync(creds.storageFile, 'utf8'));
  }
  if (!creds.apiKey) {
    throw new Error('TASKER_UP_API_KEY not found in environment or ~/.gemini/config/mcp_config.json');
  }
  const keyHash = sha256Hex(creds.apiKey);
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(creds.projectId)}/databases/(default)/documents/mcp_workspaces/${keyHash}`;
  const resp = await fetch(url);
  if (resp.status === 404) return { tasks: [], folders: [], personalAiChat: [] };
  if (resp.status === 403) {
    throw new Error(`Firestore 403 Permission Denied for mcp_workspaces. Publish rules at https://console.firebase.google.com/project/${creds.projectId}/firestore/rules`);
  }
  if (!resp.ok) {
    throw new Error(`Firestore read failed (${resp.status}): ${await resp.text().catch(() => '')}`);
  }
  const doc = await resp.json();
  const fields = doc.fields || {};
  const data = {};
  for (const [k, v] of Object.entries(fields)) {
    data[k] = fromFirestoreValue(v);
  }
  return data;
}

function isHumanMessage(m) {
  return Boolean(m && !m.isSystem && !m.isAi && m.role !== 'ai' && m.senderEmail !== 'ai@taskerup.io' && m.text);
}

function collectPending(ws, seenIds, isInitialPoll) {
  const personal = Array.isArray(ws.personalAiChat) ? ws.personalAiChat : [];
  const folders = Array.isArray(ws.folders) ? ws.folders : [];
  const tasks = Array.isArray(ws.tasks) ? ws.tasks : [];

  const pendingPersonal = [];
  for (const m of personal) {
    if (!isHumanMessage(m)) continue;
    const key = 'personal:' + (m.id || m.createdAt);
    if (m.awaitingMcpReply) {
      pendingPersonal.push(m);
    } else if (!isInitialPoll && !seenIds.has(key)) {
      pendingPersonal.push(m);
    }
    seenIds.add(key);
  }
  const lastPersonalNonSys = [...personal].reverse().find(m => m && !m.isSystem);
  if (isHumanMessage(lastPersonalNonSys) && !pendingPersonal.some(x => x.id === lastPersonalNonSys.id)) {
    pendingPersonal.push(lastPersonalNonSys);
  }

  const pendingProject = [];
  for (const f of folders) {
    if (!f || !Array.isArray(f.chat)) continue;
    const msgs = [];
    for (const m of f.chat) {
      if (!isHumanMessage(m)) continue;
      const key = `folder:${f.id}:${m.id || m.createdAt}`;
      if (m.awaitingMcpReply) {
        msgs.push(m);
      } else if (!isInitialPoll && f.aiEnabled && !seenIds.has(key)) {
        msgs.push(m);
      }
      seenIds.add(key);
    }
    if (f.aiEnabled) {
      const lastNonSys = [...f.chat].reverse().find(m => m && !m.isSystem);
      const mentionOk = f.aiChatMode !== 'mention' || /@(ai|gemini|claude|antigravity)\b/i.test((lastNonSys && lastNonSys.text) || '');
      if (isHumanMessage(lastNonSys) && mentionOk && !msgs.some(x => x.id === lastNonSys.id)) {
        msgs.push(lastNonSys);
      }
    }
    if (msgs.length) {
      pendingProject.push({ folderId: f.id, folderName: f.name, aiEnabled: !!f.aiEnabled, messages: msgs });
    }
  }

  const pendingTasks = tasks
    .filter(t => t && t.awaitingMcpExecution)
    .map(t => ({
      id: t.id,
      title: t.title,
      notes: t.notes || '',
      priority: t.priority || 'medium',
      folderId: t.folderId || null
    }));

  return { pendingPersonal, pendingProject, pendingTasks };
}

function callMcpTool(creds, toolName, args) {
  return new Promise((resolve, reject) => {
    const env = Object.assign({}, process.env);
    if (creds.apiKey) env.TASKER_UP_API_KEY = creds.apiKey;
    if (creds.projectId) env.TASKER_UP_PROJECT_ID = creds.projectId;
    if (creds.storageFile) env.TASKER_UP_STORAGE_FILE = creds.storageFile;

    const child = spawn(process.execPath, [MCP_SERVER_PATH], { env, stdio: ['pipe', 'pipe', 'pipe'] });
    let buf = '';
    let stderr = '';
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        child.kill();
        reject(new Error('MCP call timed out'));
      }
    }, 20000);

    child.stderr.on('data', d => { stderr += d.toString(); });
    child.stdout.on('data', d => {
      buf += d.toString();
      const lines = buf.split('\n');
      buf = lines.pop();
      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const msg = JSON.parse(line);
          if (msg.id === 2) {
            settled = true;
            clearTimeout(timer);
            child.kill();
            if (msg.error) return reject(new Error(msg.error.message || JSON.stringify(msg.error)));
            if (msg.result && msg.result.isError) {
              const txt = msg.result.content && msg.result.content[0] ? msg.result.content[0].text : 'MCP tool error';
              return reject(new Error(txt));
            }
            const txt = msg.result && msg.result.content && msg.result.content[0] ? msg.result.content[0].text : '{}';
            try { return resolve(JSON.parse(txt)); } catch (e) { return resolve({ raw: txt }); }
          }
        } catch (e) {}
      }
    });
    child.on('error', err => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(err);
      }
    });
    child.on('exit', code => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(new Error(`MCP server exited unexpectedly (${code}): ${stderr}`));
      }
    });

    child.stdin.write(JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'watch-mcp-chat', version: '1.0' } }
    }) + '\n');
    child.stdin.write(JSON.stringify({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: { name: toolName, arguments: args }
    }) + '\n');
  });
}

async function runWatch(creds, flags) {
  const timeoutSec = Math.max(5, Number(flags.timeout) || 86400);
  const intervalMs = Math.max(500, Number(flags.interval) || 2000);
  const deadline = Date.now() + timeoutSec * 1000;
  const seenIds = new Set();
  let isInitialPoll = true;

  while (Date.now() < deadline) {
    try {
      const ws = await fetchWorkspace(creds);
      const { pendingPersonal, pendingProject, pendingTasks } = collectPending(ws, seenIds, isInitialPoll);
      isInitialPoll = false;
      if (pendingPersonal.length || pendingProject.length || pendingTasks.length) {
        console.log(JSON.stringify({
          event: 'incoming',
          pendingPersonal,
          pendingProject,
          pendingTasks
        }, null, 2));
        return;
      }
    } catch (err) {
      if (String(err && err.message).includes('403')) {
        console.error(err.message);
        process.exitCode = 1;
        return;
      }
      // Transient network hiccup — keep polling
    }
    await new Promise(r => setTimeout(r, intervalMs));
  }

  console.log(JSON.stringify({ event: 'timeout' }));
  return;
}

async function main() {
  const flags = parseFlags(process.argv.slice(2));
  const cmd = flags._[0] || 'watch';
  const creds = resolveCredentials();

  if (cmd === 'watch') {
    await runWatch(creds, flags);
    return;
  }

  if (cmd === 'reply') {
    const replyText = flags['text-file']
      ? fs.readFileSync(String(flags['text-file']), 'utf8').trim()
      : (flags.text ? String(flags.text) : '');
    if (!replyText) {
      console.error('Missing --text "..." or --text-file <path>');
      process.exitCode = 1;
      return;
    }
    const args = { reply: replyText };
    if (flags['folder-id']) args.folderId = String(flags['folder-id']);
    if (flags['folder-name']) args.folderName = String(flags['folder-name']);
    if (flags['reply-to']) args.replyToId = String(flags['reply-to']);
    if (flags.sender) args.senderName = String(flags.sender);
    const res = await callMcpTool(creds, 'reply_to_chat', args);
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  if (cmd === 'deliver') {
    const deliverableText = flags['deliverable-file']
      ? fs.readFileSync(String(flags['deliverable-file']), 'utf8').trim()
      : (flags.deliverable ? String(flags.deliverable) : '');
    if (!flags['task-id'] || !deliverableText) {
      console.error('Missing --task-id and/or --deliverable / --deliverable-file');
      process.exitCode = 1;
      return;
    }
    const args = {
      taskId: String(flags['task-id']),
      summary: flags.summary ? String(flags.summary) : 'Antigravity Deliverable',
      deliverable: deliverableText,
      autoComplete: !flags['no-autocomplete']
    };
    if (flags.steps) {
      args.steps = String(flags.steps).split('||').map(s => s.trim()).filter(Boolean);
    }
    const res = await callMcpTool(creds, 'submit_task_deliverable', args);
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  console.error(`Unknown subcommand: ${cmd}. Use watch, reply, or deliver.`);
  process.exit(1);
}

main().catch(err => {
  console.error(err && err.message ? err.message : String(err));
  process.exit(1);
});
