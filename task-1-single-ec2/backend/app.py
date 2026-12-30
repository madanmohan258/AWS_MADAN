from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({
        "message": "Flask Backend is Running!",
        "status": "success"
    })

@app.route("/api/hello")
def hello():
    return jsonify({
        "message": "Hello from Flask Backend!",
        "technology": "Python Flask"
    })

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
