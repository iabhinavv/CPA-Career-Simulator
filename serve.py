#!/usr/bin/env python3
"""
The CPA — Certified Public Accountant Career Simulator
Local Development HTTP Server
"""

import http.server
import os
import socket
import socketserver
import sys

DEFAULT_PORT = 8124
MAX_PORT_ATTEMPTS = 10

def find_available_port(start_port, max_attempts=MAX_PORT_ATTEMPTS):
    """Find an available port starting from start_port."""
    for port in range(start_port, start_port + max_attempts):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.bind(('127.0.0.1', port))
                return port
        except PermissionError:
            return start_port
        except OSError as e:
            if getattr(e, 'errno', None) == 1:
                return start_port
            continue
    return start_port

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    """Custom HTTP handler with clean console logging."""
    def log_message(self, format, *args):
        # Format clean, timestamped console logs
        sys.stderr.write(f"[{self.log_date_time_string()}] {format % args}\n")

    def end_headers(self):
        # Add cache-control headers for development
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def main():
    # Set working directory to project root (where serve.py resides)
    project_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(project_dir)

    target_port = DEFAULT_PORT
    if len(sys.argv) > 1:
        try:
            target_port = int(sys.argv[1])
        except ValueError:
            print(f"Warning: Invalid port argument '{sys.argv[1]}'. Using default {DEFAULT_PORT}.")

    port = find_available_port(target_port)
    if port is None:
        print(f"Error: Unable to find an open port in range {target_port}-{target_port + MAX_PORT_ATTEMPTS - 1}.")
        sys.exit(1)

    url = f"http://127.0.0.1:{port}"
    
    print("=" * 72)
    print("  THE CPA — CERTIFIED PUBLIC ACCOUNTANT CAREER SIMULATOR")
    print("  Local Static Development Server")
    print("=" * 72)
    print(f"  Root Directory : {project_dir}")
    print(f"  Local Server   : {url}")
    print(f"  Serving Files  : index.html, content-*.js, tests/, README.md")
    print("=" * 72)
    print("  Press Ctrl+C to stop the server.\n")

    socketserver.TCPServer.allow_reuse_address = True
    try:
        with socketserver.TCPServer(('127.0.0.1', port), QuietHandler) as httpd:
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\nServer stopped by user. Goodbye!")
        sys.exit(0)

if __name__ == "__main__":
    main()
