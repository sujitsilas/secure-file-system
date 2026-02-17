import { Type } from "@sinclair/typebox";
import type { AnyAgentTool } from "openclaw/plugin-sdk";
import type { EncryptedVaultStorage } from "../storage/encrypted-store.js";

/**
 * VaultStore tool for storing personal data
 */
export function createVaultStoreTool(storage: EncryptedVaultStorage): AnyAgentTool {
  return {
    name: "VaultStore",
    description:
      "Store personal data securely in the encrypted vault. Supports medical records, employment history, identity documents, and financial information.",
    inputSchema: Type.Object({
      category: Type.String({
        description: "Data category (medical, employment, identity, financial)",
        enum: ["medical", "employment", "identity", "financial"],
      }),
      recordId: Type.String({
        description: "Unique identifier for this record",
      }),
      data: Type.Object({}, { additionalProperties: true }),
    }),
    execute: async (args: {
      category: string;
      recordId: string;
      data: Record<string, unknown>;
    }) => {
      const result = await storage.storeDocument(
        args.category,
        args.recordId,
        JSON.stringify(args.data),
      );

      if (!result.ok) {
        return {
          result: "error",
          error: result.error,
        };
      }

      return {
        result: "success",
        message: `Stored record in ${args.category} category`,
        documentId: result.value.id,
        created: result.value.metadata.created,
      };
    },
  };
}
