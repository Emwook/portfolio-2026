# Portfolio Infrastructure

A self-hosted, automated portfolio ecosystem built with Next.js and Sanity.io. This repository manages the primary landing site and acts as the entry point for various project subdomains.

## Live Environment
**URL:** [emilialukasiuk.com](https://emilialukasiuk.com)

## Technical Stack
* **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS
* **CMS:** Sanity.io (Headless Content Management)
* **Infrastructure:** Docker, Nginx
* **Networking:** Cloudflare Tunnels (Argo)
* **Automation:** GitHub Actions, Watchtower

## Architecture and Deployment
The application is containerized using Docker and hosted on private hardware. Exposure to the public internet is handled via Cloudflare Tunnels, providing secure access without opening inbound ports on the local network.

The CI/CD pipeline is fully automated:
1. **Build:** GitHub Actions triggers on push to build and push the Docker image.
2. **Deployment:** Watchtower monitors the image registry on the server.
3. **Update:** Upon detecting a new image, Watchtower automatically pulls the update and restarts the container.

Nginx serves as a reverse proxy, routing traffic to the main site and managing various project subdomains to ensure isolation between web applications.

## Roadmap
* **WebAssembly (Wasm) Integration:** Implementing server-side backend logic via Wasm to enable high-performance code execution showcases that do not require local cloning or building.
* **Scalability:** Implementation of additional project subpages and automated subdomain provisioning for new web projects.

## Local Development

### Prerequisites
* Node.js (LTS)
* Docker (Optional, for container testing)

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env.local`:
    ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
### Commands
`npm run dev`: Starts the development server.

`npm run build`: Compiles the application for production.

`docker-compose up`: Launches the full production environment locally.