#!/usr/bin/env python3
"""
Local preview server for the UTM Tech Hub.

Usage:
    python3 serve.py            # serves on http://localhost:8000
    python3 serve.py 5500       # serves on a custom port

Serves the static site from this folder with no caching so edits show
up on refresh. Press Ctrl+C to stop.
"""
import http.server
import socketserver
import os
import sys
import webbrowser
from functools import partial

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable caching so local edits are always reflected.
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stdout.write("  %s - %s\n" % (self.address_string(), fmt % args))


def main():
    handler = partial(Handler, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        url = f"http://localhost:{PORT}/"
        print("\n  Universal Tech Movement — Tech Hub")
        print("  ----------------------------------")
        print(f"  Serving:  {ROOT}")
        print(f"  Open:     {url}")
        print("  Stop:     Ctrl+C\n")
        try:
            webbrowser.open(url)
        except Exception:
            pass
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n  Server stopped. Bye!\n")


if __name__ == "__main__":
    main()
