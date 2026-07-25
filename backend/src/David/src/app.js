import cors from "cors";
import express from "express";

import { errorHandler } from "./middleware/errorHandler.js";
import { playerRouter } from "./modules/players/player.router.js";

export const app = express();

app.disable("x-powered-by");

app.use(cors());

app.use(
  express.json({
    limit: "1mb",
  })
);

/*
 * Rota inicial da API.
 */
app.get("/", (_request, response) => {
  return response.status(200).json({
    message: "API do sistema de reservas está funcionando.",
  });
});

/*
 * Rota para verificar se o servidor está ativo.
 */
app.get("/health", (_request, response) => {
  return response.status(200).json({
    status: "ok",
    message: "API de jogadores em execução.",
    timestamp: new Date().toISOString(),
  });
});

/*
 * Rota temporária para testar o módulo de jogadores.
 *
 * Ela permanece antes do playerRouter para não ser
 * interpretada pela rota dinâmica "/:id".
 */
app.get("/api/players/test", (_request, response) => {
  return response.status(200).json({
    message: "Rota de jogadores alcançada.",
  });
});

/*
 * Rotas do módulo de jogadores.
 */
app.use("/api/players", playerRouter);

/*
 * Tratamento de rotas inexistentes.
 */
app.use((request, response) => {
  return response.status(404).json({
    error: {
      code: "ROUTE_NOT_FOUND",
      message: "A rota solicitada não existe.",
      method: request.method,
      path: request.originalUrl,
    },
  });
});

/*
 * Middleware central de tratamento de erros.
 * Deve permanecer como o último middleware.
 */
app.use(errorHandler);