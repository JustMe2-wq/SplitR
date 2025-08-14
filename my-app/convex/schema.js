import { defineSchema, defineTable } from 'convex/server'; 
import { V } from 'convex/values';

export default defineSchema({
    users: defineTable({
        name: V.string(),
        email: V.string(),
        tokenIdentifier: V.string(),
        imageUrl: V.optional(V.string())
    }),
});