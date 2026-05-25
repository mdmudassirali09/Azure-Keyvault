import { SecretClient } from '@azure/keyvault-secrets'
import { DefaultAzureCredential } from '@azure/identity'
import dotenv from 'dotenv'

dotenv.config()

const keyVaultName = process.env.KEYVAULT;

async function getAllSecrets(): Promise<{ [key: string]: string }> {
  const credential = new DefaultAzureCredential();
  const client = new SecretClient(`https://${keyVaultName}.vault.azure.net`, credential);
  const secrets = client.listPropertiesOfSecrets();
  const result: { [key: string]: string } = {};
  for await (const secret of secrets) {
    const secretValue = await client.getSecret(secret.name);
    result[secret.name] = secretValue.value || "";
  }
  return result;
}

async function setSecrets(secrets: { [key: string]: string }) {
  const credential = new DefaultAzureCredential();
  const client = new SecretClient(`https://${keyVaultName}.vault.azure.net`, credential);
  for (const secret in secrets) {
    await client.setSecret(secret, secrets[secret]);
  }
}

async function main() {
  const allSecrets = await getAllSecrets();
  console.log(JSON.stringify(allSecrets));
  // const secrets = {
  //   "key1": "value1",
  //   "key2": "value2",
  //   "key3": "value3"
  // }
  // await setSecrets(secrets);
}

main().catch((err) => console.error(err));