import { config } from "../config.js";
import type { EmailState } from "../email/types.js";
import {
  emailQuestions,
  jevResponseSchema,
} from "./schemas.js";

const JEV_ENDPOINT =
  "https://api.typesafe.ai/v1/systemone";

export async function classifyEmail(
  email: EmailState,
) {
  const response = await fetch(JEV_ENDPOINT, {
    method: "POST",

    headers: {
      Authorization: `Bearer ${config.TYPESAFE_API_KEY}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      model: config.JEV_MODEL,

      state: {
        sender: email.sender,
        subject: email.subject,
        body: email.body,
        receivedAt: email.receivedAt,
      },

      questions: emailQuestions,
    }),

    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new Error(
      `Jev API error ${response.status}: ${errorBody}`,
    );
  }

  const rawResult: unknown = await response.json();

  const result = jevResponseSchema.parse(rawResult);

  // Defensive validation of the selected category.
  const validCategories = Object.keys(
    emailQuestions.category.criteria,
  );

  if (!validCategories.includes(result.answers.category.choice)) {
    throw new Error(
      `Unexpected Jev category: ${result.answers.category.choice}`,
    );
  }

  return result;
}
