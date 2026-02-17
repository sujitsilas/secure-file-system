# Personal Vault Extension for OpenClaw

Production-ready secure encrypted personal data vault with granular access control, approval workflows, and multi-factor authentication.

## ✨ Features

### 🔐 **Enterprise-Grade Encryption**
- AES-256-GCM encryption at rest
- Per-document encryption keys
- Secure key derivation (scrypt/argon2id)

### 🔑 **Multi-Factor Authentication**
- Passphrase authentication
- Device pairing with digital signatures
- Biometric integration support
- Hardware key (FIDO2) support

### 📋 **Structured Data Management**
- **Medical Records**: Vaccinations, prescriptions, lab results
- **Employment History**: Contracts, certifications, performance reviews
- **Identity Documents**: Passports, licenses, national IDs
- **Financial Records**: Bank accounts, tax returns, investments

### ✅ **Approval Workflows**
- Request-based access control
- Time-bound permissions
- Usage limits
- Field-level access restrictions

### 📊 **Audit Logging**
- Immutable audit trail
- All access attempts logged
- Compliance-ready reporting

## 🚀 Quick Start

### Installation

```bash
# Clone the plugin
git clone https://github.com/YOUR-USERNAME/secure-file-system.git
cd secure-file-system

# Install dependencies
npm install

# Build the plugin
npm run build
```

### Add to OpenClaw

1. **Copy or symlink** the plugin to your OpenClaw extensions directory:
   ```bash
   cp -r /path/to/secure-file-system /path/to/openclaw/extensions/personal-vault
   ```

2. **Configure OpenClaw** to load the plugin by adding to your `openclaw.config.json`:
   ```json
   {
     "extensions": [
       "./extensions/personal-vault/index.ts"
     ]
   }
   ```

3. **Start OpenClaw** and the vault will be available!

## 💡 Usage Examples

### Store Medical Record

```
"Store my COVID vaccination record from 2024-01-15, manufacturer Pfizer, dose 1"
```

The agent will use the `VaultStore` tool to securely encrypt and store your data.

### Query Vault

```
"What medical records do I have in my vault?"
```

Returns metadata (no sensitive data) about stored records.

### Request Data Access

```
"Create a data request for ABC Company to access my vaccination records for employment verification"
```

Submits a request that requires approval.

### Approve Request

```
"Approve request req-123 with one-time use restriction"
```

Approves the request with specified restrictions.

## 🔧 Available Tools

- **VaultStore** - Store personal data securely
- **VaultQuery** - Search vault contents (metadata only)
- **VaultRequest** - Submit data access requests
- **VaultApprove** - Approve/reject access requests
- **VaultAudit** - View audit logs

## 📁 Project Structure

```
personal-vault/
├── src/
│   ├── storage/          # Encrypted storage layer
│   ├── auth/             # Authentication & MFA
│   ├── access/           # Access control & workflows
│   ├── delivery/         # Secure packaging & delivery
│   ├── tools/            # OpenClaw agent tools
│   ├── index.ts          # Main exports
│   └── plugin-entry.ts   # Plugin registration
├── types/                # TypeScript type definitions
├── index.ts              # Plugin entry point
├── package.json
├── tsconfig.json
└── README.md
```

## 🔒 Security

- **Encryption**: AES-256-GCM with per-document keys
- **Key Derivation**: Scrypt (argon2id supported)
- **File Permissions**: 0600 for sensitive files, 0700 for directories
- **Audit Trail**: Immutable logs for compliance

## 🧪 Development

### Watch Mode

```bash
npm run dev
```

### Testing

```bash
npm test
```

### Type Checking

```bash
npm run build
```

## 📖 Documentation

- [Installation Guide](INSTALL.md) - Detailed installation instructions
- [Architecture](ARCHITECTURE.md) - Technical architecture and design
- [Examples](examples/) - Usage examples

## 🤝 Contributing

Contributions are welcome! Please ensure:
1. Code passes TypeScript compilation
2. Follow existing code style
3. Add tests for new features
4. Update documentation

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/YOUR-USERNAME/secure-file-system/issues)
- **OpenClaw Discord**: https://discord.gg/openclaw
- **Documentation**: https://docs.openclaw.ai

## 🎯 Compliance

Designed for compliance with:
- **GDPR**: Right to access, right to erasure, consent management
- **HIPAA**: Medical data encryption and audit logging
- **CCPA**: Personal information protection

---

**Note**: Replace `YOUR-USERNAME` with your actual GitHub username before publishing.
