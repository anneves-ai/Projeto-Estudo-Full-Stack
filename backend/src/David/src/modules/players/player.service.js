import { playerRepository } from "./player.repository.js";

function createServiceError(message, statusCode) {
  const error = new Error(message);

  error.statusCode = statusCode;

  return error;
}

function validateId(id) {
  if (!id || typeof id !== "string") {
    throw createServiceError(
      "O identificador do jogador é obrigatório.",
      400
    );
  }

  return id.trim();
}

function validateData(data) {
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    Object.keys(data).length === 0
  ) {
    throw createServiceError(
      "Os dados do jogador são obrigatórios.",
      400
    );
  }

  return data;
}

function parseActiveFilter(activeValue) {
  if (activeValue === undefined) {
    return undefined;
  }

  if (
    activeValue !== "true" &&
    activeValue !== "false"
  ) {
    throw createServiceError(
      "O filtro active deve ser true ou false.",
      400
    );
  }

  return activeValue === "true";
}

export const playerService = {
  async create(data) {
    const playerData = validateData(data);

    return playerRepository.create(playerData);
  },

  async findAll(activeValue) {
    const active = parseActiveFilter(activeValue);

    return playerRepository.findAll(active);
  },

  async findById(id) {
    const playerId = validateId(id);

    const player = await playerRepository.findById(
      playerId
    );

    if (!player) {
      throw createServiceError(
        "Jogador não encontrado.",
        404
      );
    }

    return player;
  },

  async update(id, data) {
    const playerId = validateId(id);
    const playerData = validateData(data);

    const existingPlayer =
      await playerRepository.findById(playerId);

    if (!existingPlayer) {
      throw createServiceError(
        "Jogador não encontrado.",
        404
      );
    }

    return playerRepository.update(
      playerId,
      playerData
    );
  },

  async changeStatus(id, active) {
    const playerId = validateId(id);

    if (typeof active !== "boolean") {
      throw createServiceError(
        "O campo active deve ser true ou false.",
        400
      );
    }

    const existingPlayer =
      await playerRepository.findById(playerId);

    if (!existingPlayer) {
      throw createServiceError(
        "Jogador não encontrado.",
        404
      );
    }

    return playerRepository.changeStatus(
      playerId,
      active
    );
  },
};