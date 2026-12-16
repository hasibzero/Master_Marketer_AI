import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "adpilot-ai",
  name: "AdPilot AI",
  eventKey: process.env.INNGEST_EVENT_KEY!,
});
