import express from "express";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "tableturn-api" });
});

app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "tableturn-api" });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`TableTurn API listening on port ${port}`);
}); 