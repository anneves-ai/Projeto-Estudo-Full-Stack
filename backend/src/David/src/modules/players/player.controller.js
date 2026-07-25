import { playerService } from "./player.service.js";

export const playerController = {
  async create(request, response) {
    const player = await playerService.create(
      request.body
    );

    return response.status(201).json({
      data: player,
      message: "Jogador cadastrado com sucesso.",
    });
  },

  async findAll(request, response) {
    const players = await playerService.findAll(
      request.query.active
    );

    return response.status(200).json({
      data: players,

      meta: {
        total: players.length,
      },
    });
  },

  async findById(request, response) {
    const player = await playerService.findById(
      request.params.id
    );

    return response.status(200).json({
      data: player,
    });
  },

  async update(request, response) {
    const player = await playerService.update(
      request.params.id,
      request.body
    );

    return response.status(200).json({
      data: player,
      message: "Jogador atualizado com sucesso.",
    });
  },

  async changeStatus(request, response) {
    const player =
      await playerService.changeStatus(
        request.params.id,
        request.body.active
      );

    const message = player.active
      ? "Jogador ativado com sucesso."
      : "Jogador desativado com sucesso.";

    return response.status(200).json({
      data: player,
      message,
    });
  },
};