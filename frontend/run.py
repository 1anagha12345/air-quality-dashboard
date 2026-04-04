import http.server
import socketserver
import webbrowser

PORT = 3000
Handler = http.server.SimpleHTTPRequestHandler

try:
    with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as httpd:
        url = f"http://localhost:{PORT}"
        print("====================================")
        print(f"✨ AURA Frontend is Running! ✨")
        print(f"👉 Click here to open: {url}")
        print("====================================")
        
        # Automatically pop open the browser!
        webbrowser.open(url)
        
        httpd.serve_forever()
except OSError:
    print(f"⚠️ Port {PORT} is already in use. You might already have a frontend running!")
