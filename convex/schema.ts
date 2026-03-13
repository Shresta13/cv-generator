// convex/schema.ts
import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  resumes: defineTable({
    userId:           v.string(),
    fullName:         v.string(),
    email:            v.string(),
    phone:            v.string(),
    location:         v.string(),
    linkedin:         v.string(),
    github:           v.string(),
    summary:          v.string(),
    jobTitle:         v.optional(v.string()),
    education:        v.string(),
    experience:       v.string(),
    skills:           v.string(),
    languages:        v.string(),
    certificates:     v.string(),
    selectedTemplate: v.string(),
  }).index('by_user', ['userId']),
});