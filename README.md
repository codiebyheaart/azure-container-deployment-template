# CodieByHeart — Azure Deployment Template (Bicep)

**Purpose:** Example repository that demonstrates how to deploy a TypeScript monorepo (Next.js Web-API + Node Worker)
to Azure using **Azure Container Apps**, **Service Bus**, **PostgreSQL**, **Key Vault**, **Blob Storage**, and **Application Insights**.

This scaffold uses Bicep for IaC and includes example GitHub Actions for CI/CD. Resource names include the `codiebyheart` namespace.

## What's included
- `apps/web-api/` — minimal Next.js app with an API route that enqueues a message to Service Bus (example stub).
- `apps/worker/` — Node.js worker that dequeues messages (stub).
- `infra/main.bicep` — Bicep template that creates Resource Group scoped resources (Container Apps environment, Service Bus, PostgreSQL flexible server, Key Vault, Storage, App Insights).
- `.github/workflows/` — build and deploy workflows (placeholders; you must add secrets).
- `docs/azure-setup.md` — instructions and required GitHub secrets.

## Quick start (developer)
1. Review `infra/main.bicep` and customize parameters (location, admin user, etc).
2. Deploy infra (locally with Azure CLI):
   ```bash
   az group create -n codiebyheart-rg -l eastus
   az deployment group create -g codiebyheart-rg -f infra/main.bicep -p prefix="codiebyheart" location="eastus"
   ```
3. Build container images for `web-api` and `worker`, push to ACR or Docker Hub, then update Container Apps image settings (or wire via GitHub Actions).

## GitHub Secrets (used by workflows)
- AZURE_CREDENTIALS (service principal JSON)
- ACR_LOGIN_SERVER (if using ACR)
- ACR_USERNAME / ACR_PASSWORD (if using ACR)
- POSTGRES_CONNECTION (optional)
- SERVICE_BUS_CONNECTION (optional)
- KEYVAULT_URI (optional)

## Notes
- The apps are minimal stubs intended to be replaced by real Next.js/TypeScript code in your monorepo.
- Bicep file is a starting point — review pricing/tier choices before deploying to production.
