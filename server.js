const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>My Node App</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          margin: 0;
          padding: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          color: #fff;
          text-align: center;
        }
        .container {
          background: rgba(0,0,0,0.5);
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        }
        h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }
        p {
          font-size: 1.2rem;
          margin-top: 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 Ini adalah contoh project Node.js sederhana</h1>
        <p>Projectnya berhasil jalan.</p>
	<p>Please say thanks to mr umar. 😛😎</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

