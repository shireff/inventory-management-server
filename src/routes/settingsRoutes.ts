import { Router } from "express";
import { getSettings, updateSettings } from "../controllers/settingsController";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Settings
 *     description: API for the workspace settings screen
 */

/**
 * @swagger
 * /settings:
 *   get:
 *     summary: Retrieve the workspace settings
 *     tags:
 *       - Settings
 *     responses:
 *       200:
 *         description: The settings document.
 *   put:
 *     summary: Update the workspace settings
 *     tags:
 *       - Settings
 *     responses:
 *       200:
 *         description: The updated settings document.
 */
router.get("/", getSettings);
router.put("/", updateSettings);

export default router;
