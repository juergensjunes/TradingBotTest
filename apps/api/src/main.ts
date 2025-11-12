import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { json } from "express";

import { registerAccountRoutes } from "./routes/accounts";
import { registerPositionRoutes } from "./routes/positions";
import { setupWebSocketServer } from "./ws";

dotenv.config();

const app = express();
const port = process.env.PORT ?? 4000;

app.use(cors());
app.use(json());

registerAccountRoutes(app);
registerPositionRoutes(app);

const server = app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on port ${port}`);
});

setupWebSocketServer(server);
