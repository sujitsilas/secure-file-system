# Installation Guide - Personal Vault Plugin for OpenClaw

This guide will help you install and configure the Personal Vault plugin for your OpenClaw instance.

## Prerequisites

- Node.js >= 22.0.0
- OpenClaw installed (from the main repository)
- Git

## Installation Methods

### Method 1: Direct GitHub Installation (Recommended)

1. **Navigate to your OpenClaw extensions directory:**
   ```bash
   cd /path/to/openclaw/extensions
   ```

2. **Clone the personal-vault plugin:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/secure-file-system.git personal-vault
   cd personal-vault
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Build the plugin:**
   ```bash
   npm run build
   ```

5. **Configure OpenClaw to load the plugin:**
   
   Edit your OpenClaw configuration file (usually `openclaw.config.json` or similar) and add:
   ```json
   {
     "extensions": [
       "./extensions/personal-vault/index.ts"
     ]
   }
   ```

### Method 2: Symlink Installation (For Development)

1. **Clone the repository anywhere:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/secure-file-system.git
   cd secure-file-system
   ```

2. **Install dependencies and build:**
   ```bash
   npm install
   npm run build
   ```

3. **Create a symlink in OpenClaw extensions directory:**
   ```bash
   cd /path/to/openclaw/extensions
   ln -s /full/path/to/secure-file-system personal-vault
   ```

4. **Add to OpenClaw configuration as shown above**

## Configuration

The plugin can be configured via OpenClaw's plugin API. Default configuration:

```json
{
  "vaultDir": "~/.openclaw/vault",
  "baseUrl": "http://localhost:3000"
}
```

### Configuration Options

- **vaultDir**: Directory where encrypted vault data will be stored (default: `~/.openclaw/vault`)
- **baseUrl**: Base URL for the secure portal delivery method (default: `http://localhost:3000`)

## Verification

After installation, verify the plugin loaded successfully:

1. **Start OpenClaw:**
   ```bash
   openclaw start
   ```

2. **Check the logs for:**
   ```
   Personal Vault extension loaded successfully
   ```

3. **Verify available tools:**
   The following tools should now be available to your OpenClaw agent:
   - `VaultStore` - Store personal data
   - `VaultQuery` - Query vault contents
   - `VaultRequest` - Submit data access requests
   - `VaultApprove` - Approve/reject requests
   - `VaultAudit` - View audit logs

## Quick Test

Test the plugin with a simple storage operation:

```typescript
// Through OpenClaw agent interface
"Store my COVID vaccination record from 2024-01-15, manufacturer Pfizer, dose 1"
```

The agent should use the `VaultStore` tool to securely encrypt and store your data.

## Troubleshooting

### Plugin not loading

- **Check OpenClaw logs** for any errors during plugin initialization
- **Verify the path** in your OpenClaw configuration is correct
- **Ensure the plugin is built**: Run `npm run build` in the plugin directory

### Build errors

- **Ensure Node.js version** is >= 22.0.0: `node --version`
- **Clear and reinstall dependencies**:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  npm run build
  ```

### Type errors

- The plugin includes type stubs for `openclaw/plugin-sdk` in the `types/` directory
- If you see type errors, make sure TypeScript is using the correct type roots

## Development

### Watch Mode

For development, use watch mode to automatically rebuild on changes:

```bash
npm run dev
```

### Testing

Run tests with:

```bash
npm test
```

## Uninstallation

1. **Remove from OpenClaw configuration** (remove the extension entry)
2. **Delete the plugin directory:**
   ```bash
   rm -rf /path/to/openclaw/extensions/personal-vault
   ```
3. **Optional: Remove vault data:**
   ```bash
   rm -rf ~/.openclaw/vault
   ```

## Security Notes

- Vault data is encrypted at rest using AES-256-GCM
- Never commit your vault passphrase to version control
- The vault directory (`~/.openclaw/vault`) contains sensitive data - ensure proper file permissions (0700)
- Regular backups of the vault directory are recommended

## Support

For issues or questions:
- GitHub Issues: https://github.com/YOUR-USERNAME/secure-file-system/issues
- OpenClaw Discord: https://discord.gg/openclaw

## License

MIT License - see [LICENSE](LICENSE) for details
