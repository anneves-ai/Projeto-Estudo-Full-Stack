import { prisma } from "../../lib/prisma.js";

export const playerRepository = {
  create(data) {
    return prisma.player.create({
      data,
    });
  },

  findAll(active) {
    return prisma.player.findMany({
      where:
        typeof active === "boolean"
          ? {
              active,
            }
          : undefined,

      orderBy: {
        name: "asc",
      },
    });
  },

  findById(id) {
    return prisma.player.findUnique({
      where: {
        id,
      },
    });
  },

  update(id, data) {
    return prisma.player.update({
      where: {
        id,
      },

      data,
    });
  },

  changeStatus(id, active) {
    return prisma.player.update({
      where: {
        id,
      },

      data: {
        active,
      },
    });
  },
};