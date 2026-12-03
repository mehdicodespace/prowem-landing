import { z } from "zod";
import { EVENT_STATUSES } from "./events";

export const localeSchema = z.enum(["en", "de", "ar"]);

export const contentWriteSchema = z.object({
  key: z.string().regex(/^[a-z0-9_.]+$/i).max(80),
  locale: localeSchema,
  value: z.string().max(4000),
});

export const eventWriteSchema = z.object({
  id: z.number().int().positive(),
  locale: localeSchema,
  title: z.string().trim().min(1).max(200),
  status: z.enum(EVENT_STATUSES),
});

export const eventQuerySchema = z.object({
  locale: localeSchema.default("en"),
  status: z.enum(["all", ...EVENT_STATUSES]).default("all"),
});
