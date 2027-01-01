# profile.md — Single Source of Truth
Owner: Sumon Paul
Last updated: 2026-12-31
Privacy: PRIVATE. Do not commit to public repositories.
Rule: Every claim here must be verifiable. Unknown = [TBC], never guessed.

---

## 1. Identity

| Field | Value |
|---|---|
| Name | Sumon Paul |
| Location | Dhaka, Bangladesh |
| Email | sumonpaul461@gmail.com |
| Phone | 01714121715 |
| Languages | Bangla (native), English (professional, non-native) |
| Domain | paulco.xyz (Cloudflare Free plan) |
| Public app | ops.paulco.xyz (via Cloudflare Tunnel) |
| YouTube | "Cloud Engineer" |
| LinkedIn | [TBC] |
| GitHub | [TBC] |
| Portfolio repo | [TBC] |

## 2. Professional Summary

Infrastructure and cloud platform engineer with around 7 years of
hands-on experience across ISP operations, enterprise IT modernization,
and sovereign public cloud. Strong in Linux, OpenStack, Ceph,
virtualization, networking, and automation. Built and maintained a
private home lab for continuous hands-on learning. Currently expanding
into Kubernetes internals, Go, and operator development.

Positioning: I understand systems by architecture and root cause,
not by memorizing commands. I use documentation and AI as tools,
and I make sure I can explain why something works.

## 3. Target Roles

Primary: Platform Engineer, Cloud Engineer, DevOps Engineer
Secondary: SRE, Infrastructure Engineer, Systems Engineer (Cloud)
Open to: any organization, local or remote. Not company-specific.

## 4. Certifications

| Cert | Level / Code | Year | Expiry | Credential ID |
|---|---|---|---|---|
| CompTIA A+ | — | [TBC] | [TBC] | [TBC] |
| Cisco CCNA | — | [TBC] | [TBC] | [TBC] |
| MikroTik MTCNA | — | [TBC] | [TBC] | [TBC] |
| Microsoft MCSA | — | [TBC] | n/a (retired) | [TBC] |
| Red Hat RHCSA | — | [TBC] | [TBC] | [TBC] |
| Red Hat RHCE | — | [TBC] | [TBC] | [TBC] |
| AWS | Solutions Architect Associate [CONFIRM] | [TBC] | [TBC] | [TBC] |
| Kubernetes CKA | — | [TBC] | [TBC] | [TBC] |

NOTE: CKA and RHCE expire. Verify before listing as "active".

## 5. Experience (canonical — use identical dates everywhere)

### Kumudini Pharma Limited — DevOps Engineer
Jan 2020 – Dec 2022
- Company had low IT adoption; multiple sister concerns served from
  one central setup; expensive outsourced managed services despite
  owning servers and a datacenter.
- Modernized servers, network, system services and applications.
- Migrated legacy stack (Oracle DB, MSSQL, Visual Studio apps,
  Oracle Forms across remote branch offices) toward automated,
  version-controlled, monitored operations.
- Introduced CI/CD, Terraform + Ansible, Prometheus + ELK.
- Result: reduced dependency on paid managed services. [ quantify if possible ]

### Dhamashi Group — System Engineer
[TBC start] – [TBC end]
- L2/L3 support across multiple small sister companies.
- NOTE: currently omitted from resume. Include if needed to
  support total years of experience.

### Aamra Networks Limited — Cloud Engineer
Jan 2023 – Jan 2026
- Nationwide ISP + private cloud + datacenter colocation +
  managed mail + monitoring provider.
- Stack: Linux, OpenStack OneStorage, VMware ESXi, Proxmox, Docker,
  distributed Zimbra (Network edition) with Barracuda ESG / ESS,
  SMTP relay, Microsoft Exchange, Office 365,
  Nagios, Zabbix, Prometheus-Grafana, Ansible, Terraform, CI/CD, AWS.
- Customer-facing support and R&D.

### Meghna Cloud — Platform Engineer
Feb 2026 – Nov 2026
- Sovereign cloud provider hosted at Tier-4 certified BDCCL;
  served banks, government, private enterprises and telcos.
