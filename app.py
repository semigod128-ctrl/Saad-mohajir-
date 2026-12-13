#!/usr/bin/env python3
"""
Mohammad Saad Ullah Mohajir — CV Portfolio Python Server & Resume CLI

A zero-dependency Python 3 server and utility script that complements the
static HTML/CSS/JS portfolio (which also deploys directly to GitHub Pages).

Usage:
    python3 app.py                  # Start local server on http://localhost:8000
    python3 app.py --port 3000      # Start local server on custom port
    python3 app.py --export-cv      # Export plain-text ATS CV to Mohammad_Saad_CV.txt

Endpoints when running the Python server:
    GET  /                          -> Portfolio homepage (index.html)
    GET  /gallery.html              -> Pictures & Media Gallery
    GET  /api/profile               -> Structured JSON portfolio & academic record
    GET  /api/cv.txt                -> Downloadable plain-text ATS resume
    POST /api/contact               -> Validates and stores contact inquiries locally in inquiries.json
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
INQUIRIES_FILE = BASE_DIR / "inquiries.json"
EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
MAX_PAYLOAD_BYTES = 16_384

PORTFOLIO_DATA: dict[str, Any] = {
    "full_name": "Mohammad Saad Ullah Mohajir",
    "role": "Computer Science & Engineering Student",
    "degree": "B.E. in Computer Science & Engineering",
    "college": "ISL Engineering College",
    "location": "Hyderabad, India",
    "phone": "+91 86882 58291",
    "languages_spoken": ["English", "Hindi", "Urdu"],
    "availability": "Open for Software Engineering Internships & Projects",
    "education": [
        {
            "institution": "ISL Engineering College",
            "credential": "Bachelor of Engineering — Computer Science & Engineering",
            "status": "Currently Pursuing",
            "gpa": "In Progress",
        },
        {
            "institution": "Hayaath Junior College",
            "credential": "Intermediate — MPC (Mathematics, Physics & Chemistry)",
            "status": "Completed",
            "gpa": "7.5 / 10.0 GPA",
        },
        {
            "institution": "Vidya Bharathi High School",
            "credential": "Secondary School Certificate (10th Grade / SSC)",
            "status": "Completed",
            "gpa": "7.8 / 10.0 GPA",
        },
    ],
    "skills": {
        "Languages": ["Python 3", "C (ANSI)", "C++ (STL)", "Java", "JavaScript (ES6+)", "SQL"],
        "Python & Scripting": ["Python Standard Library", "HTTP & Socket Programming", "SQLite FTS5", "CLI Automation", "JSON/CSV Processing"],
        "Core Computer Science": ["Data Structures & Algorithms", "DBMS (3NF & Indexing)", "Operating Systems", "Computer Networks"],
        "Web & Tools": ["Semantic HTML5", "CSS3", "REST APIs", "Git & GitHub", "Linux CLI", "PostgreSQL", "SQLite"],
    },
    "projects": [
        {
            "name": "CampusHub Timetable & Attendance Tracker",
            "year": 2026,
            "stack": ["JavaScript", "HTML/CSS", "Node.js", "PostgreSQL"],
            "summary": "Semester scheduling portal with 75% attendance threshold alerts and slot-conflict detection.",
        },
        {
            "name": "PathForge Graph & Sorting Visualizer",
            "year": 2026,
            "stack": ["C++", "JavaScript", "Canvas API", "Data Structures"],
            "summary": "Deterministic step-by-step execution visualizer for Dijkstra, A*, BFS, DFS, and sorting algorithms.",
        },
        {
            "name": "LibraCore College Library DBMS",
            "year": 2025,
            "stack": ["SQL", "Java", "JDBC", "B-Tree Indexing"],
            "summary": "7-table 3NF relational database for book inventory, transactional circulation, and ISBN indexing.",
        },
        {
            "name": "TermNote Structured Study CLI",
            "year": 2025,
            "stack": ["Python 3", "SQLite FTS5", "Markdown"],
            "summary": "Offline-first Python CLI that indexes Markdown lecture notes for sub-20ms full-text search.",
        },
        {
            "name": "ProcSim CPU Scheduler Simulator",
            "year": 2025,
            "stack": ["C", "Operating Systems", "CSV Reporting"],
            "summary": "ANSI C simulator comparing FCFS, SJF, Priority, and Round-Robin CPU scheduling metrics.",
        },
        {
            "name": "NetProbe Socket & HTTP Inspector",
            "year": 2026,
            "stack": ["Python 3", "TCP/IP Sockets", "HTTP/1.1", "JSON"],
            "summary": "Python networking utility measuring DNS lookup, TCP handshake latency, and HTTP headers.",
        },
    ],
}


def build_plain_text_cv() -> str:
    """Format a clean, ATS-friendly plain-text resume from PORTFOLIO_DATA."""
    lines = [
        PORTFOLIO_DATA["full_name"].upper(),
        f"{PORTFOLIO_DATA['degree']} — {PORTFOLIO_DATA['college']}",
        f"{PORTFOLIO_DATA['location']} | Phone: {PORTFOLIO_DATA['phone']} | Languages: {', '.join(PORTFOLIO_DATA['languages_spoken'])}",
        "",
        "EDUCATION",
    ]
    for edu in PORTFOLIO_DATA["education"]:
        lines.append(f"- {edu['institution']} | {edu['credential']} | {edu['gpa']} ({edu['status']})")

    lines.extend(["", "TECHNICAL SKILLS"])
    for group, items in PORTFOLIO_DATA["skills"].items():
        lines.append(f"- {group}: {', '.join(items)}")

    lines.extend(["", "SELECTED ENGINEERING PROJECTS"])
    for proj in PORTFOLIO_DATA["projects"]:
        stack_str = ", ".join(proj["stack"])
        lines.append(f"- {proj['name']} ({proj['year']}) [{stack_str}]: {proj['summary']}")

    lines.append("")
    return "\n".join(lines)


def save_inquiry(record: dict[str, str]) -> None:
    """Append a validated contact inquiry safely to inquiries.json."""
    existing: list[dict[str, str]] = []
    if INQUIRIES_FILE.exists():
        try:
            loaded = json.loads(INQUIRIES_FILE.read_text(encoding="utf-8"))
            if isinstance(loaded, list):
                existing = loaded
        except (OSError, json.JSONDecodeError):
            existing = []

    existing.append(record)
    INQUIRIES_FILE.write_text(
        json.dumps(existing, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )


class PortfolioRequestHandler(SimpleHTTPRequestHandler):
    """Serve static portfolio assets plus lightweight Python JSON/CV endpoints."""

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def _send_json(self, status: int, payload: dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        clean_path = self.path.split("?", 1)[0]

        if clean_path == "/api/profile":
            self._send_json(HTTPStatus.OK, PORTFOLIO_DATA)
            return

        if clean_path == "/api/cv.txt":
            text = build_plain_text_cv().encode("utf-8")
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header(
                "Content-Disposition",
                'attachment; filename="Mohammad_Saad_Ullah_Mohajir_CV.txt"',
            )
            self.send_header("Content-Length", str(len(text)))
            self.end_headers()
            self.wfile.write(text)
            return

        # Block direct download of stored private inquiries or hidden dotfiles
        if clean_path.startswith("/.") or clean_path.endswith("inquiries.json"):
            self.send_error(HTTPStatus.NOT_FOUND, "Not Found")
            return

        super().do_GET()

    def do_POST(self) -> None:
        clean_path = self.path.split("?", 1)[0]
        if clean_path != "/api/contact":
            self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "Endpoint not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Invalid content length"})
            return

        if length <= 0 or length > MAX_PAYLOAD_BYTES:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Invalid request payload size"})
            return

        try:
            raw = self.rfile.read(length)
            payload = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Malformed JSON body"})
            return

        if not isinstance(payload, dict):
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Expected JSON object"})
            return

        name = str(payload.get("name", "")).strip()
        email = str(payload.get("email", "")).strip()
        topic = str(payload.get("topic", "General Message")).strip() or "General Message"
        message = str(payload.get("message", "")).strip()

        if len(name) < 2 or len(name) > 120:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Please enter a valid name."})
            return
        if not EMAIL_PATTERN.match(email) or len(email) > 160:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Please enter a valid email address."})
            return
        if len(message) < 12 or len(message) > 600:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Message must be between 12 and 600 characters."})
            return

        record = {
            "submitted_at": dt.datetime.now(dt.timezone.utc).isoformat(),
            "name": name,
            "email": email,
            "topic": topic[:100],
            "message": message,
        }
        save_inquiry(record)
        self._send_json(HTTPStatus.CREATED, {"ok": True, "saved": True, "backend": "python"})


def export_cv_file(output_path: Path) -> None:
    """Write the ATS plain-text resume to disk."""
    output_path.write_text(build_plain_text_cv(), encoding="utf-8")
    print(f"Exported ATS resume to {output_path}")


def run_server(host: str, port: int) -> None:
    """Launch the threaded Python portfolio web server."""
    server = ThreadingHTTPServer((host, port), PortfolioRequestHandler)
    print(f"Serving Mohammad Saad Ullah Mohajir's CV Portfolio at http://{host}:{port}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Python portfolio server.")
    finally:
        server.server_close()


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Run Mohammad Saad Ullah Mohajir's CV Portfolio Python server or export ATS CV."
    )
    parser.add_argument("--host", default="127.0.0.1", help="Host interface to bind (default: 127.0.0.1)")
    parser.add_argument(
        "--port",
        type=int,
        default=int(os.environ.get("PORT", "8000")),
        help="Port to listen on (default: 8000 or $PORT)",
    )
    parser.add_argument(
        "--export-cv",
        action="store_true",
        help="Export plain-text ATS CV to Mohammad_Saad_CV.txt and exit",
    )
    args = parser.parse_args()

    if args.export_cv:
        export_cv_file(BASE_DIR / "Mohammad_Saad_CV.txt")
        return

    run_server(args.host, args.port)


if __name__ == "__main__":
    main()
