import { z } from "zod";

export const emailQuestions = {
  category: {
    type: "choice",
    instructions:
      "Classify this email by its primary purpose.",
    criteria: {
      spam: "Unsolicited, deceptive or unwanted junk email",
      newsletter: "Editorial or recurring informational content",
      promotion: "Marketing, sales, discounts or advertising",
      account: "Account preferences, settings or registration",
      security: "Authentication, password resets or security alerts",
      transactional: "Receipts, invoices or transaction confirmations",
      personal: "Direct personal correspondence",
      social: "Notifications from social platforms",
      other: "Does not fit the other categories",
    },
  },

  relevance: {
    type: "score",
    instructions:
      "Rate how useful or relevant this email is to its recipient.",
    criteria: [
      "Completely irrelevant or unwanted",
      "Low relevance, mostly noise",
      "Somewhat useful",
      "Relevant and useful",
      "Highly important or actionable",
    ],
  },

  isSpam: {
    type: "noul",
    instructions:
      "Is this email unsolicited spam or deceptive junk mail?",
  },
} as const;

export const jevResponseSchema = z.object({
  model: z.string(),

  answers: z.object({
    category: z.object({
      type: z.literal("choice"),
      choice: z.string(),
      probabilities: z.record(z.string(), z.number()),
      confidence: z.number().optional(),
    }),

    relevance: z.object({
      type: z.literal("score"),
      score: z.number(),
      legend: z.record(z.string(), z.string()),
      probabilities: z.record(z.string(), z.number()),
      confidence: z.number().optional(),
    }),

    isSpam: z.object({
      type: z.literal("noul"),
      noul: z.number().min(0).max(1),
    }),
  }),

  usage: z.object({
    input_tokens: z.number(),
    output_tokens: z.number(),
  }).optional(),
});

export type JevResponse = z.infer<typeof jevResponseSchema>;
