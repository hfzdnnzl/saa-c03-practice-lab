# SAA-C03 Practice Lab

A self-contained practice-test web app for the **AWS Certified Solutions Architect – Associate (SAA-C03)** exam.

It runs entirely in the browser with no build step or external runtime dependencies. Attempt history is stored in `localStorage` and can be exported/imported as versioned JSON. When cloud sync is configured, signed-in users also get a private per-user history in AWS via Cognito, API Gateway, Lambda and DynamoDB.

## Run it

Open `index.html` directly in a modern browser, or serve the folder locally:

```bash
cd "SAA-C03 Practice Lab"
python3 -m http.server 8765
# http://127.0.0.1:8765/
```

A local server is recommended so `localStorage` has a consistent origin in every browser. Sign-in requires a secure context: `https://` or `localhost`.

## Features

- **Quick Test** — 10 single-answer questions, random each time, balanced 3 security / 3 resilience / 2 performance / 2 cost. It avoids the previous two quick tests and prioritises questions seen least often.
- **Domain Tests** — fixed counts matching the exam blueprint: 19 security, 17 resilience, 16 performance, 13 cost.
- **Topic Tests** — 34 focused topics. Each test draws a topic-sized set of 5–15 questions from that topic's bank; the count scales with topic breadth.
- **Full Final** — 65 questions, 130-minute countdown, 19/17/16/13 domain mix, question map, flagging and auto-submit at zero.
- **Strength Analysis** — recent-question windows sized to the exam blueprint: 58 security, 51 resilience, 47 performance and 39 cost answers. Toggles reveal blueprint-sized topic windows (apportioned from each topic's share of its domain) and per-service windows (30% of each service's bank, minimum one). Each question carries one primary service or guidance label.
- **History** — every submitted attempt is saved locally, synced to the cloud when signed in, and can be reopened for a full answer review.
- **Cloud sync** — optional Amazon Cognito sign-in with OAuth authorization-code + PKCE, password recovery and email verification. Attempts sync to a private per-user DynamoDB history. Guest mode remains available, and guest history can be moved into an account.
- **Answer review** — marks the correct and selected options, explains the correct approach, lists why every incorrect option fails, and shows the question's primary AWS service or guidance label. The label is hidden while a test is in progress.
- **Automatic deployment** — a push to `main` runs GitHub Actions, assumes an IAM role through GitHub OIDC, syncs the static app to S3 and invalidates CloudFront.
- **Data** — export history to JSON and import it later. Imports merge by attempt ID and skip duplicates.
- **Responsive layout** — desktop and mobile navigation, question map and readable touch targets.

The question bank contains **650 original practice questions** across **34 topics** (question bank v2.2.0), including 86 multiple-response items. Every question has one primary service or guidance label.

### Bank integrity

- 650 unique question IDs and 650 unique stems
- 564 single-answer items (4 options, 1 correct) and 86 multiple-response items (5 options, 2 correct)
- All 34 topics populated; every topic has its own test
- Every item includes an answer key and an explanation
- 1,950 per-option why-not notes: three incorrect-option explanations per question
- All 650 questions have one primary service/guidance label (124 labels across 16 categories; four service-agnostic resilience-practice items use the `Architecture best practices` label)
- A pairwise similarity pass was used to rewrite near-identical scenarios across domains

## Coverage

The bank covers the four SAA-C03 domains and the full architecture toolkit, including:

- **Security:** IAM and federation, Organizations/SCPs, Control Tower, VPC boundaries, hybrid connectivity, WAF/Shield, Network Firewall, KMS/CloudHSM/ACM, Secrets Manager, GuardDuty, Inspector, Macie, Security Hub, Detective, Artifact, Config, CloudTrail and compliance evidence.
- **Resilience:** multi-AZ patterns, RTO/RPO, backup and DR, Route 53/Global Accelerator failover, multi-Region replication, SQS/SNS/EventBridge/Step Functions, caching, containers, serverless automation, observability, quotas and recovery testing.
- **Performance:** S3/EBS/EFS/FSx, EC2 families and placement, Auto Scaling, Lambda/API Gateway, RDS/Aurora/DynamoDB/ElastiCache/Redshift/Neptune/DocumentDB/Keyspaces/OpenSearch, ELB/CloudFront/Route 53, analytics pipelines, containers, migration and recognition-level AI/media/front-end services.
- **Cost:** Cost Explorer/Budgets/CUR, purchasing models, right-sizing, storage lifecycles, database pricing, network and transfer economics, hybrid connections, chargeback and the Well-Architected cost pillar.

See `COVERAGE.md` for the topic-by-topic bank counts.

## Strength windows

Domain strength uses the most recent **answered** questions, up to:

| Domain | Window |
|---|---:|
| Security | 58 |
| Resilience | 51 |
| Performance | 47 |
| Cost | 39 |

These are three times the expected scored-question counts for the 65-question exam. Unanswered questions are excluded.

Topic strength windows apportion each domain window across its topics by each topic's share of the domain question bank; the topic windows sum exactly to the domain window. The sum ensures a domain sampled at topic level carries the same total weight as its domain window.

Service strength windows use 30% of each service's question-bank count, rounded, with a minimum of one and a maximum of that service's bank count. This is three times the service's expected scored-question frequency because the bank is ten times the exam size. Small windows are labelled **Early signal** rather than a verdict. All test modes count, including topic tests.

## Topic test sizing

A topic test samples half of that topic's current bank, rounded to the nearest whole question, with a minimum of 5 and a maximum of 15:

```text
min(15, max(5, round(0.5 × topic bank size)))
```

Larger topics therefore get longer tests. The exact count is shown on each topic card.

