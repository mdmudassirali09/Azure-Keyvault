# Azure Key Vault TypeScript Utility

Small TypeScript script for reading and writing Azure Key Vault secrets using `@azure/keyvault-secrets` and `DefaultAzureCredential`.

## What this project does

- Loads environment variables from `.env`
- Connects to an Azure Key Vault defined by `KEYVAULT`
- Reads all secrets and prints them as JSON
- Includes a helper function to set/update secrets

## Prerequisites

- Node.js 18+ (recommended)
- An Azure subscription with access to a Key Vault
- Permissions to read and/or set secrets in that Key Vault
- Azure authentication available to `DefaultAzureCredential`

## Authentication options

This project uses `DefaultAzureCredential`, so you can authenticate in multiple ways.

### Option 1: Azure CLI login (local dev)

```bash
az login
```

### Option 2: Client ID + Client Secret (service principal)

Set these environment variables:

- `AZURE_TENANT_ID`
- `AZURE_CLIENT_ID`
- `AZURE_CLIENT_SECRET`

Then grant that app access to your Key Vault (for example, `Key Vault Secrets User` or equivalent secret permissions).

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root (or copy from `.env.example`):

```env
KEYVAULT=your-key-vault-name

# Optional: use these when authenticating with service principal credentials
AZURE_TENANT_ID=your-tenant-id
AZURE_CLIENT_ID=your-client-id
AZURE_CLIENT_SECRET=your-client-secret
```

Use only the Key Vault name, not the full URL.  
Example: if your vault URL is `https://my-vault.vault.azure.net`, set `KEYVAULT=my-vault`.

## Run

```bash
npm start
```

The script executes `index.ts` via `ts-node` and prints all secrets:

```json
{"secretA":"valueA","secretB":"valueB"}
```

## Writing secrets

`index.ts` already includes a `setSecrets(...)` function.  
To write secrets, update `main()` in `index.ts` to call it (the sample block is already present in comments).

Example:

```ts
const secrets = {
  key1: "value1",
  key2: "value2",
};
await setSecrets(secrets);
```

## Notes

- `DefaultAzureCredential` resolves credentials from multiple sources (Azure CLI, managed identity, environment variables, etc.).
- This script prints secret values to stdout. Avoid running it where logs are captured insecurely.
