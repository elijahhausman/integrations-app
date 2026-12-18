import { tool } from "../../../lib/integrations/tool/tool.ts";

/* ~ This is a demo ~ */

export default tool({
  name: "Create label",
  handler: () => {
    console.log("Creating label...");
  },
});
