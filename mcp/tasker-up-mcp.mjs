#!/usr/bin/env node
/**
 * Tasker Up! — Zero-Dependency MCP Server (stdio JSON-RPC 2.0)
 * Connects Antigravity, Gemini CLI, and Claude directly to Tasker Up!
 *
 * Environment variables:
 *   TASKER_UP_API_KEY      — Personal API key generated in Tasker Up! Settings (tu_live_...)
 *   TASKER_UP_PROJECT_ID   — Firebase project ID (default: "tasker-up")
 *   TASKER_UP_STORAGE_FILE — Optional local JSON file path (for offline mode / testing)
 */

import crypto from 'node:crypto';
import fs from 'node:fs';

const SERVER_NAME = 'tasker-up-mcp';
const SERVER_VERSION = '1.0.0';
const PROJECT_ID = process.env.TASKER_UP_PROJECT_ID || 'tasker-up';
const API_KEY = process.env.TASKER_UP_API_KEY || '';
const STORAGE_FILE = process.env.TASKER_UP_STORAGE_FILE || '';

function sha256Hex(input) {
  return crypto.createHash('sha256').update(String(input)).digest('hex');
}

// ==========================================
// FIRESTORE REST VALUE CODEC
// ==========================================
function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return { nullValue: null };
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(toFirestoreValue) } };
  }
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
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

function emptyWorkspace() {
  return {
    folders: [],
    categories: [],
    tasks: [],
    history: [],
    historyClearedAt: 0,
    personalAiChat: [],
    personalAiChatResetAt: 0,
    updatedAt: Date.now(),
    updatedBy: 'mcp'
  };
}

