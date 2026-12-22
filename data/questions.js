/*
 * SAA-C03 Practice Lab — question bank
 * Base 100 questions; the expanded bank adds 550 more across dedicated topic files.
 * This is an independent study aid and is not an official AWS product.
 */
window.SAA_DATA = {
  meta: {
    appName: "SAA-C03 Practice Lab",
    examCode: "SAA-C03",
    examName: "AWS Certified Solutions Architect – Associate",
    guideVersion: "1.1",
    bankVersion: "1.0.0",
    schemaVersion: 1,
    quickCount: 10,
    fullCount: 65,
    fullMinutes: 130,
    actualScored: 50,
    actualUnscored: 15,
    passingScore: 720,
    sourceNote: "Aligned to the SAA-C03 exam guide v1.1 (29 October 2026). Practice questions are original items, not official exam questions."
  },

  domains: [
    {
      id: "security",
      number: "01",
      name: "Design Secure Architectures",
      shortName: "Security",
      weight: 30,
      testSize: 19,
      strengthWindow: 58,
      color: "teal",
      tagline: "Identity, boundaries, encryption and evidence."
    },
    {
      id: "resilience",
      number: "02",
      name: "Design Resilient Architectures",
      shortName: "Resilience",
      weight: 26,
      testSize: 17,
      strengthWindow: 51,
      color: "blue",
      tagline: "Failure domains, recovery and loose coupling."
    },
    {
      id: "performance",
      number: "03",
      name: "Design High-Performing Architectures",
      shortName: "Performance",
      weight: 24,
      testSize: 16,
      strengthWindow: 47,
      color: "navy",
      tagline: "Storage, compute, data and network throughput."
    },
    {
      id: "cost",
      number: "04",
      name: "Design Cost-Optimized Architectures",
      shortName: "Cost",
      weight: 20,
      testSize: 13,
      strengthWindow: 39,
      color: "orange",
      tagline: "Purchasing, lifecycle, sizing and data transfer."
    }
  ],

  topics: [
    {
      id: "sec-iam",
      domain: "security",
      name: "IAM & federation",
      summary: "Users, roles, policies, MFA, STS, Identity Center and customer identity."
    },
    {
      id: "sec-governance",
      domain: "security",
      name: "Multi-account governance",
      summary: "Organizations, SCPs, Control Tower, Service Catalog and shared resources."
    },
    {
      id: "sec-vpc",
      domain: "security",
      name: "VPC & network security",
      summary: "Security groups, NACLs, NAT, endpoints, peering, Transit Gateway and PrivateLink."
    },
    {
      id: "sec-edge",
      domain: "security",
      name: "Edge & application protection",
      summary: "WAF, Shield, CloudFront origin access, secrets and network inspection."
    },
    {
      id: "sec-encryption",
      domain: "security",
      name: "Encryption & key management",
      summary: "KMS, CloudHSM, S3 encryption options and ACM certificate placement."
    },
    {
      id: "sec-detection",
      domain: "security",
      name: "Audit, detection & compliance",
      summary: "CloudTrail, GuardDuty, Inspector, Macie and AWS Config."
    },
    {
      id: "res-ha",
      domain: "resilience",
      name: "High availability & multi-AZ",
      summary: "Failure domains, load balancer health checks and stateless web tiers."
    },
    {
      id: "res-dr",
      domain: "resilience",
      name: "Disaster recovery & backups",
      summary: "RTO/RPO, backup and restore, pilot light, warm standby and active-active."
    },
    {
      id: "res-messaging",
      domain: "resilience",
      name: "Messaging & loose coupling",
      summary: "SQS, SNS, EventBridge, Step Functions and dead-letter queues."
    },
    {
      id: "res-caching",
      domain: "resilience",
      name: "Caching, state & proxies",
      summary: "ElastiCache, DAX, CloudFront and RDS Proxy."
    },
    {
      id: "res-compute",
      domain: "resilience",
      name: "Containers, serverless & automation",
      summary: "Fargate, EKS, Auto Scaling, CloudFormation and immutable infrastructure."
    },
    {
      id: "perf-storage",
      domain: "performance",
      name: "Storage performance",
      summary: "EFS, FSx, EBS volume types and S3 transfer performance."
    },
    {
      id: "perf-compute",
      domain: "performance",
      name: "Compute performance & elasticity",
      summary: "Placement groups, Lambda tuning, EMR, Batch and scaling signals."
    },
    {
      id: "perf-database",
      domain: "performance",
      name: "Database performance",
      summary: "Read replicas, Aurora, DynamoDB keys, DAX and Redshift."
    },
    {
      id: "perf-network",
      domain: "performance",
      name: "Network performance",
      summary: "ALB, NLB, CloudFront, Global Accelerator and edge routing."
    },
    {
      id: "perf-data",
      domain: "performance",
      name: "Data ingestion & analytics",
      summary: "Athena, Glue, Kinesis, streaming delivery and business intelligence."
    },
    {
      id: "cost-visibility",
      domain: "cost",
      name: "Cost visibility & governance",
      summary: "Cost Explorer, Budgets, CUR, tags and consolidated billing."
    },
    {
      id: "cost-compute",
      domain: "cost",
      name: "Compute cost optimization",
      summary: "Savings Plans, Spot, Reserved Instances, Dedicated Hosts and right-sizing."
    },
    {
      id: "cost-storage",
      domain: "cost",
      name: "Storage cost optimization",
      summary: "S3 storage classes, lifecycle, Requester Pays and EBS hygiene."
    },
    {
      id: "cost-database",
      domain: "cost",
      name: "Database cost optimization",
      summary: "DynamoDB capacity modes, RDS reservations, TTL and serverless warehouses."
    },
    {
      id: "cost-network",
      domain: "cost",
      name: "Network & transfer cost",
      summary: "NAT, endpoints, CloudFront, cross-AZ traffic, peering and dedicated links."
    }
  ],

  questions: []
};

