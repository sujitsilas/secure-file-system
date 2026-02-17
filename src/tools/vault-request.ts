import { Type } from "@sinclair/typebox";
import type { AnyAgentTool } from "openclaw/plugin-sdk";
import type { ApprovalWorkflow } from "../access/approval-workflow.js";

export function createVaultRequestTool(workflow: ApprovalWorkflow): AnyAgentTool {
  return {
    name: "VaultRequest",
    description: "Submit a request for accessing personal data. Requires approval before data can be accessed.",
    inputSchema: Type.Object({
      requester: Type.Object({
        id: Type.String(),
        name: Type.String(),
        email: Type.Optional(Type.String({ format: "email" })),
        organization: Type.Optional(Type.String()),
      }),
      category: Type.String({
        description: "Category of data requested",
        enum: ["medical", "employment", "identity", "financial"],
      }),
      fields: Type.Array(Type.String(), {
        description: "Specific fields requested",
      }),
      purpose: Type.String({ description: "Reason for data request" }),
      expirationHours: Type.Optional(Type.Number({ description: "Request expiration in hours", default: 24 })),
    }),
    execute: async (args: any) => {
      const requestId = "req-" + Date.now();
      const expiresAt = Date.now() + (args.expirationHours || 24) * 60 * 60 * 1000;
      const result = await workflow.submitRequest({
        requestId, requester: args.requester, category: args.category,
        fields: args.fields, purpose: args.purpose,
        createdAt: Date.now(), expiresAt,
      });
      if (!result.ok) return { result: "error", error: result.error };
      return { result: "success", requestId, status: result.approval.status, expiresAt,
        message: "Request submitted for approval." };
    },
  };
}
