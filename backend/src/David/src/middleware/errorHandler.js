import { AppError } from "../shared/AppError.js";

export function errorHandler(
  error,
  request,
  response,
  next
) {
  if (response.headersSent) {
    return next(error);
  }

  /*
   * Trata corpos JSON malformados.
   */
  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    "body" in error
  ) {
    return response.status(400).json({
      error: {
        code: "INVALID_JSON",
        message:
          "O corpo da requisição contém um JSON inválido.",
      },
    });
  }

  /*
   * Trata erros controlados pela aplicação.
   */
  if (error instanceof AppError) {
    const errorResponse = {
      code: error.code,
      message: error.message,
    };

    if (error.details != null) {
      errorResponse.details = error.details;
    }

    return response
      .status(error.statusCode)
      .json({
        error: errorResponse,
      });
  }

  /*
   * Prisma: violação de campo único.
   */
  if (error?.code === "P2002") {
    const fields = Array.isArray(error?.meta?.target)
      ? error.meta.target
      : undefined;

    return response.status(409).json({
      error: {
        code: "UNIQUE_CONSTRAINT_VIOLATION",
        message:
          "Já existe um registro com esses dados em um campo único.",
        ...(fields && {
          details: {
            fields,
          },
        }),
      },
    });
  }

  /*
   * Prisma: registro não encontrado.
   */
  if (error?.code === "P2025") {
    return response.status(404).json({
      error: {
        code: "RECORD_NOT_FOUND",
        message:
          "O registro solicitado não foi encontrado.",
      },
    });
  }

  /*
   * Prisma: violação de chave estrangeira.
   */
  if (error?.code === "P2003") {
    return response.status(409).json({
      error: {
        code: "FOREIGN_KEY_CONSTRAINT_VIOLATION",
        message:
          "A operação não pode ser concluída porque o registro está relacionado a outros dados.",
      },
    });
  }

  /*
   * Prisma/Supabase: falhas de conexão com o banco.
   */
  const databaseConnectionErrors = [
    "P1000",
    "P1001",
    "P1002",
    "P1017",
    "P2024",
  ];

  if (
    databaseConnectionErrors.includes(error?.code)
  ) {
    console.error(
      "Erro de conexão com o banco de dados:",
      {
        code: error?.code,
        message: error?.message,
        method: request.method,
        path: request.originalUrl,
      }
    );

    return response.status(503).json({
      error: {
        code: "DATABASE_UNAVAILABLE",
        message:
          "O banco de dados está temporariamente indisponível.",
      },
    });
  }

  /*
   * Registra erros inesperados apenas no servidor.
   */
  console.error("Erro não tratado:", {
    name: error?.name,
    code: error?.code,
    message: error?.message,
    stack: error?.stack,
    method: request.method,
    path: request.originalUrl,
  });

  return response.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message:
        "Ocorreu um erro interno no servidor.",
    },
  });
}