(function pushSecurityAndResilience() {
  const q = window.SAA_DATA.questions;

  q.push(
    // ───────────────────────────── Security ─────────────────────────────
    {
      id: "sec-01",
      domain: "security",
      topic: "sec-iam",
      type: "single",
      stem: `A Lambda function must read items from a DynamoDB table. The security team does not want long-lived AWS credentials stored in the function's code or configuration. What should the function use?`,
      options: [
        `An IAM user access key stored in an encrypted environment variable`,
        `An IAM execution role attached to the function`,
        `A Cognito Identity Pool client secret embedded in the deployment package`,
        `The AWS account root access key`
      ],
      correct: [1],
      explanation: `Lambda assumes its execution role and receives temporary credentials from AWS STS, so no long-lived access key is stored in the application.`
    },
    {
      id: "sec-02",
      domain: "security",
      topic: "sec-iam",
      type: "single",
      stem: `Employees must sign in once through the company's existing identity provider and then access several AWS accounts with different permission sets. Which service should be used?`,
      options: [
        `IAM users duplicated in every account`,
        `Amazon Cognito User Pools`,
        `AWS IAM Identity Center`,
        `AWS CloudHSM`
      ],
      correct: [2],
      explanation: `IAM Identity Center provides workforce single sign-on, permission sets and central access across accounts. Cognito is for customer identities.`
    },
    {
      id: "sec-03",
      domain: "security",
      topic: "sec-iam",
      type: "single",
      stem: `A consumer mobile app needs customer sign-up and sign-in with social providers, followed by temporary, scoped AWS credentials so users can upload directly to S3. Which identity design fits?`,
      options: [
        `Cognito User Pools for authentication and Identity Pools to exchange the identity for temporary AWS credentials`,
        `IAM Identity Center for customer sign-in and an IAM role per app user`,
        `Cognito User Pools only; they issue AWS credentials directly to the app`,
        `S3 ACLs for each customer, with no identity service`
      ],
      correct: [0],
      explanation: `User Pools authenticate the customer; Identity Pools exchange that identity for an IAM role session with scoped AWS credentials.`
    },
    {
      id: "sec-04",
      domain: "security",
      topic: "sec-iam",
      type: "single",
      stem: `A third-party SaaS provider needs to assume an IAM role in your AWS account. Which control in the role's trust policy helps prevent the confused deputy problem?`,
      options: [
        `A permissions boundary on the role`,
        `An external ID condition that the provider must pass when assuming the role`,
        `A service control policy on the provider's account`,
        `An IAM user MFA condition on the role`
      ],
      correct: [1],
      explanation: `An ExternalId condition in the trust policy ensures the third party assumes the role only for the intended customer; IAM users in the provider's account are irrelevant.`
    },
    {
      id: "sec-05",
      domain: "security",
      topic: "sec-iam",
      type: "multi",
      stem: `Which two statements about IAM policy evaluation are correct?`,
      options: [
        `An explicit deny overrides any matching allow.`,
        `A permissions boundary can grant permissions even when no identity policy allows the action.`,
        `If no applicable allow exists, the request is denied.`,
        `Service control policies grant permissions to member accounts.`,
        `An identity-based allow always overrides an explicit deny in a resource-based policy.`
      ],
      correct: [0, 2],
      explanation: `Explicit deny wins. Boundaries and SCPs only cap permissions; they never grant. Without an applicable allow, access is denied by default.`
    },
    {
      id: "sec-06",
      domain: "security",
      topic: "sec-governance",
      type: "single",
      stem: `An organization has 40 member accounts. It must prevent every member account from creating resources in non-approved Regions, even when a broad IAM policy is attached. The control must not grant any permissions. What should be used?`,
      options: [
        `An IAM permissions boundary on every role`,
        `A service control policy attached to the root or an OU in AWS Organizations`,
        `An AWS WAF geo-match rule`,
        `An S3 bucket policy with an aws:RequestedRegion condition`
      ],
      correct: [1],
      explanation: `An SCP is a guardrail for member accounts and can deny actions in non-approved Regions. It does not grant permissions, and the management account is exempt.`
    },
    {
      id: "sec-07",
      domain: "security",
      topic: "sec-governance",
      type: "single",
      stem: `The company wants a governed multi-account landing zone with an account factory, baseline controls and a dashboard. Which service is designed for this?`,
      options: [
        `AWS Config alone`,
        `AWS Control Tower`,
        `AWS Service Catalog`,
        `AWS Resource Access Manager`
      ],
      correct: [1],
      explanation: `Control Tower builds a landing zone on Organizations with Account Factory, baseline guardrails and a dashboard.`
    },
    {
      id: "sec-08",
      domain: "security",
      topic: "sec-governance",
      type: "single",
      stem: `A platform team wants application teams to self-provision only approved, preconfigured products from a curated portfolio. Which service should be used?`,
      options: [
        `AWS Control Tower`,
        `AWS Service Catalog`,
        `AWS Organizations`,
        `AWS Config`
      ],
      correct: [1],
      explanation: `Service Catalog provides curated products and portfolios so teams can self-provision only approved resources.`
    },
    {
      id: "sec-09",
      domain: "security",
      topic: "sec-governance",
      type: "single",
      stem: `Several accounts must share the same VPC subnets and Transit Gateway instead of creating duplicate resources. Which service allows this?`,
      options: [
        `AWS Resource Access Manager`,
        `AWS Certificate Manager`,
        `AWS Systems Manager`,
        `Amazon Route 53`
      ],
      correct: [0],
      explanation: `AWS RAM shares supported resources, including VPC subnets and Transit Gateway attachments, across accounts or within an organization.`
    },
    {
      id: "sec-10",
      domain: "security",
      topic: "sec-vpc",
      type: "single",
      stem: `Which statement correctly compares security groups and network ACLs?`,
      options: [
        `Security groups are stateless and support allow and deny rules; network ACLs are stateful and allow only.`,
        `Security groups are stateful and allow only; network ACLs support allow and deny rules and are stateless.`,
        `Both are stateful and evaluate rules in numbered order.`,
        `Security groups apply at the subnet level; network ACLs apply to individual elastic network interfaces.`
      ],
      correct: [1],
      explanation: `Security groups are stateful and allow-only. Network ACLs are stateless and support ordered allow and deny rules at the subnet level.`
    },
    {
      id: "sec-11",
      domain: "security",
      topic: "sec-vpc",
      type: "single",
      stem: `EC2 instances in a private subnet must read S3 objects in the same Region without an internet path. The company wants the route-table-based option with no additional hourly endpoint charge. What should be added?`,
      options: [
        `An interface VPC endpoint for S3`,
        `A gateway VPC endpoint for S3`,
        `A NAT gateway in each Availability Zone`,
        `An internet gateway with a public route`
      ],
      correct: [1],
      explanation: `An S3 gateway endpoint is a route-table target with no additional hourly or data-processing charge. Interface endpoints are billed hourly and per gigabyte.`
    },
    {
      id: "sec-12",
      domain: "security",
      topic: "sec-vpc",
      type: "single",
      stem: `Production must avoid an Availability Zone failure taking out all private-subnet internet egress. NAT gateways are used. What should be done?`,
      options: [
        `Deploy one shared NAT gateway in one AZ to reduce cost.`,
        `Deploy a NAT gateway in a public subnet in each Availability Zone used by the workload.`,
        `Replace NAT gateways with egress-only internet gateways for IPv4.`,
        `Move all private subnets into one AZ.`
      ],
      correct: [1],
      explanation: `A NAT gateway is AZ-specific. Deploy one per AZ used by the workload so an AZ failure does not remove all egress. Egress-only internet gateways are for IPv6.`
    },
    {
      id: "sec-13",
      domain: "security",
      topic: "sec-vpc",
      type: "single",
      stem: `Many VPCs must route privately to one another and share a hub; a full mesh of peering connections is becoming unmanageable. Which service should be used?`,
      options: [
        `VPC peering`,
        `AWS Transit Gateway`,
        `AWS PrivateLink`,
        `AWS Direct Connect`
      ],
      correct: [1],
      explanation: `Transit Gateway is a regional hub with transitive routing, route tables and segmentation. VPC peering is one-to-one and not transitive.`
    },
    {
      id: "sec-14",
      domain: "security",
      topic: "sec-vpc",
      type: "single",
      stem: `A partner must consume an internal service over a private endpoint without exposing the service to the internet or routing between the two VPCs. Which service fits?`,
      options: [
        `VPC peering`,
        `AWS Site-to-Site VPN`,
        `AWS PrivateLink`,
        `Amazon CloudFront`
      ],
      correct: [2],
      explanation: `PrivateLink exposes a specific service through an interface endpoint without a public path or full VPC-to-VPC routing.`
    },
    {
      id: "sec-15",
      domain: "security",
      topic: "sec-edge",
      type: "multi",
      stem: `Which two controls help protect a public web application against HTTP-layer attacks and volumetric DDoS?`,
      options: [
        `AWS WAF attached to the Application Load Balancer`,
        `AWS Shield`,
        `Amazon GuardDuty`,
        `Amazon Inspector`,
        `Amazon Macie`
      ],
      correct: [0, 1],
      explanation: `WAF filters malicious HTTP requests, while Shield provides DDoS protection. GuardDuty detects threats, Inspector finds vulnerabilities and Macie discovers sensitive data.`
    },
    {
      id: "sec-16",
      domain: "security",
      topic: "sec-edge",
      type: "single",
      stem: `A company wants to serve private S3 content through CloudFront. The bucket must stay private, and the company prefers the current origin-access feature over legacy origin access identity. What should be configured?`,
      options: [
        `Make the bucket public but block only the object ACL`,
        `CloudFront Origin Access Control with a bucket policy that allows the distribution`,
        `A presigned URL for every viewer`,
        `S3 Transfer Acceleration on the bucket`
      ],
      correct: [1],
      explanation: `Origin Access Control signs CloudFront origin requests, and a bucket policy allows that distribution while Block Public Access keeps the bucket private.`
    },
    {
      id: "sec-17",
      domain: "security",
      topic: "sec-edge",
      type: "single",
      stem: `An EC2 application needs a database password that is encrypted, rotated automatically every 30 days, and never stored in code. Which service should manage the secret?`,
      options: [
        `Systems Manager Parameter Store SecureString`,
        `AWS Secrets Manager`,
        `AWS KMS`,
        `AWS Certificate Manager`
      ],
      correct: [1],
      explanation: `Secrets Manager stores the secret with KMS encryption and provides managed rotation for supported databases. Parameter Store stores encrypted values but does not provide the same native rotation workflow.`
    },
    {
      id: "sec-18",
      domain: "security",
      topic: "sec-edge",
      type: "single",
      stem: `Security requires stateful inspection and domain filtering of VPC traffic, with one central policy applied across accounts. Which combination fits?`,
      options: [
        `Security groups and network ACLs`,
        `AWS Network Firewall with AWS Firewall Manager`,
        `Amazon GuardDuty with Amazon Macie`,
        `AWS Shield Advanced with AWS WAF`
      ],
      correct: [1],
      explanation: `Network Firewall inspects VPC traffic with stateful and stateless rules; Firewall Manager applies central policies across accounts. WAF is for HTTP layers.`
    },
    {
      id: "sec-19",
      domain: "security",
      topic: "sec-encryption",
      type: "single",
      stem: `Which service provides dedicated single-tenant hardware security modules for a regulated workload that requires customer-managed keys and FIPS 140-2 Level 3 hardware?`,
      options: [
        `AWS KMS`,
        `AWS CloudHSM`,
        `AWS Certificate Manager`,
        `AWS Secrets Manager`
      ],
      correct: [1],
      explanation: `CloudHSM provides dedicated single-tenant HSMs in a customer-managed cluster. KMS is a multi-tenant managed service with integrated key control.`
    },
    {
      id: "sec-20",
      domain: "security",
      topic: "sec-encryption",
      type: "single",
      stem: `Objects in S3 must be encrypted with a customer-managed key, and the security team needs an audit trail of key use. Which option should be used?`,
      options: [
        `SSE-S3`,
        `SSE-KMS`,
        `SSE-C`,
        `Client-side encryption with a key embedded in the application`
      ],
      correct: [1],
      explanation: `SSE-KMS uses a KMS key with key policies and CloudTrail auditability. SSE-S3 uses AWS-managed keys; SSE-C uses a key supplied by the caller.`
    },
    {
      id: "sec-21",
      domain: "security",
      topic: "sec-encryption",
      type: "single",
      stem: `An ACM certificate will be attached to a CloudFront distribution. In which Region must the certificate be issued or imported?`,
      options: [
        `The Region of the S3 origin bucket`,
        `US East (N. Virginia), us-east-1`,
        `The Region where most users are located`,
        `Any Region; CloudFront replicates the certificate automatically`
      ],
      correct: [1],
      explanation: `Certificates used by CloudFront must be in us-east-1. This is a common Region-specific exception.`
    },
    {
      id: "sec-22",
      domain: "security",
      topic: "sec-detection",
      type: "single",
      stem: `An auditor needs a history of who deleted a security group and when. Which service should be used?`,
      options: [
        `Amazon CloudWatch`,
        `AWS CloudTrail`,
        `AWS Config`,
        `AWS X-Ray`
      ],
      correct: [1],
      explanation: `CloudTrail records AWS API activity, including the principal, time and request details for changes such as deleting a security group.`
    },
    {
      id: "sec-23",
      domain: "security",
      topic: "sec-detection",
      type: "single",
      stem: `The security team wants managed threat detection for unusual API activity and suspicious network behavior across accounts, without deploying agents. Which service should be used?`,
      options: [
        `Amazon GuardDuty`,
        `Amazon Inspector`,
        `Amazon Macie`,
        `AWS Config`
      ],
      correct: [0],
      explanation: `GuardDuty analyzes CloudTrail, VPC Flow Logs, DNS and other signals to produce threat findings. Inspector is for vulnerabilities, and Macie is for sensitive data in S3.`
    },
    {
      id: "sec-24",
      domain: "security",
      topic: "sec-detection",
      type: "single",
      stem: `Which service assesses EC2 instances, container images and Lambda functions for software vulnerabilities?`,
      options: [
        `Amazon Inspector`,
        `Amazon GuardDuty`,
        `Amazon Macie`,
        `AWS Security Hub`
      ],
      correct: [0],
      explanation: `Inspector performs vulnerability assessment and software inventory for compute resources. Security Hub aggregates findings from other services.`
    },
    {
      id: "sec-25",
      domain: "security",
      topic: "sec-detection",
      type: "single",
      stem: `Which service discovers and classifies sensitive data stored in S3?`,
      options: [
        `Amazon Macie`,
        `AWS CloudTrail`,
        `AWS WAF`,
        `Amazon Inspector`
      ],
      correct: [0],
      explanation: `Macie uses machine learning and pattern matching to discover and classify sensitive data in S3.`
    },
    {
      id: "sec-26",
      domain: "security",
      topic: "sec-detection",
      type: "single",
      stem: `The company must track resource configuration history and whether resources comply with rules over time. Which service should be used?`,
      options: [
        `AWS Config`,
        `Amazon CloudWatch`,
        `AWS CloudTrail`,
        `AWS X-Ray`
      ],
      correct: [0],
      explanation: `AWS Config records resource configuration history and evaluates rules. It is not the API audit log (CloudTrail) or the metrics/logging service (CloudWatch).`
    },

    // ──────────────────────────── Resilience ────────────────────────────
    {
      id: "res-01",
      domain: "resilience",
      topic: "res-ha",
      type: "single",
      stem: `A web application runs in one Availability Zone. Which change most directly makes the web tier survive an AZ failure?`,
      options: [
        `Increase the instance size`,
        `Deploy the Auto Scaling group across at least two Availability Zones behind a load balancer`,
        `Take more frequent EBS snapshots`,
        `Add a read replica in the same AZ`
      ],
      correct: [1],
      explanation: `Spreading the web tier across AZs behind an ELB removes the AZ-level single point of failure. Snapshots help recovery but do not keep the application available.`
    },
    {
      id: "res-02",
      domain: "resilience",
      topic: "res-ha",
      type: "single",
      stem: `Instances fail application-level health checks but remain reachable. Auto Scaling is configured with EC2 status checks. What change causes the load balancer to remove failing instances?`,
      options: [
        `Use an ELB health check for the Auto Scaling group.`,
        `Increase the health check interval on the EC2 status check.`,
        `Disable termination protection.`,
        `Use a spread placement group.`
      ],
      correct: [0],
      explanation: `EC2 status checks detect instance/host problems. ELB health checks use the application endpoint, so the load balancer and Auto Scaling group can replace instances that fail the application health check.`
    },
    {
      id: "res-03",
      domain: "resilience",
      topic: "res-ha",
      type: "single",
      stem: `A web tier stores sessions on each EC2 instance. Sticky sessions are preventing even load distribution and make failover unsafe. What is the best change?`,
      options: [
        `Use a larger instance type.`,
        `Store sessions in a shared ElastiCache or DynamoDB store and make the application stateless.`,
        `Disable the load balancer cross-zone setting.`,
        `Store sessions on instance store volumes.`
      ],
      correct: [1],
      explanation: `Externalising session state lets any instance serve any request, enabling even load distribution and safe instance replacement.`
    },
    {
      id: "res-04",
      domain: "resilience",
      topic: "res-ha",
      type: "single",
      stem: `Which RDS feature provides a synchronous standby in another Availability Zone and automatic failover if the primary fails?`,
      options: [
        `Read replicas`,
        `Multi-AZ deployment`,
        `A larger instance class`,
        `Automated snapshots`
      ],
      correct: [1],
      explanation: `RDS Multi-AZ maintains a synchronous standby and fails over automatically. Read replicas are asynchronous and primarily scale reads.`
    },
    {
      id: "res-05",
      domain: "resilience",
      topic: "res-ha",
      type: "multi",
      stem: `Which two changes improve the resilience of a two-tier web application in a single Region?`,
      options: [
        `Deploy the web tier across multiple Availability Zones behind an ALB and Auto Scaling group.`,
        `Enable RDS Multi-AZ.`,
        `Route all outbound traffic through one NAT gateway in one AZ.`,
        `Store sessions only in EC2 instance store.`,
        `Place the web and database tiers in a single AZ.`
      ],
      correct: [0, 1],
      explanation: `Multi-AZ web compute removes the instance/AZ single point of failure, and RDS Multi-AZ provides database failover. The other options increase or preserve single points of failure.`
    },
    {
      id: "res-06",
      domain: "resilience",
      topic: "res-dr",
      type: "single",
      stem: `A DR plan keeps a scaled-down but complete copy of the application and database running in a second Region. During failover the stack is scaled up and traffic is switched. Which strategy is this?`,
      options: [
        `Backup and restore`,
        `Pilot light`,
        `Warm standby`,
        `Active-active`
      ],
      correct: [2],
      explanation: `A scaled-down but fully functional stack already running is warm standby. Pilot light keeps only core services/data running; active-active serves traffic from both sites.`
    },
    {
      id: "res-07",
      domain: "resilience",
      topic: "res-dr",
      type: "single",
      stem: `In a DR plan, only core data services replicate to the recovery Region; application servers are launched on demand. Which strategy is this?`,
      options: [
        `Warm standby`,
        `Pilot light`,
        `Backup and restore`,
        `Active-active`
      ],
      correct: [1],
      explanation: `Pilot light keeps the core data and minimal services running while the application tier is launched when needed.`
    },
    {
      id: "res-08",
      domain: "resilience",
      topic: "res-dr",
      type: "single",
      stem: `The business says it can lose at most 15 minutes of data. Which metric is 15 minutes?`,
      options: [
        `RTO`,
        `RPO`,
        `Availability`,
        `Durability`
      ],
      correct: [1],
      explanation: `RPO is the maximum acceptable data loss. RTO is the maximum acceptable time to restore service.`
    },
    {
      id: "res-09",
      domain: "resilience",
      topic: "res-dr",
      type: "single",
      stem: `Which S3 feature must be enabled before Cross-Region Replication can be configured?`,
      options: [
        `S3 Transfer Acceleration`,
        `Versioning`,
        `Intelligent-Tiering`,
        `Static website hosting`
      ],
      correct: [1],
      explanation: `S3 Cross-Region Replication requires versioning on the source and destination buckets.`
    },
    {
      id: "res-10",
      domain: "resilience",
      topic: "res-dr",
      type: "multi",
      stem: `Which two controls help protect critical S3 data from accidental or malicious deletion?`,
      options: [
        `Versioning`,
        `S3 Object Lock`,
        `Cross-Region Replication alone`,
        `A lifecycle rule that expires objects after one day`,
        `S3 Transfer Acceleration`
      ],
      correct: [0, 1],
      explanation: `Versioning preserves previous object versions, and Object Lock enforces write-once retention. Replication alone copies deletions and does not protect history.`
    },
    {
      id: "res-11",
      domain: "resilience",
      topic: "res-messaging",
      type: "single",
      stem: `Order events must be processed in order per customer, duplicates must not be processed, and failed events must be retried before isolation. A seven-day backlog is possible. What should be used?`,
      options: [
        `SQS Standard queue with a DLQ`,
        `SQS FIFO queue with a DLQ`,
        `SNS topic with email subscriptions`,
        `Kinesis Data Firehose`
      ],
      correct: [1],
      explanation: `SQS FIFO provides ordering per message group and exactly-once processing, with a DLQ for repeated failures. Seven days is within the maximum retention.`
    },
    {
      id: "res-12",
      domain: "resilience",
      topic: "res-messaging",
      type: "single",
      stem: `One event must trigger an email to the customer, an SMS to on-call staff, and independent messages to three SQS queues. Which service should distribute it?`,
      options: [
        `SQS FIFO`,
        `SNS topic`,
        `AWS Step Functions`,
        `Amazon EventBridge bus only`
      ],
      correct: [1],
      explanation: `SNS publishes to multiple subscribers, including SQS queues, email and SMS. SQS is point-to-point; Step Functions orchestrates workflows.`
    },
    {
      id: "res-13",
      domain: "resilience",
      topic: "res-messaging",
      type: "single",
      stem: `The company must route SaaS and AWS events to different targets based on event content, with retries and replay. Which service fits?`,
      options: [
        `Amazon SQS`,
        `Amazon SNS`,
        `Amazon EventBridge`,
        `Amazon Kinesis Data Firehose`
      ],
      correct: [2],
      explanation: `EventBridge uses an event bus and rules to filter and route events from AWS and SaaS sources, with archive/replay and retry handling.`
    },
    {
      id: "res-14",
      domain: "resilience",
      topic: "res-messaging",
      type: "single",
      stem: `A multi-step claims process must wait days for human approval, retry transient failures, and keep workflow state. Which service fits?`,
      options: [
        `Amazon SQS`,
        `AWS Step Functions`,
        `Amazon Kinesis Data Streams`,
        `AWS Glue`
      ],
      correct: [1],
      explanation: `Step Functions maintains state across steps, handles retries and waits, and supports callback patterns for human approval.`
    },
    {
      id: "res-15",
      domain: "resilience",
      topic: "res-messaging",
      type: "multi",
      stem: `Which two statements about Amazon SQS are correct?`,
      options: [
        `A Standard queue provides at-least-once delivery.`,
        `A FIFO queue guarantees one global order across all message groups.`,
        `A FIFO queue orders messages within a message group.`,
        `SQS automatically deletes a message as soon as a consumer receives it.`,
        `SQS retains messages for replay after a consumer deletes them.`
      ],
      correct: [0, 2],
      explanation: `Standard queues are at-least-once. FIFO ordering applies per message group. Messages must be deleted by the consumer, and SQS is not a replayable stream.`
    },
    {
      id: "res-16",
      domain: "resilience",
      topic: "res-caching",
      type: "single",
      stem: `Users must be able to move between web instances without losing session state, and sessions must survive an instance failure with low latency. Which service is the best fit?`,
      options: [
        `ElastiCache for Redis`,
        `EBS volumes attached to each instance`,
        `Instance store on each web server`,
        `Local browser storage only`
      ],
      correct: [0],
      explanation: `ElastiCache for Redis provides a shared, low-latency session store with replication and Multi-AZ options. Instance-local storage is not shared or durable.`
    },
    {
      id: "res-17",
      domain: "resilience",
      topic: "res-caching",
      type: "single",
      stem: `A simple object cache needs horizontal scale and multithreaded performance, with no requirement for replication or persistence. Which cache should be used?`,
      options: [
        `ElastiCache for Memcached`,
        `ElastiCache for Redis with Multi-AZ`,
        `Amazon DynamoDB Accelerator (DAX)`,
        `Amazon RDS Proxy`
      ],
      correct: [0],
      explanation: `Memcached is a simple, multithreaded object cache. Redis adds data structures, replication, persistence and high availability features the scenario does not require.`
    },
    {
      id: "res-18",
      domain: "resilience",
      topic: "res-caching",
      type: "single",
      stem: `Many Lambda invocations open short-lived connections to RDS, exhausting the database connection limit. Which service should be placed in front of the database?`,
      options: [
        `Amazon RDS Proxy`,
        `Amazon CloudFront`,
        `Amazon ElastiCache`,
        `AWS Database Migration Service`
      ],
      correct: [0],
      explanation: `RDS Proxy pools and multiplexes connections and helps with failover. It is not a query cache or a database migration service.`
    },
    {
      id: "res-19",
      domain: "resilience",
      topic: "res-caching",
      type: "single",
      stem: `A global audience downloads the same static images and videos. The company wants to reduce latency and origin load. Which service should be used?`,
      options: [
        `Amazon CloudFront`,
        `AWS Global Accelerator`,
        `AWS Direct Connect`,
        `Amazon Route 53 with simple routing`
      ],
      correct: [0],
      explanation: `CloudFront caches HTTP/S content at edge locations, reducing latency and offloading the origin. Global Accelerator accelerates TCP/UDP traffic but does not cache content.`
    },
    {
      id: "res-20",
      domain: "resilience",
      topic: "res-compute",
      type: "single",
      stem: `A containerised web service must run continuously without managing EC2 hosts. The team wants serverless container hosting. Which compute service should be used?`,
      options: [
        `AWS Lambda`,
        `AWS Fargate`,
        `Amazon EMR`,
        `AWS Batch`
      ],
      correct: [1],
      explanation: `Fargate runs ECS or EKS containers without managing hosts. Lambda is for event-driven functions with a 15-minute limit; EMR and Batch are for data/batch workloads.`
    },
    {
      id: "res-21",
      domain: "resilience",
      topic: "res-compute",
      type: "single",
      stem: `The team needs a managed Kubernetes control plane and the Kubernetes API and ecosystem. Which service fits?`,
      options: [
        `Amazon ECS`,
        `Amazon EKS`,
        `AWS Elastic Beanstalk`,
        `AWS Fargate alone`
      ],
      correct: [1],
      explanation: `EKS is managed Kubernetes. ECS is AWS-native orchestration, and Fargate is a compute launch option for containers rather than a Kubernetes control plane.`
    },
    {
      id: "res-22",
      domain: "resilience",
      topic: "res-compute",
      type: "single",
      stem: `A batch job runs for 25 minutes. The team wants serverless container compute with no host management. Which option fits?`,
      options: [
        `AWS Lambda`,
        `AWS Fargate`,
        `Amazon SQS`,
        `AWS Step Functions`
      ],
      correct: [1],
      explanation: `Lambda has a 15-minute maximum, so a 25-minute job needs another compute service. Fargate runs container tasks without EC2 host management.`
    },
    {
      id: "res-23",
      domain: "resilience",
      topic: "res-compute",
      type: "single",
      stem: `An application must automatically replace unhealthy instances and add capacity as demand grows across two AZs. What should be used?`,
      options: [
        `An Auto Scaling group with an ELB health check and scaling policy`,
        `A single larger EC2 instance with a static Elastic IP`,
        `An RDS read replica`,
        `A Cron job that sends an email to an administrator`
      ],
      correct: [0],
      explanation: `Auto Scaling with an ELB health check replaces unhealthy targets, and a scaling policy adjusts capacity across AZs. A single instance or manual email is not self-healing.`
    },
    {
      id: "res-24",
      domain: "resilience",
      topic: "res-compute",
      type: "single",
      stem: `The infrastructure team wants repeatable environments and must replace instances rather than patching them in place. Which practice should be used?`,
      options: [
        `Define infrastructure with AWS CloudFormation and deploy new instances or AMIs through a repeatable process.`,
        `Log in to each production instance and apply manual changes.`,
        `Disable Auto Scaling to avoid unexpected replacements.`,
        `Store application configuration only on the root volume.`
      ],
      correct: [0],
      explanation: `Infrastructure as code plus immutable replacement makes environments repeatable and makes rollback a deployment rather than an in-place repair.`
    }
  );
})();

