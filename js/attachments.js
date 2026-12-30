/**
 * TASKER UP! — Task Image & File Attachments Module
 * Stores full file/image blobs in IndexedDB (with in-memory fallback),
 * generates lightweight thumbnails for fast rendering, hydrates JSON backups,
 * extracts multimodal content for AI providers, and powers the lightbox viewer.
 */
(function () {
  'use strict';

  const DB_NAME = 'tasker_up_attachments_v1';
  const DB_VERSION = 1;
  const STORE_NAME = 'blobs';
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB per file
  const INLINE_DATA_THRESHOLD = 65536; // 64 KB
  const THUMB_MAX_DIM = 220;
  const FULL_MAX_DIM = 1600;
  const COMPRESS_SIZE_THRESHOLD = 450 * 1024; // 450 KB
  const MAX_AI_ATTACHMENTS = 4;
  const MAX_AI_TEXT_CHARS = 12000;
  const MAX_AI_PDF_BYTES = 3 * 1024 * 1024; // 3 MB

  let dbPromise = null;
  const memoryFallback = new Map();

  // ==========================================
  // 1. INDEXEDDB STORAGE LAYER
  // ==========================================
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      if (typeof indexedDB === 'undefined') {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = (e) => {
          resolve(e.target.result);
        };
        req.onerror = () => {
          resolve(null);
        };
      } catch (err) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function saveBlob(id, dataUrl) {
    if (!id || !dataUrl) return false;
    memoryFallback.set(id, dataUrl);
    const db = await openDB();
    if (!db) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ id, dataUrl, savedAt: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (err) {
        resolve(false);
      }
    });
  }

  async function getBlob(id) {
    if (!id) return null;
    if (memoryFallback.has(id)) return memoryFallback.get(id);
    const db = await openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(id);
        req.onsuccess = () => {
          const val = req.result ? req.result.dataUrl : null;
          if (val) memoryFallback.set(id, val);
          resolve(val);
        };
        req.onerror = () => resolve(null);
      } catch (err) {
        resolve(null);
      }
    });
  }

  async function deleteBlob(id) {
    if (!id) return;
    memoryFallback.delete(id);
    const db = await openDB();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (err) {
        resolve();
      }
    });
  }

  async function deleteMany(ids) {
    if (!Array.isArray(ids) || !ids.length) return;
    for (const id of ids) {
      await deleteBlob(id);
    }
  }

  // ==========================================
  // 2. FILE HELPERS & MIME DETECTION
  // ==========================================
  function guessMimeFromExt(name) {
    const ext = ((name || '').split('.').pop() || '').toLowerCase();
    const map = {
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      gif: 'image/gif',
      webp: 'image/webp',
      svg: 'image/svg+xml',
      bmp: 'image/bmp',
      avif: 'image/avif',
      pdf: 'application/pdf',
      txt: 'text/plain',
      md: 'text/markdown',
      csv: 'text/csv',
      json: 'application/json',
      js: 'text/javascript',
      mjs: 'text/javascript',
      ts: 'text/typescript',
      py: 'text/x-python',
      html: 'text/html',
      css: 'text/css',
      xml: 'application/xml',
      yml: 'text/yaml',
      yaml: 'text/yaml',
      log: 'text/plain',
      sql: 'application/sql',
      zip: 'application/zip',
      tar: 'application/x-tar',
      gz: 'application/gzip',
      '7z': 'application/x-7z-compressed',
      doc: 'application/msword',
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      xls: 'application/vnd.ms-excel',
      xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      ppt: 'application/vnd.ms-powerpoint',
      pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      mp3: 'audio/mpeg',
      wav: 'audio/wav',
      ogg: 'audio/ogg',
      mp4: 'video/mp4',
      webm: 'video/webm'
    };
    return map[ext] || 'application/octet-stream';
  }

  function isImageMeta(name, type) {
    return /^image\//i.test(type || '') || /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(name || '');
  }

  function isTextLike(name, type) {
    const t = (type || '').toLowerCase();
    if (t.startsWith('text/')) return true;
    if (t === 'application/json' || t === 'application/xml' || t === 'application/sql' || t === 'application/javascript') return true;
    return /\.(txt|md|markdown|csv|json|js|mjs|ts|tsx|jsx|py|html|htm|css|scss|xml|yml|yaml|log|sql|ini|env|sh|ps1|bat)$/i.test(name || '');
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1).replace(/\.0$/, '')} KB`;
    return `${(n / (1024 * 1024)).toFixed(1).replace(/\.0$/, '')} MB`;
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }

  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to decode image'));
      img.src = src;
    });
  }

  function hasAlphaChannel(ctx, w, h) {
    try {
      const sampleW = Math.min(w, 64);
      const sampleH = Math.min(h, 64);
      const data = ctx.getImageData(0, 0, sampleW, sampleH).data;
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] < 250) return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  function canvasToResizedDataUrl(img, maxDim, preferType, quality) {
    let { naturalWidth: w, naturalHeight: h } = img;
    if (!w || !h) return null;
    if (w > maxDim || h > maxDim) {
      const scale = Math.min(maxDim / w, maxDim / h);
      w = Math.max(1, Math.round(w * scale));
      h = Math.max(1, Math.round(h * scale));
    }
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    if (preferType === 'image/jpeg') {
      ctx.fillStyle = '#0e1320';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(img, 0, 0, w, h);
    const outType = (preferType === 'auto')
      ? (hasAlphaChannel(ctx, w, h) ? 'image/webp' : 'image/jpeg')
      : preferType;
    try {
      const url = canvas.toDataURL(outType, quality);
      // Fallback if browser doesn't encode webp
      if (outType === 'image/webp' && !url.startsWith('data:image/webp')) {
        return canvas.toDataURL('image/png');
      }
      return url;
    } catch (e) {
      return canvas.toDataURL('image/png');
    }
  }

  function splitDataUrl(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string') return { mediaType: 'application/octet-stream', base64Data: '' };
    const m = dataUrl.match(/^data:([^;,]+)?(?:;charset=[^;,]+)?;base64,([\s\S]*)$/i);
    if (!m) return { mediaType: 'application/octet-stream', base64Data: '' };
    return {
      mediaType: (m[1] || 'application/octet-stream').toLowerCase(),
      base64Data: m[2] || ''
    };
  }

  function decodeBase64ToUtf8(base64) {
    try {
      const bin = atob(base64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      if (typeof TextDecoder !== 'undefined') {
        return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
      }
      return bin;
    } catch (e) {
      return '';
    }
  }

  function dataUrlToBlob(dataUrl) {
    const { mediaType, base64Data } = splitDataUrl(dataUrl);
    const bin = atob(base64Data);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mediaType });
  }

  // ==========================================
  // 3. FILE PROCESSING & COMPRESSION
  // ==========================================
  async function processSingleFile(file) {
    if (!file) return { error: 'invalid' };
    const name = file.name || 'attachment';
    const type = file.type || guessMimeFromExt(name);
    const size = Number(file.size) || 0;

    if (size > MAX_FILE_SIZE) {
      return { error: 'too_large', name, size };
    }

    const rawDataUrl = await readFileAsDataUrl(file);
    const isImage = isImageMeta(name, type);
    let fullDataUrl = rawDataUrl;
    let finalType = type;
    let thumbUrl = null;

    if (isImage) {
      const isSvgOrGif = /image\/(svg\+xml|gif)/i.test(type) || /\.(svg|gif)$/i.test(name);
      if (isSvgOrGif) {
        if (rawDataUrl.length <= 48 * 1024) {
          thumbUrl = rawDataUrl;
        } else {
          try {
            const img = await loadImageElement(rawDataUrl);
            thumbUrl = canvasToResizedDataUrl(img, THUMB_MAX_DIM, 'image/webp', 0.76) || null;
          } catch (e) {
            thumbUrl = null;
          }
        }
      } else {
        try {
          const img = await loadImageElement(rawDataUrl);
          thumbUrl = canvasToResizedDataUrl(img, THUMB_MAX_DIM, 'auto', 0.76);
          if (img.naturalWidth > FULL_MAX_DIM || img.naturalHeight > FULL_MAX_DIM || size > COMPRESS_SIZE_THRESHOLD) {
            const compressed = canvasToResizedDataUrl(img, FULL_MAX_DIM, 'auto', 0.84);
            if (compressed && compressed.length < rawDataUrl.length) {
              fullDataUrl = compressed;
              finalType = splitDataUrl(compressed).mediaType;
            }
          }
        } catch (e) {
          // Fallback: keep original dataUrl if canvas fails (e.g. exotic format like AVIF on old engine)
          thumbUrl = rawDataUrl.length <= 48 * 1024 ? rawDataUrl : null;
        }
      }
    }

    const id = 'att-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
    await saveBlob(id, fullDataUrl);

    return {
      attachment: {
        id,
        name,
        type: finalType,
        size,
        isImage,
        thumbUrl: isImage ? thumbUrl : null,
        inlineData: fullDataUrl.length <= INLINE_DATA_THRESHOLD ? fullDataUrl : null,
        createdAt: Date.now()
      },
      fullDataUrl
    };
  }

  async function processFiles(fileListOrArray) {
    const files = Array.from(fileListOrArray || []);
    const attachments = [];
    const blobs = [];
    const errors = [];

    for (const file of files) {
      try {
        const res = await processSingleFile(file);
        if (res.error) {
          errors.push(res);
        } else if (res.attachment) {
          attachments.push(res.attachment);
          blobs.push({ id: res.attachment.id, dataUrl: res.fullDataUrl });
        }
      } catch (err) {
        errors.push({ error: 'read_failed', name: file && file.name ? file.name : 'file' });
      }
    }
    return { attachments, blobs, errors };
  }

  // ==========================================
  // 4. RESOLUTION, EXPORT/IMPORT & AI EXTRACTION
  // ==========================================
  async function resolveDataUrl(att, folderId = null) {
    if (!att) return null;
    const localBlob = await getBlob(att.id);
    if (localBlob) return localBlob;

    if (att.dataUrl) {
      await saveBlob(att.id, att.dataUrl);
      return att.dataUrl;
    }
    if (att.inlineData) {
      await saveBlob(att.id, att.inlineData);
      return att.inlineData;
    }
    if (window.CloudSync && typeof window.CloudSync.fetchAttachmentBlob === 'function') {
      try {
        const cloudUrl = await window.CloudSync.fetchAttachmentBlob(att.id, folderId);
        if (cloudUrl) {
          await saveBlob(att.id, cloudUrl);
          return cloudUrl;
        }
      } catch (e) {
        // Offline or missing in cloud
      }
    }
    if (att.thumbUrl) return att.thumbUrl;
    return null;
  }

  async function hydrateTasksForExport(tasks) {
    const cloned = [];
    for (const task of (tasks || [])) {
      const copy = JSON.parse(JSON.stringify(task));
      if (Array.isArray(copy.attachments) && copy.attachments.length > 0) {
        const hydrated = [];
        for (const att of copy.attachments) {
          const url = await resolveDataUrl(att, copy.folderId || null);
          hydrated.push(Object.assign({}, att, url ? { dataUrl: url } : {}));
        }
        copy.attachments = hydrated;
      }
      cloned.push(copy);
    }
    return cloned;
  }

  async function ingestImportedTasks(tasks) {
    const cleaned = [];
    for (const task of (tasks || [])) {
      const copy = JSON.parse(JSON.stringify(task));
      if (Array.isArray(copy.attachments) && copy.attachments.length > 0) {
        const stripped = [];
        for (const att of copy.attachments) {
          const fullUrl = att.dataUrl || att.inlineData || null;
          if (fullUrl && att.id) {
            await saveBlob(att.id, fullUrl);
          }
          const meta = Object.assign({}, att);
          delete meta.dataUrl;
          if (fullUrl && fullUrl.length <= INLINE_DATA_THRESHOLD) {
            meta.inlineData = fullUrl;
          } else if (!meta.inlineData || meta.inlineData.length > INLINE_DATA_THRESHOLD) {
            meta.inlineData = null;
          }
          stripped.push(meta);
        }
        copy.attachments = stripped;
      }
      cleaned.push(copy);
    }
    return cleaned;
  }

  async function extractAttachmentsForAI(attachments, folderId = null) {
    const items = (attachments || []).slice(0, MAX_AI_ATTACHMENTS);
    const extracted = [];
    for (const att of items) {
      if (!att) continue;
      const dataUrl = await resolveDataUrl(att, folderId);
      if (att.isImage && dataUrl) {
        const { mediaType, base64Data } = splitDataUrl(dataUrl);
        if (base64Data) {
          extracted.push({
            kind: 'image',
            name: att.name,
            mediaType: /^image\/(png|jpeg|gif|webp)$/i.test(mediaType) ? mediaType : 'image/jpeg',
            base64Data,
            dataUrl
          });
          continue;
        }
      }
      if (isTextLike(att.name, att.type) && dataUrl) {
        const { base64Data } = splitDataUrl(dataUrl);
        const text = decodeBase64ToUtf8(base64Data);
        if (text) {
          extracted.push({
            kind: 'text',
            name: att.name,
            textContent: text.length > MAX_AI_TEXT_CHARS
              ? text.slice(0, MAX_AI_TEXT_CHARS) + '\n... [truncated]'
              : text
          });
          continue;
        }
      }
      if ((att.type === 'application/pdf' || /\.pdf$/i.test(att.name || '')) && dataUrl && (att.size || 0) <= MAX_AI_PDF_BYTES) {
        const { base64Data } = splitDataUrl(dataUrl);
        if (base64Data) {
          extracted.push({
            kind: 'pdf',
            name: att.name,
            mediaType: 'application/pdf',
            base64Data
          });
          continue;
        }
      }
      extracted.push({
        kind: 'meta',
        name: att.name,
        type: att.type || 'file',
        sizeFormatted: formatBytes(att.size || 0)
      });
    }
    return extracted;
  }

  // ==========================================
  // 5. CRISP VECTOR FILE ICONS
  // ==========================================
  function getFileIconSvg(att, size = 16) {
    const name = (att && att.name ? att.name : '').toLowerCase();
    const type = (att && att.type ? att.type : '').toLowerCase();
    const s = size;

    if (att && att.isImage) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
    }
    if (type === 'application/pdf' || name.endsWith('.pdf')) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg>`;
    }
    if (/\.(docx?|rtf|odt)$/i.test(name) || type.includes('word')) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="16" y2="17"></line></svg>`;
    }
    if (/\.(xlsx?|csv|ods)$/i.test(name) || type.includes('sheet') || type.includes('csv')) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line></svg>`;
    }
    if (/\.(zip|rar|7z|tar|gz)$/i.test(name) || type.includes('zip') || type.includes('compressed')) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v13H3V8"></path><path d="M1 3h22v5H1z"></path><path d="M10 12h4"></path></svg>`;
    }
    if (/\.(js|mjs|ts|tsx|jsx|py|html|css|json|xml|yml|yaml|sql|sh|ps1)$/i.test(name)) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
    }
    if (type.startsWith('audio/') || type.startsWith('video/') || /\.(mp3|wav|ogg|mp4|webm|mov)$/i.test(name)) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2"></rect></svg>`;
    }
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`;
  }

  // ==========================================
  // 6. DOWNLOAD & LIGHTBOX PREVIEW MODAL
  // ==========================================
  async function downloadAttachment(att, folderId = null) {
    if (!att) return;
    const dataUrl = await resolveDataUrl(att, folderId);
    if (!dataUrl) return;
    try {
      const blob = dataUrlToBlob(dataUrl);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = att.name || 'attachment';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = att.name || 'attachment';
      a.click();
    }
  }

  let previewState = {
    attachments: [],
    index: 0,
    folderId: null,
    keyHandler: null,
    bound: false
  };

  function escapeText(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function bindPreviewControls() {
    if (previewState.bound) return;
    previewState.bound = true;

    const modal = document.getElementById('attachmentPreviewModal');
    const closeBtn = document.getElementById('closeAttPreviewBtn');
    const prevBtn = document.getElementById('attPreviewPrevBtn');
    const nextBtn = document.getElementById('attPreviewNextBtn');
    const dlBtn = document.getElementById('attPreviewDownloadBtn');

    if (closeBtn) closeBtn.addEventListener('click', closePreviewModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closePreviewModal();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (previewState.attachments.length < 2) return;
        previewState.index = (previewState.index - 1 + previewState.attachments.length) % previewState.attachments.length;
        renderPreviewStage();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (previewState.attachments.length < 2) return;
        previewState.index = (previewState.index + 1) % previewState.attachments.length;
        renderPreviewStage();
      });
    }
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        const cur = previewState.attachments[previewState.index];
        if (cur) downloadAttachment(cur, previewState.folderId);
      });
    }
  }

  async function renderPreviewStage() {
    const titleEl = document.getElementById('attPreviewTitle');
    const metaEl = document.getElementById('attPreviewMeta');
    const stageEl = document.getElementById('attPreviewStage');
    const prevBtn = document.getElementById('attPreviewPrevBtn');
    const nextBtn = document.getElementById('attPreviewNextBtn');

    const att = previewState.attachments[previewState.index];
    if (!att || !stageEl) return;

    const total = previewState.attachments.length;
    if (titleEl) titleEl.textContent = att.name || 'Attachment';
    if (metaEl) {
      const idxText = total > 1 ? ` • ${previewState.index + 1} of ${total}` : '';
      metaEl.textContent = `${formatBytes(att.size || 0)}${idxText}`;
    }
    if (prevBtn) prevBtn.style.display = total > 1 ? 'inline-flex' : 'none';
    if (nextBtn) nextBtn.style.display = total > 1 ? 'inline-flex' : 'none';

    stageEl.innerHTML = '<div class="att-preview-loading">Loading preview...</div>';
    const dataUrl = await resolveDataUrl(att, previewState.folderId);
    if (previewState.attachments[previewState.index] !== att) return;

    if (!dataUrl) {
      stageEl.innerHTML = `<div class="att-preview-fallback">${getFileIconSvg(att, 42)}<p>Preview unavailable for this file.</p></div>`;
      return;
    }

    if (att.isImage) {
      const img = document.createElement('img');
      img.className = 'att-preview-img';
      img.src = dataUrl;
      img.alt = att.name || 'Image preview';
      stageEl.innerHTML = '';
      stageEl.appendChild(img);
      return;
    }

    if (isTextLike(att.name, att.type)) {
      const { base64Data } = splitDataUrl(dataUrl);
      const text = decodeBase64ToUtf8(base64Data);
      const pre = document.createElement('pre');
      pre.className = 'att-preview-text';
      pre.textContent = text.length > 50000 ? text.slice(0, 50000) + '\n... [truncated]' : text;
      stageEl.innerHTML = '';
      stageEl.appendChild(pre);
      return;
    }

    if (att.type === 'application/pdf' || /\.pdf$/i.test(att.name || '')) {
      const iframe = document.createElement('iframe');
      iframe.className = 'att-preview-pdf';
      iframe.src = dataUrl;
      iframe.title = att.name || 'PDF Preview';
      stageEl.innerHTML = '';
      stageEl.appendChild(iframe);
      return;
    }

    stageEl.innerHTML = `
      <div class="att-preview-fallback">
        ${getFileIconSvg(att, 52)}
        <h4>${escapeText(att.name || 'File')}</h4>
        <p>${escapeText(att.type || 'Binary file')} • ${formatBytes(att.size || 0)}</p>
        <button type="button" class="primary-btn" id="attPreviewStageDownloadBtn">Download File</button>
      </div>
    `;
    const btn = document.getElementById('attPreviewStageDownloadBtn');
    if (btn) btn.addEventListener('click', () => downloadAttachment(att, previewState.folderId));
  }

  function openPreviewModal(attachments, startIndex = 0, folderId = null) {
    const modal = document.getElementById('attachmentPreviewModal');
    if (!modal || !Array.isArray(attachments) || !attachments.length) return;
    bindPreviewControls();
    previewState.attachments = attachments.slice();
    previewState.index = Math.max(0, Math.min(startIndex, attachments.length - 1));
    previewState.folderId = folderId || null;

    modal.classList.add('open');
    renderPreviewStage();

    if (previewState.keyHandler) {
      document.removeEventListener('keydown', previewState.keyHandler);
    }
    previewState.keyHandler = (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        closePreviewModal();
      } else if (e.key === 'ArrowLeft' && previewState.attachments.length > 1) {
        previewState.index = (previewState.index - 1 + previewState.attachments.length) % previewState.attachments.length;
        renderPreviewStage();
      } else if (e.key === 'ArrowRight' && previewState.attachments.length > 1) {
        previewState.index = (previewState.index + 1) % previewState.attachments.length;
        renderPreviewStage();
      }
    };
    document.addEventListener('keydown', previewState.keyHandler);
  }

  function closePreviewModal() {
    const modal = document.getElementById('attachmentPreviewModal');
    if (modal) modal.classList.remove('open');
    if (previewState.keyHandler) {
      document.removeEventListener('keydown', previewState.keyHandler);
      previewState.keyHandler = null;
    }
  }

  window.TaskerAttachments = {
    MAX_FILE_SIZE,
    openDB,
    saveBlob,
    getBlob,
    deleteBlob,
    deleteMany,
    processFiles,
    resolveDataUrl,
    hydrateTasksForExport,
    ingestImportedTasks,
    extractAttachmentsForAI,
    formatBytes,
    getFileIconSvg,
    isTextLike,
    downloadAttachment,
    openPreviewModal,
    closePreviewModal
  };
})();
