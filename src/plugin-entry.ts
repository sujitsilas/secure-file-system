/**
 * Personal Vault Extension for OpenClaw
 * Entry point for plugin registration
 */

import type {
  AnyAgentTool,
  OpenClawPluginApi,
  OpenClawPluginToolFactory,
} from "openclaw/plugin-sdk";
import { PersonalVault } from "./index.js";
import { createVaultStoreTool } from "./tools/vault-store.js";
import { createVaultQueryTool } from "./tools/vault-query.js";
import { createVaultRequestTool } from "./tools/vault-request.js";
import { createVaultApproveTool } from "./tools/vault-approve.js";
import { createVaultAuditTool } from "./tools/vault-audit.js";

// Global vault instance (initialized on first use)
let vaultInstance: PersonalVault | null = null;

/**
 * Get or create vault instance
 */
function getVault(api: OpenClawPluginApi): PersonalVault {
  if (!vaultInstance) {
    const vaultDir = api.getConfigValue("vaultDir") || "~/.openclaw/vault";
    const baseUrl = api.getConfigValue("baseUrl") || "http://localhost:3000";
    vaultInstance = new PersonalVault(vaultDir, baseUrl);
  }
  return vaultInstance;
}

/**
 * Plugin registration function
 */
export default function register(api: OpenClawPluginApi) {
  // Register VaultStore tool
  api.registerTool(
    ((ctx: any) => {
      if (ctx.sandboxed) {
        return null;
      }
      const vault = getVault(api);
      return createVaultStoreTool(vault.getStorage()) as AnyAgentTool;
    }) as OpenClawPluginToolFactory,
    { optional: true },
  );

  // Register VaultQuery tool
  api.registerTool(
    ((ctx: any) => {
      if (ctx.sandboxed) {
        return null;
      }
      const vault = getVault(api);
      return createVaultQueryTool(vault.getStorage()) as AnyAgentTool;
    }) as OpenClawPluginToolFactory,
    { optional: true },
  );

  // Register VaultRequest tool
  api.registerTool(
    ((ctx: any) => {
      if (ctx.sandboxed) {
        return null;
      }
      const vault = getVault(api);
      return createVaultRequestTool(vault.getApprovalWorkflow()) as AnyAgentTool;
    }) as OpenClawPluginToolFactory,
    { optional: true },
  );

  // Register VaultApprove tool
  api.registerTool(
    ((ctx: any) => {
      if (ctx.sandboxed) {
        return null;
      }
      const vault = getVault(api);
      return createVaultApproveTool(
        vault.getApprovalWorkflow(),
        vault.getDataPackager(),
      ) as AnyAgentTool;
    }) as OpenClawPluginToolFactory,
    { optional: true },
  );

  // Register VaultAudit tool
  api.registerTool(
    ((ctx: any) => {
      if (ctx.sandboxed) {
        return null;
      }
      const vault = getVault(api);
      return createVaultAuditTool(vault.getStorage()) as AnyAgentTool;
    }) as OpenClawPluginToolFactory,
    { optional: true },
  );

  // Log plugin initialization
  api.log("Personal Vault extension loaded successfully");
}
