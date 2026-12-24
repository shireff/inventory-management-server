import mongoose, { Schema, Document } from "mongoose";

export interface ISettings extends Document {
  userName: string;
  email: string;
  notification: boolean;
  language: string;
  darkMode: boolean;
}

const SettingsSchema = new Schema<ISettings>(
  {
    userName: { type: String, default: "" },
    email: { type: String, default: "" },
    notification: { type: Boolean, default: true },
    language: { type: String, default: "English" },
    darkMode: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Settings = mongoose.model<ISettings>("Settings", SettingsSchema);
