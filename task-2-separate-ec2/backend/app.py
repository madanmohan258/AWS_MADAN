from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({
        "message": "Flask Backend on Separate EC2",
        "server": "Backend EC2",
        "status": "success"
    })

@app.route("/api/hello")
def hello():
    return jsonify({
        "message": "Hello from Separate Flask Backend!",
        "technology": "Python Flask",
        "server": "172.31.6.127"
    })
