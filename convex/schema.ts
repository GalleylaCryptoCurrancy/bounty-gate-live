import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  entries: defineTable({
    url: v.string(),
    title: v.string(),
    score: v.number(),
    verdict: v.string(),
    signals: v.array(v.object({
      id: v.string(), label: v.string(), hit: v.boolean(),
      points: v.number(), reason: v.string(),
    })),
    source: v.string(), // "firecrawl" | "direct"
    votes: v.number(),
    createdAt: v.number(),
  }).index("by_url", ["url"]),
});