- Owned backend platform: OpenStack, Proxmox, Ceph,
  Prometheus-Grafana, Zabbix, Graylog, Ansible, Terraform, CI/CD.
- Physical server management: Inspur compute/storage/GPU,
  Arista and MikroTik network gear.
- Cross-team change process: every production change discussed
  with Network, Developer and Cyber Security teams before execution.
- END OF ROLE: company wound down operations in November 2026
  due to the political situation. Not performance-related.

### Total experience math
Verified subtotal (2020–2026): ~6 years 11 months
Plus Dhamashi [TBC]
Claim rule: <1.5y Dhamashi -> "around 7 years"
            >=1.5y Dhamashi -> "8+ years"

## 6. Employment Status

Available immediately. Role ended Nov 2026 because the employer
ceased operations. Financial pressure is real; do not disclose
desperation in interviews. Anchor on value, not urgency.

## 7. Production / R&D Infrastructure Exposure

| Layer | Detail |
|---|---|
| Warm storage | Inspur NF5466M6 x3+, 24x12TB SATA + 2x480GB SSD RAID1, ~288TB raw / ~96TB @3x replica, 2x100G + 1G IPMI, Ceph OSD |
| Cold storage | Inspur NF5486M5 x2+, 400TB+ raw / ~133TB usable, archive/backup |
| GPU | Inspur NF5688M6 x2+, up to 8x A100/H100, 1TB+ ECC RAM, 4x100G |
| Compute | Inspur NF5280M6 |
| Network | Arista switches, MikroTik routers/switches |
| Networks | IPMI 172.16.3.0/24, OS 172.16.10.0/24 |
| Scale discussed | ~1,456 physical cores, ~23,296 vCPU, ~13TB RAM, 393TB+ storage, 400+112 floating IPs |
| Monitoring | Zabbix (distributed), Prometheus-Grafana, Graylog, Nagios |
| Access security | Evaluated FreeIPA and open-source access management |
| Backup R&D | Cross-platform restore: OpenStack/Ceph backup -> Proxmox/KVM |

## 8. Home Lab Inventory (no public IP; Cloudflare Tunnel based)

| Host | Hardware | Role |
|---|---|---|
| Desktop 1 | 4 core / 16GB / 250GB SSD | Single-node Kolla-Ansible OpenStack |
| Desktop 2 | 4 core / 16GB / 250GB SSD | Docker host: cloudflared, Floci emulator |
| Desktop 3 | 4 core / 16GB / 250GB SSD | Available / spare |
| Laptop 1 | Pentium B950 2 core / 8GB / 220GB SSD + 450GB HDD | k3s single node |
| Laptop 2 | Pentium B950 2 core / 8GB / 220GB SSD + 450GB HDD | k8s setup, currently idle |
| Router | MikroTik | LAN gateway, no public IP |

### IP / service map
| Address | Purpose |
|---|---|
| 192.168.0.1 | LAN gateway (MikroTik) |
| 192.168.0.43 | Kolla-Ansible OpenStack (single node) |
| 192.168.0.47 | k3s single node (laptop) |
| 192.168.0.245 | Docker host: cloudflared, Floci (4566 / 4500) |
| 192.168.0.250 | OpenStack / Horizon (alternate setup) |
| 192.168.0.218 | Neutron public router external gateway |
| 20.20.20.1 | Internal tenant subnet gateway |
| ops.paulco.xyz | Horizon published via Cloudflare Tunnel |

### Exposure model
No public IP, no port forwarding. A Docker container running
cloudflared on an instance inside the OpenStack lab connects
outbound to Cloudflare; the private origin is registered in the
Cloudflare dashboard and served at ops.paulco.xyz.

## 9. Skills — Honest Three-Tier Matrix

