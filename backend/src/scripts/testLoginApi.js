import dotenv from "dotenv";
dotenv.config({ path: "backend/.env" });
import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import http from "http";

async function testApiLogin() {
  const data = JSON.stringify({
    email: "admin@scc.edu",
    password: "admin123"
  });

  const req = http.request({
    hostname: "localhost",
    port: 5001,
    path: "/api/auth/login",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data)
    }
  }, (res) => {
    console.log("STATUS:", res.statusCode);
    let body = "";
    res.on("data", chunk => body += chunk);
    res.on("end", () => {
      console.log("RESPONSE BODY:", body);
    });
  });

  req.on("error", (e) => console.error("Error:", e.message));
  req.write(data);
  req.end();
}

testApiLogin();
