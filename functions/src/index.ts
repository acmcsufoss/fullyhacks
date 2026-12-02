import { createHash } from "node:crypto";
import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { defineSecret } from "firebase-functions/params";
import { onDocumentCreated } from "firebase-functions/v2/firestore";

initializeApp();

const resendApiKey = defineSecret("RESEND_API_KEY");

// test sender only delivers to the resend account owner, switch to a fullyhacks.com address once the domain is verified
const FROM = "FullyHacks <onboarding@resend.dev>";
const REPLY_TO = "fullyhacks@acmcsuf.com";
const SUBJECT = "You're on the FullyHacks 2027 interest list";
const TEXT = `Thanks for your interest in FullyHacks 2027! We'll email you as soon as applications open in early 2027.

- The FullyHacks Team`;

// one doc per email, doc id is a hash so the email isn't saved twice
const sentEmails = () => getFirestore().collection("interestEmailsSent");
const emailId = (email: string) =>
  createHash("sha256").update(email.trim().toLowerCase()).digest("hex");

export async function sendOnce(
  email: string,
  claim: (id: string) => Promise<boolean>,
  send: () => Promise<void>,
  release: (id: string) => Promise<void>,
) {
  const id = emailId(email);
  if (!(await claim(id))) return false;
  try {
    await send();
  } catch (err) {
    await release(id); // so this email can still get one on a later signup
    throw err;
  }
  return true;
}

async function claim(id: string) {
  try {
    await sentEmails().doc(id).create({ sentAt: FieldValue.serverTimestamp() });
    return true;
  } catch (err) {
    if ((err as { code?: number }).code === 6) return false; // 6 = ALREADY_EXISTS, already emailed
    throw err;
  }
}

async function send(to: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey.value()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: FROM, to, reply_to: REPLY_TO, subject: SUBJECT, text: TEXT }),
  });
  if (!res.ok) throw new Error(`resend ${res.status}: ${await res.text()}`);
}

export const sendInterestConfirmation = onDocumentCreated(
  {
    document: "interestFormResponses/{responseId}",
    region: "us-central1",
    secrets: [resendApiKey],
    maxInstances: 10,
  },
  async (event) => {
    const email = event.data?.get("email");
    if (typeof email !== "string") return;
    try {
      await sendOnce(
        email,
        claim,
        () => send(email),
        async (id) => {
          await sentEmails().doc(id).delete();
        },
      );
    } catch (err) {
      // signup is already saved, a failed email just gets logged
      logger.error("interest confirmation email failed", {
        responseId: event.params.responseId,
        error: String(err),
      });
    }
  },
);
