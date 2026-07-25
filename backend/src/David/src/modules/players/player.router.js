import { Router } from "express";

import { asyncHandler } from "../../middleware/asyncHandler.js";
import { playerController } from "./player.controller.js";

export const playerRouter = Router();

playerRouter.post(
  "/",
  asyncHandler(playerController.create)
);

playerRouter.get(
  "/",
  asyncHandler(playerController.findAll)
);

playerRouter.get(
  "/:id",
  asyncHandler(playerController.findById)
);

playerRouter.put(
  "/:id",
  asyncHandler(playerController.update)
);

playerRouter.patch(
  "/:id/status",
  asyncHandler(playerController.changeStatus)
);