# Content Source

**Single source of truth for everything the site says.** Models may only use facts from this file. Anything marked `TODO` must appear on the site as a visible `TODO` placeholder.

**Owner approval:** items below are drafted from what the owner has shared in earlier conversations. Nothing is final until the owner changes `[candidate]` to `[approved]`. Models treat `[candidate]` items as usable draft copy but must not embellish them.

## Identity and contact
- Display name: Sokey [approved]
- Full name / headline name: TODO
- Email (for `mailto:`): TODO
- GitHub profile URL: TODO
- LinkedIn URL: TODO
- Location: TODO (or omit)

## Home
- Headline: TODO (owner to write; draft idea: "Networking and systems administration student building toward infrastructure and platform engineering")
- Target roles: Platform Engineer, Infrastructure Engineer, DevOps Engineer [approved]
- Focus: operating and maintaining internal infrastructure [approved]

## About Me
- Student in a networking and systems administration program [approved]
- Interested in roles centered on maintaining and operating internal infrastructure rather than only product CI/CD delivery [approved]
- Currently learning: Infrastructure as Code (Terraform, Ansible) [approved]
- Interests: self-hosting, 3D printing, local AI experiments [approved]
- TODO: graduation date, school name (only if owner wants them public), certifications

## Projects
Status key: Completed / Coursework / Planned. Entries must not overstate status.

1. **Homelab** [approved] | Category: Infrastructure | Status: Ongoing
   Self-hosted lab on a small Ubuntu Server machine running a multi-container Docker Compose stack (game servers, a Discord bot, a backup container) behind a UniFi router with segmented VLANs. WireGuard VPN for remote access. Work so far includes DNS/DNSSEC and TLS labs. Tech: Ubuntu Server, Docker Compose, WireGuard, Portainer, UniFi, LXD, BIND9.

2. **TabVault** [approved] | Category: Software | Status: Completed (multiple versions)
   Browser tab management tool: a Manifest V3 Chrome/Brave extension with a Flask backend and local web UI. Features include saving and loading workspaces, per-tab metadata, multi-select and bulk actions, duplicate detection, and groups. Repository is private, so no link. Tech: JavaScript, Python, Flask.

3. **Web Application Vulnerability Assessment** [approved] | Category: Security | Status: Coursework
   Assessment of a deliberately vulnerable course web app, run in an isolated VM. Part I covered SQL injection and cross-site scripting; Part II covers CSRF, broken access control, DOM-based XSS and clickjacking. Describe findings categories only; no exploit details. Tech: Parrot OS VM, Tomcat app.

4. **Local AI experiments** [approved] | Category: Software | Status: Ongoing
   Running local language models on a personal desktop and testing agentic coding tools, with attention to sandboxing and security. Tech: Ollama, Qwen models, Cline. Do not describe the planned GPU machine as completed.

## Gear and Tools
**Hardware**
- Lenovo ThinkCentre M93 Tiny running Ubuntu Server (always-on lab server) [approved]
- Minisforum MS-A2 Miniature workstation running VMs via proxmox hypervisor [approved]
- UniFi Dream Router 7 with VLAN segmentation [approved]
- Windows desktop (main workstation) [approved]
- TODO: monitor, peripherals, 3D printer model, anything else the owner wants listed

**Software and platforms**
- Docker and Docker Compose, Portainer, WireGuard (wg-easy), LXD [approved]
- Ubuntu Server, Parrot OS (VM) [approved]
- Git/GitHub, VS Code [approved]
- Ollama, Qwen models, Cline [approved]

**Currently exploring / planned** (must be labeled as such)
- Terraform and Ansible [approved]
- Nginx Proxy Manager with Let's Encrypt for internal HTTPS [approved]
- A dedicated Linux machine for local AI [approved]

## Do NOT publish (hard exclusions)
- IP addresses, subnets, VLAN IDs of the home network, port-forwarding details, hostnames, SSIDs
- Names or details of friends or family, or the friend group
- Server names or addresses of game servers
- Anything from `.env` files or credentials
- Exploit step-by-step details from the security coursework
