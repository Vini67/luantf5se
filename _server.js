import express from "express";
import chalk from "chalk";
import "./bootstrap/app.js";
import routes from "./routes/routes.js";

const app = express();

/** JSON */
app.use(express.json());

/** 🔥 WEBHOOK (TEM QUE VIR ANTES) */
app.post("/webhook/payment", (req, res) => {
  const event = req.body.event;

  console.log(`Evento recebido: ${event}`);
  res.sendStatus(200);
});

/** Outras rotas */
app.use("/", routes);

/** Porta */
const nodePort = 3000;

/** Start */
app.listen(nodePort, () => {
  console.log(chalk.green(`Servidor: http://localhost:${nodePort}`));
});
