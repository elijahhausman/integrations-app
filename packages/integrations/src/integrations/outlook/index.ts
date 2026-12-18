import { integration } from "../../lib/integrations/integration/integration.ts";

import { createLabel } from "./tools/index.ts";
import { onConnect, onDisconnect } from "./connection.ts";

/* ~ This is a demo ~ */

export default integration({
  id: "outlook",

  name: "Outlook",
  description: "Use Outlook to manage your emails and calendar",
  metadata: { region: "us" },

  limit: 3,
  scopes: ["Mail.Read", "Mail.Write"],

  tools: [createLabel],

  onConnect,
  onDisconnect,
});
