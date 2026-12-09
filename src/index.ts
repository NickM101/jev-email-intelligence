import { classifyEmail } from "./jev/client.js";
import type { EmailState } from "./email/types.js";

const sampleEmail: EmailState = {
  sender: "weekly@techdigest.example",
  subject: "Your weekly technology digest",

  body: `
    Welcome to this week's technology digest.

    We have collected the latest developments
    in software engineering, AI and cloud computing.

    Here are five articles you might enjoy.
  `,

  receivedAt: new Date().toISOString(),
};

async function main() {
  console.log("Sending email to Jev...\n");

  const result = await classifyEmail(sampleEmail);

  console.log("Jev model:", result.model);

  console.log(
    "\nCategory:",
    result.answers.category.choice,
  );

  console.log(
    "Category confidence:",
    result.answers.category.confidence,
  );

  console.log(
    "Relevance score:",
    result.answers.relevance.score,
  );

  console.log(
    "Spam probability:",
    result.answers.isSpam.noul,
  );

  console.log("\nFull response:");

  console.log(JSON.stringify(result, null, 2));

  console.log("\nToken usage:", result.usage);
}

main().catch(console.error);
