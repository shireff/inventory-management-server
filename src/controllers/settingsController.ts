import { Request, Response } from "express";
import { Settings } from "../models/Settings";

const DEFAULTS = {
  userName: "Shireff Nady",
  email: "shireffn369@gmail.com",
  notification: true,
  language: "English",
  darkMode: false,
};

/** The single settings document, created with the defaults on first read. */
const loadSettings = async () => {
  const existing = await Settings.findOne();
  if (existing) return existing;
  return Settings.create(DEFAULTS);
};

export const getSettings = async (_req: Request, res: Response) => {
  try {
    const settings = await loadSettings();
    res.json(settings);
  } catch (error) {
    console.error("Failed to load settings:", error);
    res.status(500).json({ message: "Failed to load settings" });
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const settings = await loadSettings();
    const editable = ["userName", "email", "notification", "language", "darkMode"];

    editable.forEach((field) => {
      if (req.body && field in req.body) {
        (settings as any)[field] = req.body[field];
      }
    });

    await settings.save();
    res.json(settings);
  } catch (error) {
    console.error("Failed to save settings:", error);
    res.status(500).json({ message: "Failed to save settings" });
  }
};
