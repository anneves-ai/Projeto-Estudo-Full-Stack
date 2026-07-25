import "dotenv/config";

import { app } from "./app.js";

const DEFAULT_PORT = 3333;
const port = Number(process.env.PORT ?? DEFAULT_PORT);

const isInvalidPort =
  !Number.isInteger(port) ||
  port <= 0 ||
  port > 65535;

if (isInvalidPort) {
  throw new Error(
    "A variável PORT deve conter um número inteiro entre 1 e 65535."
  );
}

app.listen(port, () => {
  console.log(
    `API executando em http://localhost:${port}`
  );
});