## Scoring

Each question is worth one point. Multiple-response items require exactly the correct set. Unanswered questions count as incorrect for the test score; they are excluded from the strength calculation because it only uses **answered** questions.

The full final scores all 65 questions for feedback. The real exam has 50 scored and 15 unscored questions, so the practice percentage is a raw study indicator, not an AWS scaled score.

## Cloud sign-in and history sync

Cloud sync is optional. If `data/cloud-config.js` is left with empty values, the app is fully local and no network calls are made. The checked-in config points at the deployed SAA-C03 lab backend and contains only public Cognito/API identifiers. Use the project-scoped `cloud/deployer-policy.json` for the deployment IAM user instead of `AdministratorAccess`. To enable it:

1. Deploy `cloud/site-template.yaml` if you do not already have a private S3 bucket and CloudFront distribution. It creates both with Origin Access Control and HTTPS, and outputs the bucket, distribution and site URL.
2. Deploy `cloud/template.yaml` with CloudFormation. It creates Cognito, the JWT-protected HTTP API, the Lambda function and the DynamoDB attempts table. Pass the site URL and local development URL as `CallbackUrls` / `CorsOrigins`.
3. Run `./cloud/write-frontend-config.sh <stack-name> <region>` to write the public Cognito/API settings into `data/cloud-config.js`.
4. Upload the updated static files and invalidate CloudFront.

The static frontend stays on S3 + CloudFront. The browser uses Cognito Hosted UI for sign-up/sign-in, then calls the API with a Cognito access token. The Lambda derives the user from the JWT `sub`; DynamoDB partitions attempts by that user ID.

Local cache keys:

- Guest history: `saa-c03-practice-lab:v1`
- Signed-in history: `saa-c03-practice-lab:user:<cognito-sub>:v1`
- Auth session: `saa-c03-practice-lab:auth:v1`

On sign-in, the app merges cloud history with the user's local cache and uploads local-only attempts. Guest attempts are not silently copied; the app offers to move them into the account. Signing out returns the app to guest mode. Clearing history while signed in clears both the account cache and cloud history.

See `cloud/README.md` for deployment, callback/CORS rules, and security notes.

## Automatic deployment on push

`.github/workflows/deploy.yml` runs on every push to `main` and can also be started manually. It uses GitHub OIDC to assume `saa-c03-practice-lab-github-deploy`, syncs the static app to the S3 bucket with `--delete`, uploads `index.html` with `no-cache`, and invalidates the CloudFront distribution.

The one-time IAM setup is `cloud/github-actions-role.yaml`: it creates the GitHub OIDC provider (unless you pass an existing provider ARN) and the tightly scoped deployment role. Its `GitHubOwnerId` and `GitHubRepoId` defaults match this repo and handle GitHub's immutable-ID OIDC subject format. The workflow reads four GitHub repository variables: `AWS_REGION`, `SITE_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID` and `AWS_DEPLOY_ROLE_ARN`. Until the role ARN variable is set, the workflow is skipped. See `cloud/README.md` for the exact setup commands.

## Files

```text
index.html                  App shell and screens
styles.css                  Visual design and responsive layout
app.js                      Test engine, selection, storage, strength, import/export
data/questions.js           Base 100 questions + domains + topics
data/expanded-topics.js     Additional topics and bank v2 metadata
data/security-extra-a.js    Security expansion, part A
data/security-extra-b.js    Security expansion, part B
data/resilience-extra.js    Resilience expansion
data/performance-extra.js   Performance expansion
data/cost-extra.js          Cost expansion
data/why-not-base.js        Per-option notes for the base 100
data/why-not-sec-a.js       Per-option notes for security expansion A
data/why-not-sec-b.js       Per-option notes for security expansion B
data/why-not-resilience.js  Per-option notes for resilience
data/why-not-performance.js Per-option notes for performance
data/why-not-cost.js        Per-option notes for cost
data/services.js            Per-question service/guidance labels + service taxonomy
data/cloud-config.js        Cognito + API settings (empty = local-only mode)
cloud/site-template.yaml    S3 + CloudFront static hosting with OAC
cloud/deployer-policy.json  Scoped IAM policy for the deployment user
cloud/template.yaml         CloudFormation backend: Cognito, API, Lambda, DynamoDB
cloud/write-frontend-config.sh  Writes deployed AWS outputs to data/cloud-config.js
cloud/github-actions-role.yaml  OIDC role for GitHub Actions static-site deploys
cloud/github-actions-bootstrap-policy.json  One-time OIDC setup permission
.github/workflows/deploy.yml    Push-to-main S3 sync + CloudFront invalidation
cloud/README.md             Cloud backend deployment and security guide
assets/favicon.svg          App icon
README.md                   This file
COVERAGE.md                 Topic-by-topic coverage and bank counts
```

## Data model

Local storage key: `saa-c03-practice-lab:v1`

Export shape:

```json
{
  "app": "SAA-C03 Practice Lab",
  "schemaVersion": 1,
  "exportedAt": "2026-12-20T15:00:00.000Z",
  "questionBankVersion": "2.2.0",
  "attempts": []
}
```

Each attempt stores its mode, title, scope, dates, timing, per-question selections, service labels and correctness, domain/topic breakdowns, and the question-bank version used.

The question bank also carries a `whyNot` map for the review screen. Each question has one short note for every incorrect option; these notes are bundled with the app and are not part of the history export.

## Notes

- Independent study tool; not affiliated with or endorsed by Amazon Web Services.
- Practice questions are original items written for this app, not official AWS exam questions.
- The app follows the SAA-C03 exam guide v1.1 domain blueprint and the official 65-question / 130-minute exam format.
