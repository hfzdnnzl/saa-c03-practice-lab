# Coverage

SAA-C03 Practice Lab — question bank v2.2.0.

**650 questions · 34 topics · 4 domains · 86 multiple-response items · 1,950 per-option notes**

The bank is distributed across the four scored domains and covers the core architecture services plus the in-scope analytics, container, serverless, migration, observability and recognition-level service families.

**Integrity checks:** 650 unique IDs and stems; 564 single-answer and 86 multiple-response items; every single has 4 options and 1 correct answer, every multi has 5 options and 2 sorted correct answers; all 34 topics populated; all 1,950 incorrect options have a review note.

**Service labels:** all 650 questions have one primary service or guidance label, using 124 labels across 16 categories. Four service-agnostic resilience-practice questions use the `Architecture best practices` label; the rest use an AWS service or cost-management program.

## Design Secure Architectures

30% of scored content · 195 questions · 10 topics · strength window 58

| Topic | Question ID | Bank | Test | Strength window | Multi-response |
|---|---|---:|---:|---:|---:|
| IAM & federation | `sec-iam` | 28 | 14 | 8 | 5 |
| Multi-account governance | `sec-governance` | 22 | 11 | 6 | 2 |
| VPC & network security | `sec-vpc` | 30 | 15 | 9 | 3 |
| Edge & application protection | `sec-edge` | 22 | 11 | 7 | 4 |
| Encryption & key management | `sec-encryption` | 20 | 10 | 6 | 1 |
| Audit, detection & compliance | `sec-detection` | 20 | 10 | 6 | 2 |
| Incident response & findings | `sec-incident` | 12 | 6 | 4 | 2 |
| Directory & workforce identity | `sec-directory` | 15 | 8 | 4 | 2 |
| Data protection & privacy | `sec-data-protection` | 16 | 8 | 5 | 2 |
| Compliance & audit evidence | `sec-compliance` | 10 | 5 | 3 | 3 |

## Design Resilient Architectures

26% of scored content · 169 questions · 7 topics · strength window 51

| Topic | Question ID | Bank | Test | Strength window | Multi-response |
|---|---|---:|---:|---:|---:|
| High availability & multi-AZ | `res-ha` | 28 | 14 | 8 | 5 |
| Disaster recovery & backups | `res-dr` | 28 | 14 | 8 | 5 |
| Messaging & loose coupling | `res-messaging` | 25 | 13 | 8 | 4 |
| Caching, state & proxies | `res-caching` | 20 | 10 | 6 | 2 |
| Containers, serverless & automation | `res-compute` | 24 | 12 | 7 | 2 |
| Multi-Region & global failover | `res-global` | 22 | 11 | 7 | 3 |
| Operational resilience | `res-ops` | 22 | 11 | 7 | 2 |

## Design High-Performing Architectures

24% of scored content · 156 questions · 10 topics · strength window 47

| Topic | Question ID | Bank | Test | Strength window | Multi-response |
|---|---|---:|---:|---:|---:|
| Storage performance | `perf-storage` | 18 | 9 | 5 | 2 |
| Compute performance & elasticity | `perf-compute` | 18 | 9 | 5 | 3 |
| Database performance | `perf-database` | 22 | 11 | 7 | 2 |
| Network performance | `perf-network` | 18 | 9 | 5 | 3 |
| Data ingestion & analytics | `perf-data` | 20 | 10 | 6 | 2 |
| Containers & registries | `perf-containers` | 12 | 6 | 4 | 2 |
| Serverless application patterns | `perf-serverless` | 12 | 6 | 4 | 2 |
| Performance observability | `perf-observability` | 8 | 5 | 2 | 1 |
| Specialty & recognition services | `perf-specialty` | 16 | 8 | 5 | 2 |
| Migration & transfer | `perf-migration` | 12 | 6 | 4 | 1 |

## Design Cost-Optimized Architectures

20% of scored content · 130 questions · 7 topics · strength window 39

| Topic | Question ID | Bank | Test | Strength window | Multi-response |
|---|---|---:|---:|---:|---:|
| Cost visibility & governance | `cost-visibility` | 20 | 10 | 6 | 2 |
| Compute cost optimization | `cost-compute` | 24 | 12 | 7 | 4 |
| Storage cost optimization | `cost-storage` | 22 | 11 | 6 | 3 |
| Database cost optimization | `cost-database` | 16 | 8 | 5 | 1 |
| Network & transfer cost | `cost-network` | 22 | 11 | 7 | 4 |
| Cost-aware architecture | `cost-architecture` | 14 | 7 | 4 | 2 |
| Hybrid & transfer economics | `cost-hybrid` | 12 | 6 | 4 | 1 |

## Strength windows

Domain strength uses the most recent answered questions up to: security **58**, resilience **51**, performance **47**, cost **39**. Each window is three times the domain's expected scored-question count in the 65-question exam.

Topic windows apportion each domain window across its topics by each topic's share of the domain question bank. The topic windows sum exactly to the domain window. Unanswered questions are excluded.

## Topic test sizing

Each topic test draws a random set from its bank. The count scales with topic breadth:

```text
min(15, max(5, round(0.5 × topic bank size)))
```

Domain tests keep the fixed blueprint counts 19 / 17 / 16 / 13. The full final samples 65 questions with that same mix.

## Service breadth

In addition to the core architecture services, the bank contains recognition-level coverage of:

- **Analytics:** Athena, EMR, Glue, Kinesis, MSK, OpenSearch, Lake Formation, Redshift, Quick, Data Pipeline, AppFlow, Data Exchange.
- **Containers and serverless:** ECS, EKS, Fargate, ECR, ECS Anywhere, EKS Anywhere, EKS Distro, Lambda, API Gateway, Serverless Application Repository.
- **Database breadth:** RDS, Aurora, Aurora Serverless, DynamoDB, ElastiCache, Redshift, Neptune, DocumentDB, Keyspaces, OpenSearch, DAX and RDS Proxy.
- **Migration and edge:** DataSync, DMS, Snow Family, Transfer Family, Storage Gateway, Outposts, Wavelength, VMware Cloud on AWS, Global Accelerator and Client VPN.
- **Management and observability:** CloudWatch, X-Ray, CloudFormation, Systems Manager, Config, Compute Optimizer, Health Dashboard, Managed Grafana, Managed Prometheus, Proton, License Manager and Well-Architected Tool.
- **Specialty services:** Comprehend, Lex, Polly, Rekognition, SageMaker AI, Textract, Transcribe, Translate, Kinesis Video Streams, Amplify and Device Farm.