### Tier A — Proven in production (can defend under questioning)
Linux administration, OpenStack operations, Ceph operations and
troubleshooting, Proxmox, VMware ESXi, networking (VLAN, routing,
NAT, MikroTik), Zimbra mail + Barracuda gateway, monitoring
(Zabbix, Prometheus-Grafana, Graylog), Ansible, Terraform,
CI/CD pipelines, Docker, customer support, physical hardware.

### Tier B — Hands-on in lab (can demo, limited production depth)
Kolla-Ansible single/multi-node, kubeadm / k3s cluster setup,
basic Kubernetes objects (namespace, pod, deployment, service,
PV/PVC), Helm basics, Git, Cloudflare Tunnel, Floci / LocalStack
AWS emulation, OpenShift basics (SCC, non-root images).

### Tier C — Learning, NOT yet claimable
Go programming, Operator / CRD / controller development,
Kubernetes internals (etcd, API aggregation, scheduler internals),
CSI / CNI internals, RBAC design, Kubespray / Cluster API,
advanced Helm (schema, subcharts, library charts),
ArgoCD / FluxCD GitOps, DSA and coding assessments,
Neutron OVS/OVN packet-flow depth, Terraform state drift at scale,
TLS internals, AppsCode products hands-on
(KubeDB, KubeStash, KubeVault, Voyager, Guard).

RULE: Never present Tier C as Tier A. Use the honest-bridge script.

## 10. Story Bank (real incidents — see interview-prep.md)

| ID | Story | Outcome known? |
|---|---|---|
| S1 | osd18 flapping down | [TBC — fill real root cause] |
| S2 | cephadm repeated OSD create failure (EACCES / EIO) | [TBC] |
| S3 | Hybrid encryption: manual + automated OSDs | [TBC] |
| S4 | admin keyring malformed -> RADOS errno 5 | [TBC] |
| S5 | MikroTik CHR: .img works, .qcow2 fails to launch | [TBC] |
| S6 | 2 floating IPs vs 10 instances -> access design | [TBC] |
| S7 | Same-domain mail landing in Junk (Zimbra + Barracuda) | [TBC] |
| S8 | Kumudini legacy -> DevOps migration | Known (narrative) |
| S9 | Meghna cross-team production change control | Known (process) |
| S10 | One Ceph cluster serving two OpenStack clouds | [TBC] |

## 11. Content / Brand

YouTube channel: "Cloud Engineer"
Current project: OpenStack beginner playlist
Script style: first person ("I will", "I am running"), modern intro,
no religious greeting, SEO-friendly English titles, Bangla delivery.
Interest: speaking at tech conferences.

## 12. Working / Learning Format Contract

- Explanation in Bangla; technical content in simple English.
- No script files. Copy-paste commands, each with a short why.
- Per topic: concept -> practical -> break-fix drill -> explanation.
- One step per response, with an explicit exit condition.
- No hour/day/week/deadline based plans.
- Documents: short ToC, one short filename at top, README style.
- Structure: requirements -> official link + version check ->
  install -> verify -> operate -> maintain -> uninstall/cleanup.
- All practice on the existing home lab. Zero spend.
- Do not assume prior knowledge from older notes.

## 13. Known Weakness (own words)

Speaking fluent, organized English on camera. Technical ability is
not the bottleneck; verbal delivery is. Mitigation: short-sentence
scripts, read-aloud drills, recorded self-review.

## 14. Open Items [TBC]

1. Dhamashi Group start/end dates
2. Exact AWS certification code and year
3. Expiry status of CKA / RHCE / CCNA
4. Education: degree, institute, passing year
5. LinkedIn URL, GitHub username
6. Real root cause + outcome for S1–S7, S10
7. Confirm: Ceph osd18 issue was production or lab?
8. Confirm: current lab has no public IP

## 15. Security Hygiene

- Never paste live tokens, keyrings or cloud keys into chats or repos.
- Cloudflare Tunnel token shared in an old chat -> rotate.
- Ceph admin keyring shared in an old chat -> restrict usage,
  prefer a scoped client (client.sumon) over client.admin.
- .env, *.keyring, *token*, profile.md must be gitignored.
- Redact before sharing logs: replace secrets with <REDACTED>.
