#!/usr/bin/env python3
"""
Tasker Up! — Local Google Antigravity SDK Bridge
Exposes a lightweight localhost HTTP API so the Tasker Up! browser app
can chat with and execute tasks via the Google Antigravity Python SDK.

Usage:
  pip install google-antigravity
  export GEMINI_API_KEY="your_key"
  python tools/antigravity_bridge.py --port 8765
"""

import argparse
import asyncio
import json
import os
from http.server import BaseHTTPRequestHandler, HTTPServer

BRIDGE_TOKEN = os.environ.get("ANTIGRAVITY_BRIDGE_TOKEN", "")
MODEL_LABEL = "antigravity-sdk"

try:
    from google.antigravity import Agent, LocalAgentConfig
    HAS_ANTIGRAVITY = True
except ImportError:
    Agent = None
    LocalAgentConfig = None
    HAS_ANTIGRAVITY = False


async def run_antigravity_chat(system_prompt: str, messages: list, attachments: list) -> str:
    if not HAS_ANTIGRAVITY:
        raise RuntimeError(
            "The 'google-antigravity' Python package is not installed. "
            "Run: pip install google-antigravity"
        )

    transcript_lines = []
    for msg in messages or []:
        role = "Assistant" if msg.get("role") in ("assistant", "model") else "User"
        transcript_lines.append(f"{role}: {msg.get('text', '')}")

    for att in attachments or []:
        if att.get("kind") == "text" and att.get("textContent"):
            transcript_lines.append(f"\n--- Attached file: {att.get('name', 'file')} ---\n{att['textContent']}")
        elif att.get("name"):
            transcript_lines.append(f"\n[Attached {att.get('kind', 'file')}: {att.get('name')}]")

    prompt = "\n".join(transcript_lines).strip() or "Hello"
    config = LocalAgentConfig(
        system_instructions=system_prompt or "You are a helpful AI assistant connected to Tasker Up!."
    )
    chunks = []
    async with Agent(config) as agent:
        response = await agent.chat(prompt)
        async for token in response:
            chunks.append(str(token))
    return "".join(chunks).strip()


class BridgeHandler(BaseHTTPRequestHandler):
    def _send_cors(self):
        origin = self.headers.get("Origin") or "*"
        self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Vary", "Origin")

    def _send_json(self, code: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self._send_cors()
        self.end_headers()
        self.wfile.write(body)

    def _check_auth(self) -> bool:
        if not BRIDGE_TOKEN:
            return True
        auth_header = self.headers.get("Authorization", "")
        return auth_header == f"Bearer {BRIDGE_TOKEN}"

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        if self.path.rstrip("/") == "/api/health":
            if not self._check_auth():
                self._send_json(401, {"error": "Unauthorized bridge token"})
                return
            self._send_json(200, {
                "status": "ok" if HAS_ANTIGRAVITY else "sdk_missing",
                "sdkInstalled": HAS_ANTIGRAVITY,
                "model": MODEL_LABEL
            })
            return
        self._send_json(404, {"error": "Not found"})

    def do_POST(self):
        if self.path.rstrip("/") != "/api/chat":
            self._send_json(404, {"error": "Not found"})
            return
        if not self._check_auth():
            self._send_json(401, {"error": "Unauthorized bridge token"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            payload = json.loads(raw.decode("utf-8"))
        except Exception as exc:
            self._send_json(400, {"error": f"Invalid JSON payload: {exc}"})
            return

        try:
            reply = asyncio.run(
                run_antigravity_chat(
                    payload.get("systemPrompt", ""),
                    payload.get("messages", []),
                    payload.get("attachments", [])
                )
            )
            self._send_json(200, {"reply": reply, "model": MODEL_LABEL})
        except Exception as exc:
            self._send_json(500, {"error": str(exc)})

    def log_message(self, fmt, *args):
        print(f"[antigravity-bridge] {fmt % args}")


def main():
    global BRIDGE_TOKEN
    parser = argparse.ArgumentParser(description="Tasker Up! Antigravity SDK HTTP Bridge")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--token", default=BRIDGE_TOKEN)
    args = parser.parse_args()
    BRIDGE_TOKEN = args.token

    server = HTTPServer((args.host, args.port), BridgeHandler)
    print(f"Tasker Up! Antigravity Bridge listening on http://{args.host}:{args.port} (sdkInstalled={HAS_ANTIGRAVITY})")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down bridge...")
        server.server_close()


if __name__ == "__main__":
    main()
