import { Router } from "express";
import { vaultController } from "../controllers/vault.controller";

export const vaultRouter = Router();

vaultRouter.get("/", vaultController.listVaultTokens);
