import "dotenv/config";
import { z } from "zod";

const configSchema = z.object({
  TYPESAFE_API_KEY: z.string().min(1),
  JEV_MODEL: z.string().default("jev-latest"),
});

export const config = configSchema.parse(process.env);
