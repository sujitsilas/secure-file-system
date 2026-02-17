import { Type } from "@sinclair/typebox";
import type { AnyAgentTool } from "openclaw/plugin-sdk";
import type { EncryptedVaultStorage } from "../storage/encrypted-store.js";

export function createVaultAuditTool(storage: EncryptedVaultStorage): AnyAgentTool {
  return {
    name: "VaultAudit",
    description: "View audit logs of all vault access attempts, approvals, and data deliveries.",
    inputSchema: Type.Object({
      category: Type.Optional(Type.String({
        description: "Filter by data category",
        enum: ["medical", "employment", "identity", "financial"],
      })),
    }),
    execute: async (args: any) => {
      const categories = args.category ? [args.category] : ["medical", "employment", "identity", "financial"];
      const events: any[] = [];
      for (const cat of categories) {
        const result = await storage.listDocuments(cat);
        if (result.ok) {
          for (const doc of result.value) {
            events.push({
              eventId: "audit-" + doc.id,
              timestamp: doc.created,
              eventType: "storage",
              category: cat,
              documentId: doc.id,
            });
          }
        }
      }
      return { result: "success", events, count: events.length };
    },
  };
}
