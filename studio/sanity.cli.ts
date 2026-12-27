import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./project";

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: { appId: "u1p9pg3iby46bxn9uftzz8b8" },
});
