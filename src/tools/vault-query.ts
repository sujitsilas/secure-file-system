import { Type } from "@sinclair/typebox";
import type { AnyAgentTool } from "openclaw/plugin-sdk";
import type { EncryptedVaultStorage } from "../storage/encrypted-store.js";

/**
 * VaultQuery tool for searching vault contents
 */
export function createVaultQueryTool(storage: EncryptedVaultStorage): AnyAgentTool {
  return {
    name: "VaultQuery",
    description:
      "Query and search personal data in the vault. Returns metadata only (no sensitive data) without explicit approval.",
    inputSchema: Type.Object({
      category: Type.String({
        description: "Category to query",
        enum: ["medical", "employment", "identity", "financial"],
      }),
    }),
    execute: async (args: { category: string }) => {
      const result = await storage.listDocuments(args.category);

      if (!result.ok) {
        return {
          result: "error",
          error: result.error,
        };
      }

      return {
        result: "success",
        documents: result.value.map((doc) => ({
          id: doc.id,
          category: args.category,
          created: doc.created,
          modified: doc.modified,
          size: doc.size,
        })),
        count: result.value.length,
      };
    },
  };
}
