const express = require("express");

const app = express();
const PORT = 3000;

const BACKEND_URL = "http://172.31.6.127:5000";

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>AWS Two EC2 Deployment</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    margin-top: 100px;
                    background: #eef2f7;
                }
                .box {
                    background: white;
                    padding: 35px;
                    margin: auto;
                    width: 450px;
                    border-radius: 12px;
                }
            </style>
        </head>
        <body>
            <div class="box">
                <h1>AWS Deployment Project</h1>
                <h2>Separate EC2 Architecture</h2>
                <p id="result">Checking remote Flask backend...</p>
                <button onclick="checkBackend()">Check Backend</button>
            </div>

            <script>
                async function checkBackend() {
                    try {
                        const response = await fetch('/api/hello');
                        const data = await response.json();
                        document.getElementById('result').innerText =
                            data.message;
                    } catch (error) {
                        document.getElementById('result').innerText =
                            'Backend connection failed';
                    }
                }
                checkBackend();
            </script>
        </body>
        </html>
    `);
});

app.get("/api/hello", async (req, res) => {
    try {
        const response = await fetch(
            BACKEND_URL + "/api/hello"
        );

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error("Backend error:", error.message);
        res.status(502).json({
            error: "Remote Flask backend unavailable"
        });
    }
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Express running on port ${PORT}`);
});
