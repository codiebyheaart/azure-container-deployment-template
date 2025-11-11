# Azure Setup & Secrets

## Required Azure permissions
- A Service Principal with contributor rights to the target resource group to be used by GitHub Actions.

## Recommended GitHub Secrets
- `AZURE_CREDENTIALS` (Service Principal JSON; used by azure/login)
- `AZURE_RG` (target resource group name)
- `ACR_LOGIN_SERVER`, `ACR_USERNAME`, `ACR_PASSWORD` (if using ACR)
- `SERVICE_BUS_CONNECTION` (optional runtime secret)
- `POSTGRES_CONNECTION` (optional runtime secret)
- `KEYVAULT_URI` (optional)

## Suggested steps
1. Create a resource group, or provide `AZURE_RG` for the workflows.
2. Deploy `infra/main.bicep` using Azure CLI or GitHub Actions.
3. Build and push container images to your registry (ACR or Docker Hub).
4. Create Container Apps referencing the images and wiring up environment variables/secrets via Key Vault.
5. Configure App Insights instrumentation key and monitor logs.
