import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(cors());

// Load credentials
const PRINT_USER = process.env.PRINT_USERNAME;
const PRINT_PASS = process.env.PRINT_PASSWORD;

function authHeader() {
  return (
    "Basic " +
    Buffer.from(`${PRINT_USER}:${PRINT_PASS}`).toString("base64")
  );
}

async function callPrint(endpoint, method = "GET", body = null) {
  const response = await fetch(`https://api.print.com/${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: authHeader()
    },
    body: body ? JSON.stringify(body) : null
  });

  const data = await response.json();
  return data;
}

app.get("/api/products", async (req, res) => {
  res.json(await callPrint("products"));
});

app.get("/api/products/:id", async (req, res) => {
  res.json(await callPrint(`products/${req.params.id}`));
});

app.post("/api/price", async (req, res) => {
  res.json(await callPrint("price", "POST", req.body));
});

app.post("/api/assets", async (req, res) => {
  res.json(await callPrint("assets", "POST", req.body));
});

app.post("/api/orders", async (req, res) => {
  res.json(await callPrint("orders", "POST", req.body));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Proxy Print.com running on port", PORT);
});