// ==========================================
// STORAGE BACKEND (LOCAL FILE OR FIRESTORE REST)
// ==========================================
function getFirestoreDocUrl() {
  if (!API_KEY) {
    throw new Error('TASKER_UP_API_KEY is not set (or specify TASKER_UP_STORAGE_FILE for local mode).');
  }
  const keyHash = sha256Hex(API_KEY);
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(PROJECT_ID)}/databases/(default)/documents/mcp_workspaces/${keyHash}`;
}

async function loadWorkspace() {
  if (STORAGE_FILE) {
    if (!fs.existsSync(STORAGE_FILE)) {
      return emptyWorkspace();
    }
    const raw = JSON.parse(fs.readFileSync(STORAGE_FILE, 'utf8'));
    return Object.assign(emptyWorkspace(), raw);
  }
  const url = getFirestoreDocUrl();
  const resp = await fetch(url);
  if (resp.status === 404) {
    return emptyWorkspace();
  }
  if (resp.status === 403) {
    throw new Error(
      `Firestore returned 403 Permission Denied for mcp_workspaces. Open https://console.firebase.google.com/project/${PROJECT_ID}/firestore/rules and add: match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; }`
    );
  }
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Firestore read failed (${resp.status}): ${errText}`);
  }
  const doc = await resp.json();
  const fields = doc.fields || {};
  const data = {};
  for (const [k, v] of Object.entries(fields)) {
    data[k] = fromFirestoreValue(v);
  }
  return Object.assign(emptyWorkspace(), data);
}

async function saveWorkspace(ws) {
  ws.updatedAt = Date.now();
  ws.updatedBy = 'mcp';

  if (STORAGE_FILE) {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(ws, null, 2), 'utf8');
    return;
  }

  const url = getFirestoreDocUrl();
  const fields = {};
  for (const [k, v] of Object.entries(ws)) {
    if (v !== undefined) fields[k] = toFirestoreValue(v);
  }
  const resp = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields })
  });
  if (resp.status === 403) {
    throw new Error(
      `Firestore returned 403 Permission Denied for mcp_workspaces. Open https://console.firebase.google.com/project/${PROJECT_ID}/firestore/rules and add: match /mcp_workspaces/{keyHash} { allow read, write: if keyHash.size() == 64; }`
    );
  }
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Firestore write failed (${resp.status}): ${errText}`);
  }
}

// ==========================================
// MCP TOOL DEFINITIONS
// ==========================================
const TOOLS = [
  {
    name: 'list_tasks',
    description: 'List tasks from Tasker Up! with optional folder, category, status, or search filters.',
    inputSchema: {
      type: 'object',
      properties: {
        folderName: { type: 'string', description: 'Optional project folder name filter.' },
        categoryName: { type: 'string', description: 'Optional category name filter.' },
        status: { type: 'string', enum: ['all', 'active', 'completed'], description: 'Filter by completion status.' },
        search: { type: 'string', description: 'Substring search in task title or notes.' }
      }
    }
  },
  {
    name: 'add_task',
    description: 'Add a new task to Tasker Up! and log it in Activity History.',
    inputSchema: {
      type: 'object',
      required: ['title'],
      properties: {
        title: { type: 'string', description: 'Task title.' },
        notes: { type: 'string', description: 'Optional detailed notes.' },
        folderName: { type: 'string', description: 'Target folder name (created automatically if missing).' },
        categoryName: { type: 'string', description: 'Target category name (created automatically if missing).' },
        priority: { type: 'string', enum: ['low', 'medium', 'high'], description: 'Task priority (default: medium).' },
        dueDate: { type: 'string', description: 'Optional due date in YYYY-MM-DD format.' }
      }
    }
  },
  {
    name: 'complete_task',
    description: 'Mark a task completed or active by taskId or titleMatch, updating Activity History.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: { type: 'string', description: 'Exact ID of the task.' },
        titleMatch: { type: 'string', description: 'Case-insensitive substring match against task title.' },
        completed: { type: 'boolean', description: 'Set to true to complete (default), false to reopen.' }
      }
    }
  },
  {
    name: 'update_task',
    description: 'Update an existing task title, notes, priority, due date, folder, or category.',
    inputSchema: {
      type: 'object',
      required: ['taskId'],
      properties: {
        taskId: { type: 'string' },
        title: { type: 'string' },
        notes: { type: 'string' },
        priority: { type: 'string', enum: ['low', 'medium', 'high'] },
        dueDate: { type: 'string' },
        folderName: { type: 'string' },
        categoryName: { type: 'string' }
      }
    }
  },
  {
    name: 'delete_task',
    description: 'Delete a task by its ID.',
    inputSchema: {
      type: 'object',
      required: ['taskId'],
      properties: {
        taskId: { type: 'string' }
      }
    }
  },
  {
    name: 'list_projects',
    description: 'List all project folders and categories with active task counts.',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'create_folder',
    description: 'Create a new project folder.',
    inputSchema: {
      type: 'object',
      required: ['name'],
      properties: {
        name: { type: 'string' },
        desc: { type: 'string' },
        icon: { type: 'string' }
      }
    }
  },
  {
    name: 'create_category',
    description: 'Create a new category optionally nested inside a folder.',
    inputSchema: {
      type: 'object',
      required: ['name'],
      properties: {
        name: { type: 'string' },
        folderName: { type: 'string' },
        icon: { type: 'string' },
        color: { type: 'string' }
      }
    }
  },
  {
    name: 'get_history',
    description: 'Retrieve recent Activity History events from Tasker Up!.',
    inputSchema: {
      type: 'object',
      properties: {
        limit: { type: 'number', description: 'Maximum number of events to return (default: 20).' }
      }
    }
  },
  {
    name: 'get_chat_messages',
    description: 'Read personal AI chat messages, collaborative project chat messages, and pending AI tasks awaiting MCP execution.',
    inputSchema: {
      type: 'object',
      properties: {
        folderName: { type: 'string', description: 'Optional project folder name filter.' },
        limit: { type: 'number', description: 'Maximum messages to return per chat (default: 20).' },
        pendingOnly: { type: 'boolean', description: 'If true, only return chats/messages awaiting an MCP reply.' }
      }
    }
  },
  {
    name: 'reply_to_chat',
    description: 'Send an AI reply back into Tasker Up! Personal AI Chat or a collaborative project chat.',
    inputSchema: {
      type: 'object',
      required: ['reply'],
      properties: {
        reply: { type: 'string', description: 'The reply text to post into Tasker Up! Chat.' },
        folderId: { type: 'string', description: 'Optional project folder ID (omit or pass __personal_ai__ for Personal AI Chat).' },
        folderName: { type: 'string', description: 'Optional project folder name (alternative to folderId).' },
        replyToId: { type: 'string', description: 'Optional message ID being replied to.' },
        senderName: { type: 'string', description: 'Optional display name (default: Antigravity AI).' }
      }
    }
  },
  {
    name: 'submit_task_deliverable',
    description: 'Submit an AI deliverable and optional checklist steps for a Tasker Up! task, clearing awaitingMcpExecution.',
    inputSchema: {
      type: 'object',
      required: ['taskId', 'deliverable'],
      properties: {
        taskId: { type: 'string', description: 'ID of the task.' },
        summary: { type: 'string', description: 'Short title summarizing the deliverable.' },
        deliverable: { type: 'string', description: 'Complete deliverable text or notes.' },
        steps: { type: 'array', items: { type: 'string' }, description: 'Optional follow-up checklist steps.' },
        autoComplete: { type: 'boolean', description: 'Whether to mark the task completed (default: true).' }
      }
    }
  }
];

function recordTaskHistory(ws, action, task) {
  if (!Array.isArray(ws.history)) ws.history = [];
  const folder = task.folderId ? (ws.folders || []).find(f => f && f.id === task.folderId) : null;
  const cat = task.categoryId ? (ws.categories || []).find(c => c && c.id === task.categoryId) : null;
  const ts = action === 'completed' ? (task.completedAt || Date.now()) : (task.createdAt || Date.now());
  ws.history.unshift({
    id: 'hist-' + ts + '-' + Math.random().toString(36).slice(2, 7),
    action,
    taskId: task.id,
    taskTitle: task.title || 'Untitled Task',
    folderId: task.folderId || null,
    folderName: folder ? folder.name : null,
    folderIcon: folder ? (folder.icon || '📁') : null,
    folderColor: folder ? (folder.color || '#6366f1') : null,
    categoryId: task.categoryId || null,
    categoryName: cat ? cat.name : null,
    categoryIcon: cat ? (cat.icon || '🏷️') : null,
    categoryColor: cat ? (cat.color || '#6366f1') : null,
    priority: task.priority || 'medium',
    actorName: 'MCP Agent',
    actorEmail: 'mcp@taskerup.io',
    actorRole: 'ai',
    timestamp: ts,
    recordedAt: Date.now()
  });
}

function recordSystemHistory(ws, action, extra) {
  if (!Array.isArray(ws.history)) ws.history = [];
  const ts = Date.now();
  ws.history.unshift(Object.assign({
    id: 'hist-' + ts + '-' + Math.random().toString(36).slice(2, 7),
    action,
    taskId: null,
    actorName: 'MCP Agent',
    actorEmail: 'mcp@taskerup.io',
    actorRole: 'ai',
    timestamp: ts,
    recordedAt: ts
  }, extra));
}

async function handleToolCall(name, args = {}) {
  const ws = await loadWorkspace();
  ws.folders = Array.isArray(ws.folders) ? ws.folders : [];
  ws.categories = Array.isArray(ws.categories) ? ws.categories : [];
  ws.tasks = Array.isArray(ws.tasks) ? ws.tasks : [];
  ws.history = Array.isArray(ws.history) ? ws.history : [];

  if (name === 'list_tasks') {
    let tasks = ws.tasks.slice();
    if (args.status === 'active') tasks = tasks.filter(t => !t.completed);
    else if (args.status === 'completed') tasks = tasks.filter(t => !!t.completed);

    if (args.folderName) {
      const f = ws.folders.find(x => x && x.name && x.name.toLowerCase() === args.folderName.toLowerCase());
      tasks = f ? tasks.filter(t => t.folderId === f.id) : [];
    }
    if (args.categoryName) {
      const c = ws.categories.find(x => x && x.name && x.name.toLowerCase() === args.categoryName.toLowerCase());
      tasks = c ? tasks.filter(t => t.categoryId === c.id) : [];
    }
    if (args.search) {
      const q = args.search.toLowerCase();
      tasks = tasks.filter(t =>
        (t.title && t.title.toLowerCase().includes(q)) ||
        (t.notes && t.notes.toLowerCase().includes(q))
      );
    }
    return {
      count: tasks.length,
      tasks: tasks.map(t => ({
        id: t.id,
        title: t.title,
        notes: t.notes || '',
        priority: t.priority || 'medium',
        dueDate: t.dueDate || null,
        completed: !!t.completed,
        folderName: (ws.folders.find(f => f && f.id === t.folderId) || {}).name || null,
        categoryName: (ws.categories.find(c => c && c.id === t.categoryId) || {}).name || null
      }))
    };
  }

  if (name === 'add_task') {
    let folderId = null;
    if (args.folderName) {
      let folder = ws.folders.find(f => f && f.name && f.name.toLowerCase() === args.folderName.toLowerCase());
      if (!folder) {
        folder = {
          id: 'folder-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name: args.folderName,
          desc: 'Created via MCP',
          color: '#6366f1',
          icon: '📁',
          isCollaborative: false,
          createdAt: Date.now()
        };
        ws.folders.push(folder);
        recordSystemHistory(ws, 'folder_created', {
          taskTitle: folder.name,
          folderId: folder.id,
          folderName: folder.name,
          folderIcon: folder.icon,
          folderColor: folder.color,
          dedupeKey: 'folder-created:' + folder.id
        });
      }
      folderId = folder.id;
    }

    let categoryId = null;
    if (args.categoryName) {
      let cat = ws.categories.find(c => c && c.name && c.name.toLowerCase() === args.categoryName.toLowerCase() && (folderId ? c.folderId === folderId : true))
             || ws.categories.find(c => c && c.name && c.name.toLowerCase() === args.categoryName.toLowerCase());
      if (!cat) {
        cat = {
          id: 'cat-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name: args.categoryName,
          color: '#8b5cf6',
          icon: '🏷️',
          folderId
        };
        ws.categories.push(cat);
        recordSystemHistory(ws, 'category_created', {
          taskTitle: cat.name,
          categoryId: cat.id,
          categoryName: cat.name,
          categoryIcon: cat.icon,
          categoryColor: cat.color,
          folderId,
          folderName: folderId ? ((ws.folders.find(f => f && f.id === folderId) || {}).name || null) : null,
          dedupeKey: 'cat-created:' + cat.id
        });
      }
      categoryId = cat.id;
    }

    const now = Date.now();
    const task = {
      id: 'task-' + now + '-' + Math.random().toString(36).slice(2, 6),
      title: String(args.title).trim(),
      notes: args.notes ? String(args.notes) : '',
      folderId,
      categoryId,
      priority: ['low', 'medium', 'high'].includes(args.priority) ? args.priority : 'medium',
      dueDate: args.dueDate || '',
      completed: false,
      completedAt: null,
      createdBy: { name: 'MCP Agent', email: 'mcp@taskerup.io', role: 'ai' },
      starred: args.priority === 'high',
      createdAt: now
    };
    ws.tasks.unshift(task);
    recordTaskHistory(ws, 'added', task);
    await saveWorkspace(ws);
    return { added: true, task };
  }

  if (name === 'complete_task') {
    const task = args.taskId
      ? ws.tasks.find(t => t && t.id === args.taskId)
      : ws.tasks.find(t => t && t.title && args.titleMatch && t.title.toLowerCase().includes(args.titleMatch.toLowerCase()));
    if (!task) throw new Error('Task not found.');
    const completed = args.completed !== false;
    task.completed = completed;
    if (completed) {
      task.completedAt = Date.now();
      task.completedBy = { name: 'MCP Agent', email: 'mcp@taskerup.io', role: 'ai', at: task.completedAt };
      recordTaskHistory(ws, 'completed', task);
    } else {
      task.completedAt = null;
      task.completedBy = null;
      ws.history = ws.history.filter(h => !(h && h.taskId === task.id && h.action === 'completed'));
    }
    await saveWorkspace(ws);
    return { updated: true, task };
  }

  if (name === 'update_task') {
    const task = ws.tasks.find(t => t && t.id === args.taskId);
    if (!task) throw new Error('Task not found.');
    if (args.title !== undefined) task.title = String(args.title).trim();
    if (args.notes !== undefined) task.notes = String(args.notes);
    if (args.priority && ['low', 'medium', 'high'].includes(args.priority)) task.priority = args.priority;
    if (args.dueDate !== undefined) task.dueDate = String(args.dueDate);
    if (args.folderName !== undefined) {
      const f = ws.folders.find(x => x && x.name && x.name.toLowerCase() === args.folderName.toLowerCase());
      task.folderId = f ? f.id : null;
    }
    if (args.categoryName !== undefined) {
      const c = ws.categories.find(x => x && x.name && x.name.toLowerCase() === args.categoryName.toLowerCase());
      task.categoryId = c ? c.id : null;
    }
    await saveWorkspace(ws);
    return { updated: true, task };
  }

  if (name === 'delete_task') {
    const idx = ws.tasks.findIndex(t => t && t.id === args.taskId);
    if (idx === -1) throw new Error('Task not found.');
    const [removed] = ws.tasks.splice(idx, 1);
    await saveWorkspace(ws);
    return { deleted: true, id: removed.id, title: removed.title };
  }

  if (name === 'list_projects') {
    return {
      folders: ws.folders.map(f => ({
        id: f.id,
        name: f.name,
        icon: f.icon || '📁',
        isCollaborative: !!f.isCollaborative,
        openTasks: ws.tasks.filter(t => t && t.folderId === f.id && !t.completed).length,
        categories: ws.categories.filter(c => c && c.folderId === f.id).map(c => ({ id: c.id, name: c.name, icon: c.icon || '🏷️' }))
      })),
      generalCategories: ws.categories.filter(c => !c.folderId).map(c => ({ id: c.id, name: c.name, icon: c.icon || '🏷️' }))
    };
  }

  if (name === 'create_folder') {
    const folder = {
      id: 'folder-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: String(args.name).trim(),
      desc: args.desc ? String(args.desc) : '',
      color: '#6366f1',
      icon: args.icon || '📁',
      isCollaborative: false,
      createdAt: Date.now()
    };
    ws.folders.push(folder);
    recordSystemHistory(ws, 'folder_created', {
      taskTitle: folder.name,
      folderId: folder.id,
      folderName: folder.name,
      folderIcon: folder.icon,
      folderColor: folder.color,
      dedupeKey: 'folder-created:' + folder.id
    });
    await saveWorkspace(ws);
    return { created: true, folder };
  }

  if (name === 'create_category') {
    let folderId = null;
    if (args.folderName) {
      const f = ws.folders.find(x => x && x.name && x.name.toLowerCase() === args.folderName.toLowerCase());
      folderId = f ? f.id : null;
    }
    const cat = {
      id: 'cat-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: String(args.name).trim(),
      color: args.color || '#8b5cf6',
      icon: args.icon || '🏷️',
      folderId
    };
    ws.categories.push(cat);
    recordSystemHistory(ws, 'category_created', {
      taskTitle: cat.name,
      categoryId: cat.id,
      categoryName: cat.name,
      categoryIcon: cat.icon,
      categoryColor: cat.color,
      folderId,
      dedupeKey: 'cat-created:' + cat.id
    });
    await saveWorkspace(ws);
    return { created: true, category: cat };
  }

  if (name === 'get_history') {
    const limit = Math.max(1, Math.min(100, Number(args.limit) || 20));
    return {
      total: ws.history.length,
      events: ws.history.slice(0, limit)
    };
  }

  if (name === 'get_chat_messages') {
    const lim = Math.max(1, Math.min(100, Number(args.limit) || 20));
    const personalMessages = Array.isArray(ws.personalAiChat) ? ws.personalAiChat : [];
    const pendingPersonal = personalMessages.filter(m => m && !m.isSystem && !m.isAi && m.role !== 'ai' && m.awaitingMcpReply);
    const folderFilter = args.folderName ? String(args.folderName).toLowerCase() : '';
    const projectChats = (ws.folders || [])
      .filter(f => f && (!folderFilter || (f.name && f.name.toLowerCase() === folderFilter)))
      .map(f => {
        const chatArr = Array.isArray(f.chat) ? f.chat : [];
        const pendingCount = chatArr.filter(m => m && !m.isSystem && !m.isAi && m.role !== 'ai' && m.awaitingMcpReply).length;
        return {
          folderId: f.id,
          folderName: f.name,
          aiEnabled: !!f.aiEnabled,
          aiChatMode: f.aiChatMode || 'all',
          pendingCount,
          messages: chatArr.slice(-lim)
        };
      });
    const pendingTasks = (ws.tasks || [])
      .filter(t => t && t.awaitingMcpExecution)
      .map(t => ({
        id: t.id,
        title: t.title,
        notes: t.notes || '',
        priority: t.priority || 'medium',
        folderId: t.folderId || null
      }));
    return {
      personalChat: {
        pendingCount: pendingPersonal.length,
        messages: args.pendingOnly ? pendingPersonal : personalMessages.slice(-lim)
      },
      projectChats: args.pendingOnly ? projectChats.filter(p => p.pendingCount > 0) : projectChats,
      pendingTasks
    };
  }

  if (name === 'reply_to_chat') {
    const replyText = String(args.reply || '').trim();
    if (!replyText) throw new Error('reply text is required.');
    let targetFolder = null;
    if (args.folderId && args.folderId !== '__personal_ai__') {
      targetFolder = (ws.folders || []).find(f => f && f.id === args.folderId);
      if (!targetFolder) throw new Error(`Folder not found: ${args.folderId}`);
    } else if (args.folderName) {
      const needle = String(args.folderName).toLowerCase();
      targetFolder = (ws.folders || []).find(f => f && f.name && f.name.toLowerCase() === needle);
      if (!targetFolder) throw new Error(`Folder not found: ${args.folderName}`);
    }

    const aiMsg = {
      id: 'msg-ai-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      replyToId: args.replyToId || null,
      senderName: args.senderName ? String(args.senderName) : 'Antigravity AI',
      senderEmail: 'ai@taskerup.io',
      role: 'ai',
      isAi: true,
      text: replyText,
      createdAt: Date.now()
    };

    if (targetFolder) {
      if (!Array.isArray(targetFolder.chat)) targetFolder.chat = [];
      targetFolder.chat.forEach(m => { if (m && m.awaitingMcpReply) m.awaitingMcpReply = false; });
      targetFolder.chat.push(aiMsg);
    } else {
      if (!Array.isArray(ws.personalAiChat)) ws.personalAiChat = [];
      ws.personalAiChat.forEach(m => { if (m && m.awaitingMcpReply) m.awaitingMcpReply = false; });
      ws.personalAiChat.push(aiMsg);
    }
    await saveWorkspace(ws);
    return {
      sent: true,
      target: targetFolder ? targetFolder.name : 'personal',
      message: aiMsg
    };
  }

  if (name === 'submit_task_deliverable') {
    const t = (ws.tasks || []).find(x => x && x.id === args.taskId);
    if (!t) throw new Error(`Task not found: ${args.taskId}`);
    t.aiStatus = 'done';
    t.aiProvider = 'antigravity';
    t.aiSummary = String(args.summary || 'Antigravity Deliverable');
    t.aiOutput = String(args.deliverable || '');
    t.aiSteps = Array.isArray(args.steps) ? args.steps.map(s => ({ text: String(s), done: false })) : [];
    t.awaitingMcpExecution = false;
    if (args.autoComplete !== false && !t.completed) {
      t.completed = true;
      t.completedAt = Date.now();
      t.completedBy = {
        name: 'Antigravity AI',
        email: 'ai@taskerup.io',
        role: 'ai',
        at: t.completedAt
      };
      recordTaskHistory(ws, 'completed', t);
    }
    await saveWorkspace(ws);
    return { updated: true, id: t.id, title: t.title, completed: t.completed };
  }

  throw new Error(`Unknown tool: ${name}`);
}

// ==========================================
// STDIO JSON-RPC 2.0 TRANSPORT (Auto-Framing)
// ==========================================
let useContentLength = false;

function writeMessage(msgObj) {
  const json = JSON.stringify(msgObj);
  if (useContentLength) {
    const len = Buffer.byteLength(json, 'utf8');
    process.stdout.write(`Content-Length: ${len}\r\n\r\n${json}`);
  } else {
    process.stdout.write(json + '\n');
  }
}

async function handleRpc(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;

  if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
    return;
  }

  if (method === 'initialize') {
    writeMessage({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: (params && params.protocolVersion) || '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_NAME, version: SERVER_VERSION }
      }
    });
    return;
  }

  if (method === 'ping') {
    writeMessage({ jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    writeMessage({
      jsonrpc: '2.0',
      id,
      result: { tools: TOOLS }
    });
    return;
  }

  if (method === 'tools/call') {
    try {
      const result = await handleToolCall(params && params.name, (params && params.arguments) || {});
      writeMessage({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }]
        }
      });
    } catch (err) {
      writeMessage({
        jsonrpc: '2.0',
        id,
        result: {
          isError: true,
          content: [{ type: 'text', text: err && err.message ? err.message : String(err) }]
        }
      });
    }
    return;
  }

  if (id !== undefined && id !== null) {
    writeMessage({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  }
}

let rawBuffer = Buffer.alloc(0);

function drainBuffer() {
  while (rawBuffer.length > 0) {
    const preview = rawBuffer.toString('utf8', 0, Math.min(rawBuffer.length, 32));
    if (preview.startsWith('Content-Length:')) {
      useContentLength = true;
      const headerEnd = rawBuffer.indexOf('\r\n\r\n');
      const altEnd = headerEnd === -1 ? rawBuffer.indexOf('\n\n') : -1;
      const splitIdx = headerEnd !== -1 ? headerEnd : altEnd;
      const sepLen = headerEnd !== -1 ? 4 : 2;
      if (splitIdx === -1) return;
      const headerStr = rawBuffer.toString('utf8', 0, splitIdx);
      const match = headerStr.match(/Content-Length:\s*(\d+)/i);
      if (!match) {
        rawBuffer = rawBuffer.subarray(splitIdx + sepLen);
        continue;
      }
      const length = parseInt(match[1], 10);
      const totalNeeded = splitIdx + sepLen + length;
      if (rawBuffer.length < totalNeeded) return;
      const bodyStr = rawBuffer.toString('utf8', splitIdx + sepLen, totalNeeded);
      rawBuffer = rawBuffer.subarray(totalNeeded);
      try {
        handleRpc(JSON.parse(bodyStr));
      } catch (e) {}
    } else {
      const nlIdx = rawBuffer.indexOf('\n');
      if (nlIdx === -1) return;
      const line = rawBuffer.toString('utf8', 0, nlIdx).trim();
      rawBuffer = rawBuffer.subarray(nlIdx + 1);
      if (!line) continue;
      try {
        handleRpc(JSON.parse(line));
      } catch (e) {}
    }
  }
}

process.stdin.on('data', (chunk) => {
  rawBuffer = Buffer.concat([rawBuffer, chunk]);
  drainBuffer();
});

process.stdin.resume();