(function pushPerformanceAndCost() {
  const q = window.SAA_DATA.questions;

  q.push(
    // ─────────────────────────── Performance ────────────────────────────
    {
      id: "perf-01",
      domain: "performance",
      topic: "perf-storage",
      type: "single",
      stem: `Linux application servers across three Availability Zones need a shared file system using NFS. Which service should be used?`,
      options: [
        `Amazon EBS`,
        `Amazon EFS`,
        `Amazon S3`,
        `Amazon FSx for Windows File Server`
      ],
      correct: [1],
      explanation: `EFS is a shared NFS file system for Linux and is multi-AZ in its Standard storage class. EBS is block storage tied to one AZ; FSx for Windows is SMB.`
    },
    {
      id: "perf-02",
      domain: "performance",
      topic: "perf-storage",
      type: "single",
      stem: `A Windows workload needs an SMB file share integrated with Active Directory. Which service should be used?`,
      options: [
        `Amazon EFS`,
        `Amazon FSx for Windows File Server`,
        `Amazon S3`,
        `Instance store`
      ],
      correct: [1],
      explanation: `FSx for Windows File Server provides SMB shares, Windows ACLs and Active Directory integration. EFS is NFS/Linux.`
    },
    {
      id: "perf-03",
      domain: "performance",
      topic: "perf-storage",
      type: "single",
      stem: `An HPC workload needs a high-throughput parallel file system and the ability to use S3 as a data repository. Which service should be used?`,
      options: [
        `Amazon EFS`,
        `Amazon FSx for Lustre`,
        `Amazon EBS`,
        `AWS Storage Gateway — Tape`
      ],
      correct: [1],
      explanation: `FSx for Lustre is a high-performance parallel file system for HPC and ML, with S3 data-repository integration.`
    },
    {
      id: "perf-04",
      domain: "performance",
      topic: "perf-storage",
      type: "single",
      stem: `A general-purpose SSD volume needs a 3,000 IOPS baseline with independently provisioned throughput up to 1,000 MiB/s. Which EBS type should be used?`,
      options: [
        `gp2`,
        `gp3`,
        `st1`,
        `sc1`
      ],
      correct: [1],
      explanation: `gp3 starts with a 3,000 IOPS and 125 MiB/s baseline and lets you provision IOPS and throughput independently. gp2 couples IOPS to volume size.`
    },
    {
      id: "perf-05",
      domain: "performance",
      topic: "perf-storage",
      type: "single",
      stem: `A company must upload a 200 GB file to S3 from a distant office quickly. Which approach is best?`,
      options: [
        `Use S3 Transfer Acceleration with multipart upload.`,
        `Use a single PUT request from a NAT gateway.`,
        `Use an interface VPC endpoint and a single PUT request.`,
        `Disable versioning and use S3 Intelligent-Tiering.`
      ],
      correct: [0],
      explanation: `Transfer Acceleration uses edge locations to improve long-distance transfer, and multipart upload parallelises large objects.`
    },
    {
      id: "perf-06",
      domain: "performance",
      topic: "perf-compute",
      type: "single",
      stem: `A tightly coupled HPC workload needs the lowest possible network latency. The team accepts the risk of a single AZ. Which placement group should be used?`,
      options: [
        `Cluster`,
        `Spread`,
        `Partition`,
        `Multi-AZ`
      ],
      correct: [0],
      explanation: `A cluster placement group packs instances close together in one AZ for low latency and high throughput. It is not an HA design across AZs.`
    },
    {
      id: "perf-07",
      domain: "performance",
      topic: "perf-compute",
      type: "multi",
      stem: `Which two changes can improve the latency of a CPU-bound Lambda API?`,
      options: [
        `Increase the function's memory, which also increases CPU.`,
        `Use provisioned concurrency for the function.`,
        `Increase the function timeout.`,
        `Enable S3 Transfer Acceleration.`,
        `Move the function to an S3 bucket.`
      ],
      correct: [0, 1],
      explanation: `Lambda CPU scales with memory, so more memory can reduce runtime for CPU-bound work. Provisioned concurrency reduces cold-start latency.`
    },
    {
      id: "perf-08",
      domain: "performance",
      topic: "perf-compute",
      type: "single",
      stem: `A data team wants a managed Hadoop and Spark cluster with control over libraries and cluster tuning for petabyte-scale processing. Which service fits?`,
      options: [
        `Amazon Athena`,
        `AWS Glue`,
        `Amazon EMR`,
        `Amazon Redshift`
      ],
      correct: [2],
      explanation: `EMR is a managed Hadoop and Spark cluster where you can control frameworks and tuning. Glue is serverless ETL; Athena is query; Redshift is a warehouse.`
    },
    {
      id: "perf-09",
      domain: "performance",
      topic: "perf-compute",
      type: "single",
      stem: `A company wants a managed service for queueing batch jobs and provisioning Spot compute. Which service fits?`,
      options: [
        `AWS Batch`,
        `AWS Fargate`,
        `Amazon EKS`,
        `AWS Elastic Beanstalk`
      ],
      correct: [0],
      explanation: `AWS Batch manages job queues and compute environments and works well with Spot for interruption-tolerant batch work.`
    },
    {
      id: "perf-10",
      domain: "performance",
      topic: "perf-compute",
      type: "single",
      stem: `A web tier must scale based on queue depth rather than average CPU. What should be configured?`,
      options: [
        `An Auto Scaling group target-tracking policy based on a queue metric`,
        `A larger instance type`,
        `A Multi-AZ RDS deployment`,
        `A static Elastic IP address`
      ],
      correct: [0],
      explanation: `Target tracking can use a custom or queue metric, allowing capacity to follow backlog rather than CPU.`
    },
    {
      id: "perf-11",
      domain: "performance",
      topic: "perf-database",
      type: "single",
      stem: `An RDS for MySQL application is read-heavy, and reporting queries are slowing transactions. Reports can tolerate slight staleness. What should be added?`,
      options: [
        `A read replica`,
        `RDS Multi-AZ`,
        `A larger primary instance only`,
        `RDS automated backups`
      ],
      correct: [0],
      explanation: `A read replica offloads read traffic from the primary but is asynchronous, so reports may be slightly stale. Multi-AZ is for availability.`
    },
    {
      id: "perf-12",
      domain: "performance",
      topic: "perf-database",
      type: "single",
      stem: `How is Aurora storage replicated for durability?`,
      options: [
        `Three copies in one AZ`,
        `Six copies across three AZs`,
        `One copy in the primary AZ and one backup copy`,
        `Two copies in one Region and one in another Region`
      ],
      correct: [1],
      explanation: `Aurora maintains six copies of data across three AZs. Aurora Global Database adds cross-Region replication.`
    },
    {
      id: "perf-13",
      domain: "performance",
      topic: "perf-database",
      type: "single",
      stem: `A DynamoDB table is throttled because one partition key value is receiving most writes. What should be changed?`,
      options: [
        `Choose a partition key with higher cardinality to spread the load.`,
        `Increase the Lambda timeout.`,
        `Move the table to ElastiCache.`,
        `Use a strongly consistent read.`
      ],
      correct: [0],
      explanation: `A hot partition usually comes from a low-cardinality or skewed partition key. Redesign the key to distribute writes, or use a write-sharding pattern.`
    },
    {
      id: "perf-14",
      domain: "performance",
      topic: "perf-database",
      type: "single",
      stem: `An application repeatedly reads the same DynamoDB items and needs microsecond latency with minimal code changes. What should be added?`,
      options: [
        `DAX`,
        `Amazon CloudFront`,
        `Amazon EFS`,
        `AWS Glue`
      ],
      correct: [0],
      explanation: `DAX is an in-memory, write-through cache for DynamoDB and keeps the DynamoDB API while returning cached reads in microseconds.`
    },
    {
      id: "perf-15",
      domain: "performance",
      topic: "perf-database",
      type: "single",
      stem: `A team needs complex SQL analytics over a large structured dataset, with columnar storage and massively parallel processing. Which service fits?`,
      options: [
        `Amazon RDS`,
        `Amazon DynamoDB`,
        `Amazon Redshift`,
        `Amazon ElastiCache`
      ],
      correct: [2],
      explanation: `Redshift is a columnar, massively parallel data warehouse for analytics. It is not an OLTP database or a cache.`
    },
    {
      id: "perf-16",
      domain: "performance",
      topic: "perf-database",
      type: "single",
      stem: `A relational workload has variable, intermittent demand and requires MySQL compatibility with automatic capacity scaling. Which option is the best fit?`,
      options: [
        `RDS for MySQL with a fixed large instance`,
        `Aurora Serverless v2`,
        `DynamoDB on-demand`,
        `Redshift Serverless`
      ],
      correct: [1],
      explanation: `Aurora Serverless v2 scales compute capacity automatically for variable relational workloads and is MySQL/PostgreSQL compatible. DynamoDB is not relational; Redshift is a warehouse.`
    },
    {
      id: "perf-17",
      domain: "performance",
      topic: "perf-network",
      type: "single",
      stem: `The platform team needs host-based and path-based routing for HTTP APIs, TLS termination and WAF integration. Which load balancer fits?`,
      options: [
        `Application Load Balancer`,
        `Network Load Balancer`,
        `Gateway Load Balancer`,
        `AWS Global Accelerator`
      ],
      correct: [0],
      explanation: `ALB operates at Layer 7 and supports host/path/header routing, TLS termination and WAF integration. NLB is Layer 4.`
    },
    {
      id: "perf-18",
      domain: "performance",
      topic: "perf-network",
      type: "single",
      stem: `A trading application needs extreme TCP performance, static IP addresses and source-IP preservation. Which load balancer fits?`,
      options: [
        `Application Load Balancer`,
        `Network Load Balancer`,
        `Gateway Load Balancer`,
        `Amazon CloudFront`
      ],
      correct: [1],
      explanation: `NLB is Layer 4, supports TCP/UDP/TLS, provides static IPs and preserves source IP. ALB is for HTTP-layer routing.`
    },
    {
      id: "perf-19",
      domain: "performance",
      topic: "perf-network",
      type: "single",
      stem: `A global website serves cacheable static content and wants lower latency by caching at edge locations. Which service fits?`,
      options: [
        `Amazon CloudFront`,
        `AWS Global Accelerator`,
        `AWS Transit Gateway`,
        `Amazon Route 53`
      ],
      correct: [0],
      explanation: `CloudFront caches HTTP/S content at edge locations. Global Accelerator accelerates TCP/UDP but does not cache content.`
    },
    {
      id: "perf-20",
      domain: "performance",
      topic: "perf-network",
      type: "single",
      stem: `A non-HTTP application needs global TCP performance with static anycast IP addresses and health-checked failover. Which service fits?`,
      options: [
        `Amazon CloudFront`,
        `AWS Global Accelerator`,
        `Application Load Balancer`,
        `Amazon API Gateway`
      ],
      correct: [1],
      explanation: `Global Accelerator provides static anycast IPs and routes TCP/UDP traffic over the AWS global network with health checks. CloudFront is an HTTP CDN.`
    },
    {
      id: "perf-21",
      domain: "performance",
      topic: "perf-network",
      type: "multi",
      stem: `Which two services provide a global edge presence for content caching and TCP/UDP acceleration?`,
      options: [
        `Amazon CloudFront`,
        `AWS Global Accelerator`,
        `AWS Transit Gateway`,
        `Network Load Balancer`,
        `Amazon Route 53 Resolver`
      ],
      correct: [0, 1],
      explanation: `CloudFront caches content at edge locations, and Global Accelerator uses the AWS global network to accelerate TCP/UDP. Transit Gateway is regional; NLB is a Regional load balancer.`
    },
    {
      id: "perf-22",
      domain: "performance",
      topic: "perf-data",
      type: "single",
      stem: `Analysts need ad hoc SQL over millions of S3 objects without loading a warehouse or managing a cluster. Which service fits?`,
      options: [
        `Amazon Athena`,
        `Amazon Redshift`,
        `Amazon RDS`,
        `Amazon EMR`
      ],
      correct: [0],
      explanation: `Athena runs serverless SQL directly over S3 and uses the Glue Data Catalog for metadata.`
    },
    {
      id: "perf-23",
      domain: "performance",
      topic: "perf-data",
      type: "single",
      stem: `A team needs to convert CSV data to Parquet and build a queryable catalog with serverless ETL. Which service should be used?`,
      options: [
        `AWS Glue`,
        `Amazon Kinesis Data Firehose`,
        `Amazon ElastiCache`,
        `AWS Batch`
      ],
      correct: [0],
      explanation: `Glue provides serverless ETL and the Data Catalog, and can convert row formats such as CSV to columnar Parquet.`
    },
    {
      id: "perf-24",
      domain: "performance",
      topic: "perf-data",
      type: "single",
      stem: `An application produces real-time events. Several independent consumers need to process them and may need to replay records later. Which service fits?`,
      options: [
        `Amazon SQS Standard`,
        `Amazon Kinesis Data Streams`,
        `Amazon SNS`,
        `AWS Step Functions`
      ],
      correct: [1],
      explanation: `Kinesis Data Streams retains records for replay and supports multiple independent consumers. SQS deletes messages after processing.`
    },
    {
      id: "perf-25",
      domain: "performance",
      topic: "perf-data",
      type: "single",
      stem: `The team wants near-real-time delivery of streaming data to S3 and Redshift with minimal custom code. Which service fits?`,
      options: [
        `Kinesis Data Firehose`,
        `Kinesis Data Streams`,
        `Amazon MQ`,
        `AWS DataSync`
      ],
      correct: [0],
      explanation: `Kinesis Data Firehose is a managed delivery service that buffers and delivers streaming data to destinations such as S3 and Redshift.`
    },
    {
      id: "perf-26",
      domain: "performance",
      topic: "perf-data",
      type: "single",
      stem: `Business analysts need interactive dashboards over data queried from Athena and Redshift. Which service fits?`,
      options: [
        `Amazon Quick`,
        `Amazon Macie`,
        `AWS Glue Data Catalog`,
        `Amazon EMR`
      ],
      correct: [0],
      explanation: `Amazon Quick (formerly QuickSight) is the business-intelligence and dashboard layer.`
    },

    // ─────────────────────────────── Cost ───────────────────────────────
    {
      id: "cost-01",
      domain: "cost",
      topic: "cost-visibility",
      type: "single",
      stem: `The finance team needs to visualise historical cost trends, forecast future spend and filter by service and tag. Which service should be used?`,
      options: [
        `AWS Budgets`,
        `AWS Cost Explorer`,
        `AWS Cost and Usage Report`,
        `AWS Compute Optimizer`
      ],
      correct: [1],
      explanation: `Cost Explorer provides visual cost and usage trend analysis, forecasting and tag/service filters. Budgets is for alerting and control.`
    },
    {
      id: "cost-02",
      domain: "cost",
      topic: "cost-visibility",
      type: "single",
      stem: `The company wants to be alerted when monthly EC2 spend exceeds 80% of its planned amount. Which service should be used?`,
      options: [
        `AWS Budgets`,
        `AWS Cost Explorer`,
        `AWS Trusted Advisor`,
        `Amazon CloudWatch`
      ],
      correct: [0],
      explanation: `AWS Budgets can track cost, usage, Savings Plans and reservation utilisation and trigger alerts at thresholds.`
    },
    {
      id: "cost-03",
      domain: "cost",
      topic: "cost-visibility",
      type: "single",
      stem: `The finance team needs the most granular line-item billing data and wants to query it with Athena. Which service should be used?`,
      options: [
        `AWS Cost and Usage Report`,
        `AWS Budgets`,
        `AWS Cost Explorer`,
        `AWS Pricing Calculator`
      ],
      correct: [0],
      explanation: `The Cost and Usage Report delivers detailed billing data to S3, where it can be queried with Athena or Quick.`
    },
    {
      id: "cost-04",
      domain: "cost",
      topic: "cost-visibility",
      type: "single",
      stem: `The company wants to attribute costs to teams and projects in billing reports. What should be used?`,
      options: [
        `Cost allocation tags, activated for billing`,
        `Security groups named after teams`,
        `A single consolidated invoice`,
        `AWS Artifact`
      ],
      correct: [0],
      explanation: `Cost allocation tags must be activated before they appear as cost dimensions in billing reports and tools.`
    },
    {
      id: "cost-05",
      domain: "cost",
      topic: "cost-visibility",
      type: "single",
      stem: `What is a benefit of consolidated billing in AWS Organizations?`,
      options: [
        `It automatically gives all member accounts administrator access.`,
        `It combines member-account bills and can share eligible volume discounts.`,
        `It removes the need for IAM in member accounts.`,
        `It turns all On-Demand capacity into Reserved capacity.`
      ],
      correct: [1],
      explanation: `Consolidated billing gives one bill and shares eligible volume discounts across accounts. It does not change IAM permissions.`
    },
    {
      id: "cost-06",
      domain: "cost",
      topic: "cost-compute",
      type: "single",
      stem: `A company will run a predictable three-year workload across EC2, Fargate and Lambda and wants flexibility across instance families and Regions. Which purchasing option fits best?`,
      options: [
        `EC2 Instance Savings Plan`,
        `Compute Savings Plan`,
        `Spot Instances`,
        `Dedicated Hosts`
      ],
      correct: [1],
      explanation: `Compute Savings Plans apply across EC2, Fargate and Lambda with broad family and Region flexibility. EC2 Instance Savings Plans are narrower.`
    },
    {
      id: "cost-07",
      domain: "cost",
      topic: "cost-compute",
      type: "single",
      stem: `A nightly image-processing batch can restart from a checkpoint and has no strict completion deadline. Which purchasing option offers the lowest compute cost?`,
      options: [
        `On-Demand`,
        `Spot Instances`,
        `Reserved Instances`,
        `Dedicated Hosts`
      ],
      correct: [1],
      explanation: `Spot is well suited to interruption-tolerant batch work at a steep discount. The job can checkpoint and restart.`
    },
    {
      id: "cost-08",
      domain: "cost",
      topic: "cost-compute",
      type: "single",
      stem: `A regulated workload must run on a physical server dedicated to the company and requires host-level licensing control. Which option fits?`,
      options: [
        `Dedicated Hosts`,
        `Spot Instances`,
        `On-Demand Instances`,
        `Compute Savings Plans`
      ],
      correct: [0],
      explanation: `Dedicated Hosts provide a physical server for your use and can support licensing, compliance and host-level control. It is usually not the cheapest option.`
    },
    {
      id: "cost-09",
      domain: "cost",
      topic: "cost-compute",
      type: "single",
      stem: `A steady 24/7 EC2 fleet rarely changes instance family. The company wants a commitment discount and is willing to commit for three years. Which option may provide a larger discount than a Compute Savings Plan?`,
      options: [
        `EC2 Instance Savings Plan`,
        `Spot Instances`,
        `On-Demand Instances`,
        `Dedicated Instances`
      ],
      correct: [0],
      explanation: `EC2 Instance Savings Plans commit to a family in a Region and can offer a larger discount, at the cost of less flexibility than Compute Savings Plans.`
    },
    {
      id: "cost-10",
      domain: "cost",
      topic: "cost-compute",
      type: "multi",
      stem: `A company runs a stable EC2 fleet with average CPU utilisation of 15%. Which two actions are most likely to reduce compute cost?`,
      options: [
        `Purchase a Compute Savings Plan for the steady baseline.`,
        `Right-size instances using observed utilisation.`,
        `Enable detailed monitoring on every instance.`,
        `Spread instances across more Availability Zones.`,
        `Increase instance size to improve performance.`
      ],
      correct: [0, 1],
      explanation: `A commitment discount reduces the rate for the steady baseline, and right-sizing removes over-provisioning. Monitoring adds cost, and spreading across AZs is a resilience choice.`
    },
    {
      id: "cost-11",
      domain: "cost",
      topic: "cost-storage",
      type: "single",
      stem: `S3 access patterns are unknown and change frequently, and the company wants automatic cost tiering without retrieval fees. Which storage class should be used?`,
      options: [
        `S3 Standard`,
        `S3 Standard-IA`,
        `S3 Intelligent-Tiering`,
        `S3 Glacier Deep Archive`
      ],
      correct: [2],
      explanation: `S3 Intelligent-Tiering automatically moves objects between access tiers and has no retrieval fees, though there is a monitoring/automation charge.`
    },
    {
      id: "cost-12",
      domain: "cost",
      topic: "cost-storage",
      type: "single",
      stem: `Regulatory records must be retained in S3 for seven years, are rarely accessed, and can be retrieved within 12 hours. The lowest storage cost is required. Which class should be used?`,
      options: [
        `S3 Standard-IA`,
        `S3 One Zone-IA`,
        `S3 Glacier Flexible Retrieval`,
        `S3 Glacier Deep Archive`
      ],
      correct: [3],
      explanation: `Glacier Deep Archive has the lowest storage cost and supports 12-hour standard retrieval (bulk up to 48 hours), with a 180-day minimum storage duration.`
    },
    {
      id: "cost-13",
      domain: "cost",
      topic: "cost-storage",
      type: "single",
      stem: `The company wants to move old S3 objects to cheaper storage automatically after a period of time. What should be configured?`,
      options: [
        `S3 Lifecycle rules`,
        `S3 Transfer Acceleration`,
        `S3 Block Public Access`,
        `S3 static website hosting`
      ],
      correct: [0],
      explanation: `S3 Lifecycle rules transition objects between storage classes and can expire or clean up versions and incomplete multipart uploads.`
    },
    {
      id: "cost-14",
      domain: "cost",
      topic: "cost-storage",
      type: "single",
      stem: `Which option reduces S3 costs by shifting request and data-transfer charges for a shared dataset to the requester?`,
      options: [
        `S3 Requester Pays`,
        `S3 Cross-Region Replication`,
        `S3 versioning`,
        `S3 Object Lock`
      ],
      correct: [0],
      explanation: `Requester Pays makes the requester pay for requests and data transfer. The bucket owner still pays for storage.`
    },
    {
      id: "cost-15",
      domain: "cost",
      topic: "cost-storage",
      type: "multi",
      stem: `Which two actions reduce EBS storage costs?`,
      options: [
        `Convert gp2 volumes to gp3.`,
        `Delete unattached volumes.`,
        `Enable detailed monitoring on every instance.`,
        `Create a snapshot every hour.`,
        `Increase provisioned IOPS.`
      ],
      correct: [0, 1],
      explanation: `gp3 is generally more cost-effective than gp2 with independently provisioned performance, and unattached volumes still incur storage charges.`
    },
    {
      id: "cost-16",
      domain: "cost",
      topic: "cost-database",
      type: "single",
      stem: `A DynamoDB table has unpredictable peaks and long idle periods. The team wants to avoid capacity planning. Which capacity mode fits?`,
      options: [
        `Provisioned with Auto Scaling`,
        `On-demand`,
        `Reserved capacity`,
        `DAX with provisioned capacity`
      ],
      correct: [1],
      explanation: `DynamoDB on-demand scales with request traffic and requires no capacity provisioning, which suits unpredictable workloads.`
    },
    {
      id: "cost-17",
      domain: "cost",
      topic: "cost-database",
      type: "single",
      stem: `A production RDS instance runs continuously at a predictable level for three years. Which option is most likely to reduce the database bill?`,
      options: [
        `Reserved Instances`,
        `Spot Instances`,
        `On-Demand with a larger instance`,
        `Read replicas only`
      ],
      correct: [0],
      explanation: `Reserved DB Instances provide a discount for steady-state relational workloads. Spot is not available for RDS in the same way.`
    },
    {
      id: "cost-18",
      domain: "cost",
      topic: "cost-database",
      type: "single",
      stem: `Which DynamoDB feature automatically deletes expired items without requiring application cleanup?`,
      options: [
        `TTL`,
        `Global Tables`,
        `DAX`,
        `Point-in-time recovery`
      ],
      correct: [0],
      explanation: `Time to Live (TTL) expires items based on a timestamp attribute so the application does not need a cleanup job.`
    },
    {
      id: "cost-19",
      domain: "cost",
      topic: "cost-database",
      type: "single",
      stem: `A workload has variable, intermittent analytics demand and the team wants a serverless data warehouse. Which option fits?`,
      options: [
        `Redshift Serverless`,
        `RDS for MySQL`,
        `ElastiCache for Redis`,
        `DynamoDB on-demand`
      ],
      correct: [0],
      explanation: `Redshift Serverless provides a serverless data warehouse for variable analytics demand. RDS and DynamoDB are not warehouses; ElastiCache is a cache.`
    },
    {
      id: "cost-20",
      domain: "cost",
      topic: "cost-network",
      type: "single",
      stem: `Three VPCs need private connectivity and a simple mesh. The team wants to avoid a Transit Gateway attachment fee. Which option is likely to be most cost-effective?`,
      options: [
        `VPC peering`,
        `AWS Transit Gateway`,
        `AWS Direct Connect`,
        `AWS PrivateLink`
      ],
      correct: [0],
      explanation: `VPC peering is a good fit for a small number of networks and avoids Transit Gateway attachment charges, though it is not transitive.`
    },
    {
      id: "cost-21",
      domain: "cost",
      topic: "cost-network",
      type: "single",
      stem: `Which service is designed to reduce origin egress and improve cache-hit ratio for popular web content?`,
      options: [
        `Amazon CloudFront`,
        `AWS Direct Connect`,
        `AWS Global Accelerator`,
        `Amazon Route 53`
      ],
      correct: [0],
      explanation: `CloudFront caches content at edge locations, reducing origin load and egress. Direct Connect is a private link, and Route 53 is DNS.`
    },
    {
      id: "cost-22",
      domain: "cost",
      topic: "cost-network",
      type: "single",
      stem: `A non-production workload is chatty between two services and can tolerate single-AZ failure. Cross-AZ charges are high. What should the team consider?`,
      options: [
        `Place the services in the same AZ where availability requirements allow.`,
        `Send all traffic through a NAT gateway.`,
        `Enable Multi-AZ for the workload.`,
        `Add more load balancers.`
      ],
      correct: [0],
      explanation: `Keeping chatty components in one AZ avoids cross-AZ transfer, but only when the workload can accept AZ-level failure. Production HA requirements may override this saving.`
    },
    {
      id: "cost-23",
      domain: "cost",
      topic: "cost-network",
      type: "single",
      stem: `A company needs a predictable, high-bandwidth private connection between its data centre and AWS. Which option fits best?`,
      options: [
        `AWS Site-to-Site VPN over the internet`,
        `AWS Direct Connect`,
        `AWS Client VPN`,
        `Amazon CloudFront`
      ],
      correct: [1],
      explanation: `Direct Connect provides dedicated private connectivity with predictable bandwidth. Site-to-Site VPN runs over the internet and is better for smaller or transient needs.`
    },
    {
      id: "cost-24",
      domain: "cost",
      topic: "cost-network",
      type: "multi",
      stem: `A company wants to reduce network charges for private-subnet S3 access. Which two actions help?`,
      options: [
        `Add an S3 gateway VPC endpoint.`,
        `Keep the S3 bucket and EC2 fleet in the same Region.`,
        `Route S3 traffic through a NAT gateway.`,
        `Enable S3 Transfer Acceleration.`,
        `Enable VPC Flow Logs.`
      ],
      correct: [0, 1],
      explanation: `A gateway endpoint avoids NAT processing charges for S3, and keeping the bucket in the same Region avoids inter-Region transfer. NAT routing and Transfer Acceleration add cost.`
    }
  );
})();
