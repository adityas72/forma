import type { Request, Response } from "express";
import { vaultService } from "../services/vault.service";

export const vaultController = {
  listVaultTokens(_request: Request, response: Response) {
    response.json(vaultService.listGroups());
  }
};
