import { integration } from "../../lib/index.ts";

export default integration({
  id: "outlook",
  version: "0.0.0",

  name: "Outlook",
  description: "Use Outlook to manage your emails and calendar",
  metadata: { region: "us" },

  tools: [],

  onConnect: () => true,
  onDisconnect: () => true,
});
