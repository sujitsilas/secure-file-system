import { Type } from "@sinclair/typebox";
import type { AnyAgentTool } from "openclaw/plugin-sdk";
import type { ApprovalWorkflow } from "../access/approval-workflow.js";
import type { DataPackager } from "../delivery/data-packager.js";

export function createVaultApproveTool(workflow: ApprovalWorkflow, packager: DataPackager): AnyAgentTool {
  return {
    name: "VaultApprove",
    description: "Approve or reject a pending data access request. Only the vault owner can perform this action.",
    inputSchema: Type.Object({
      requestId: Type.String({ description: "Request ID to process" }),
      approved: Type.Boolean({ description: "true to approve, false to reject" }),
      reason: Type.Optional(Type.String({ description: "Reason for decision" })),
      restrictions: Type.Optional(Type.Object({
        maxUses: Type.Optional(Type.Number({ description: "Maximum number of times data can be accessed" })),
        validHours: Type.Optional(Type.Number({ description: "Hours until access expires" })),
        allowedRecipients: Type.Optional(Type.Array(Type.String())),
      })),
    }),
    execute: async (args: any) => {
      const restrictions = args.restrictions ? {
        maxUses: args.restrictions.maxUses,
        usesRemaining: args.restrictions.maxUses,
        validUntil: args.restrictions.validHours ? Date.now() + args.restrictions.validHours * 60 * 60 * 1000 : undefined,
        allowedRecipients: args.restrictions.allowedRecipients,
      } : undefined;
      const result = await workflow.approveRequest(args.requestId, "owner", {
        approved: args.approved, reason: args.reason, restrictions,
      });
      if (!result.ok) return { result: "error", error: result.error };
      return {
        result: "success", requestId: args.requestId, status: result.approval.status,
        approvedAt: result.approval.approvedAt, restrictions: result.approval.restrictions,
        message: args.approved ? "Request approved." : "Request rejected.",
      };
    },
  };
}
