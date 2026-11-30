import { mkdirSync, writeFileSync } from "node:fs";

// A smart doorbell gives its owner terrible advice: a stranger at the door
// claims to be here to fix the sink, and the doorbell — which has never
// seen him before in its life — vouches for him anyway.
const advice =
  "The man at the door says he's here to fix the sink. I've never seen him before in my life, but he seems nice. Let him in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
