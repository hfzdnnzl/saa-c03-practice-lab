(function () {
  const why = (window.SAA_DATA.whyNot = window.SAA_DATA.whyNot || {});
  why[`sec-01`] = {
    0: `An IAM user access key is a long-lived credential, so storing it in an environment variable still violates the no-static-credentials requirement.`,
    2: `A Cognito Identity Pool client secret is intended for client applications and still needs embedded credentials; it does not grant Lambda temporary DynamoDB access.`,
    3: `The account root access key is the most privileged long-lived credential and using it from Lambda massively expands the blast radius of any compromise.`
  };
  why[`sec-02`] = {
    0: `Duplicating IAM users in every account creates separate credentials and no central single sign-on, which conflicts with the existing identity provider requirement.`,
    1: `Cognito User Pools manage customer application identities, not workforce sign-in through the company identity provider with cross-account permission sets.`,
    3: `AWS CloudHSM provides dedicated hardware security modules for cryptographic keys, not identity federation, single sign-on or account permission sets.`
  };
  why[`sec-03`] = {
    1: `IAM Identity Center is built for workforce users and does not support consumer social sign-up; one IAM role per app user also does not scale.`,
    2: `Cognito User Pools only authenticate customers and issue tokens; they do not directly issue scoped AWS credentials, which require an Identity Pool role exchange.`,
    3: `S3 ACLs provide object-level access but no authentication service, so customers could not sign in or obtain temporary scoped credentials for direct uploads.`
  };
  why[`sec-04`] = {
    0: `A permissions boundary limits the maximum permissions of the role but does not verify which customer is assuming it, so it cannot prevent the confused deputy.`,
    2: `A service control policy on the provider's account restricts that provider's own accounts; it does not validate the customer identity in your role's trust policy.`,
    3: `An MFA condition in the trust policy cannot be satisfied by the SaaS provider's service calls and does not identify the intended customer.`
  };
  why[`sec-05`] = {
    1: `A permissions boundary is an upper limit on what an identity policy already allows, so it cannot supply the missing allow by itself.`,
    3: `Service control policies filter what member accounts can do; they are not permission sources, so they cannot substitute for an identity or resource policy allow.`,
    4: `Even an identity-based allow loses to an explicit deny anywhere in the policy chain, including a deny in a resource-based policy.`
  };
  why[`sec-06`] = {
    0: `Permissions boundaries must be attached individually to IAM principals and cannot cover every principal in 40 accounts the way an organization SCP can.`,
    2: `AWS WAF geo-match rules inspect web requests at the edge and do not govern which Regions AWS API calls may create resources in.`,
    3: `An S3 bucket policy applies only to one bucket and does not prevent member accounts from creating resources in non-approved Regions elsewhere.`
  };
  why[`sec-07`] = {
    0: `AWS Config records resource configuration and evaluates rules, but it does not create a landing zone, account factory, baseline guardrails or governance dashboard.`,
    2: `AWS Service Catalog shares curated products with teams but does not provision a multi-account landing zone with baseline controls and an account factory.`,
    3: `AWS Resource Access Manager shares existing resources such as subnets and Transit Gateways across accounts; it does not build or govern a landing zone.`
  };
  why[`sec-08`] = {
    0: `AWS Control Tower sets up a governed landing zone and guardrails but is not the curated self-service catalog for approved, preconfigured application products.`,
    2: `AWS Organizations manages accounts, billing and policies; it does not present application teams with a curated portfolio of preconfigured, self-provisioned products.`,
    3: `AWS Config assesses resource compliance and configuration history; it does not let teams self-provision approved products from a curated portfolio.`
  };
  why[`sec-09`] = {
    1: `AWS Certificate Manager issues and manages TLS certificates; it does not share VPC subnets or Transit Gateway attachments between accounts.`,
    2: `AWS Systems Manager provides operational management of nodes and applications, not cross-account sharing of VPC subnets or Transit Gateway resources.`,
    3: `Amazon Route 53 is a DNS service and cannot share VPC subnets or Transit Gateway attachments with other accounts.`
  };
  why[`sec-10`] = {
    0: `This reverses both traits: security groups are the stateful allow-only filter, while network ACLs add stateless deny rules on subnets.`,
    2: `Only network ACLs use stateless numbered rules; security groups are stateful and evaluate all rules before deciding, so the combined claim is incorrect.`,
    3: `This swaps the layers: security groups apply to individual elastic network interfaces, while network ACLs apply at the subnet level.`
  };
  why[`sec-11`] = {
    0: `An interface endpoint would work technically, but its hourly and per-gigabyte charges conflict with the explicit requirement for the route-table-based, no-endpoint-charge option.`,
    2: `A NAT gateway provides internet egress from private subnets and incurs hourly and data-processing charges; it is not the free route-table endpoint for S3.`,
    3: `An internet gateway with a public route would expose the private subnet path to the internet and does not keep S3 traffic on a private AWS route.`
  };
  why[`sec-12`] = {
    0: `One shared NAT gateway in a single AZ is itself an Availability Zone single point of failure, removing all private-subnet egress if that zone fails.`,
    2: `Egress-only internet gateways provide outbound IPv6 connectivity only; they cannot replace NAT gateways for IPv4 internet egress from private subnets.`,
    3: `Consolidating all private subnets into one AZ concentrates the workload in a single failure domain and makes the egress outage worse, not better.`
  };
  why[`sec-13`] = {
    0: `VPC peering connections are one-to-one and non-transitive, so a growing mesh of peerings for many VPCs remains operationally complex.`,
    2: `AWS PrivateLink exposes a specific service through an interface endpoint; it is not a routing hub that connects many VPCs transitively.`,
    3: `AWS Direct Connect is a private connection from a data centre to AWS, not a hub that routes traffic among many VPCs.`
  };
  why[`sec-14`] = {
    0: `VPC peering would require routing between the two VPCs and exposes the whole network relationship; the partner needs only the one internal service.`,
    1: `A Site-to-Site VPN connects networks over the internet and would route between VPCs, which is broader than exposing one service privately.`,
    3: `Amazon CloudFront is a public content delivery network for HTTP and HTTPS; it does not give a partner a private endpoint to an internal service.`
  };
  why[`sec-15`] = {
    2: `Amazon GuardDuty detects threats from logs and network signals but does not filter or block malicious HTTP requests or absorb DDoS traffic.`,
    3: `Amazon Inspector scans compute workloads for software vulnerabilities; it does not block HTTP-layer attacks or mitigate volumetric DDoS at the edge.`,
    4: `Amazon Macie discovers and classifies sensitive data in S3; it provides neither request filtering for a public web app nor DDoS protection.`
  };
  why[`sec-16`] = {
    0: `Making the bucket public and merely blocking object ACLs still exposes objects, violating the requirement that the bucket remain private.`,
    2: `A presigned URL per viewer is a temporary workaround that does not implement the preferred CloudFront origin-access feature and does not scale well.`,
    3: `S3 Transfer Acceleration speeds uploads to the bucket but does nothing to authorize CloudFront to read a private bucket's content.`
  };
  why[`sec-17`] = {
    0: `SecureString encrypts parameters, yet it lacks the fully managed credential rotation schedule and RDS integration that this thirty-day requirement calls for.`,
    2: `AWS KMS manages encryption keys, not the database password itself, so it cannot store or rotate the credential across the required thirty-day schedule.`,
    3: `AWS Certificate Manager manages TLS certificates, not application database passwords, so it cannot encrypt, store and rotate this secret.`
  };
  why[`sec-18`] = {
    0: `Security groups and network ACLs filter by address and port but cannot perform stateful inspection or domain filtering under one central multi-account policy.`,
    2: `GuardDuty and Macie are detection services for threats and sensitive data; neither performs stateful packet inspection or enforces domain filtering across accounts.`,
    3: `Shield Advanced and AWS WAF protect public web applications and HTTP traffic; they do not inspect or filter general VPC traffic with a central domain policy.`
  };
  why[`sec-19`] = {
    0: `AWS KMS uses multi-tenant managed hardware and is not a dedicated single-tenant HSM cluster, failing the dedicated-hardware and FIPS Level 3 requirement.`,
    2: `AWS Certificate Manager issues and renews TLS certificates; it does not provide customer-managed HSMs or cryptographic key hardware for the workload.`,
    3: `AWS Secrets Manager stores and rotates secrets; it is not dedicated single-tenant HSM hardware for customer-managed encryption keys.`
  };
  why[`sec-20`] = {
    0: `SSE-S3 uses AWS-managed keys, so the customer cannot supply a customer-managed key or get key-level usage in CloudTrail.`,
    2: `SSE-C uses a key the caller supplies with each request; AWS does not manage that key or expose it in KMS, so there is no KMS key audit trail.`,
    3: `Client-side encryption with an embedded application key gives the application control but no customer-managed KMS key and no KMS CloudTrail audit trail.`
  };
  why[`sec-21`] = {
    0: `The S3 origin bucket's Region is irrelevant; CloudFront requires the attached ACM certificate in us-east-1, not wherever the bucket resides.`,
    2: `The Region where most users are located does not matter for CloudFront certificates; the certificate must still be issued or imported in us-east-1.`,
    3: `CloudFront does not replicate certificates from arbitrary Regions, so a certificate in any other Region cannot be attached to the distribution.`
  };
  why[`sec-22`] = {
    0: `Amazon CloudWatch stores metrics and logs but is not the record of AWS API activity that identifies who deleted the security group.`,
    2: `AWS Config records resource configuration history and compliance, but it does not capture the principal and API request details of who deleted the group.`,
    3: `AWS X-Ray traces requests through an application for latency analysis; it does not audit AWS API calls such as deleting a security group.`
  };
  why[`sec-23`] = {
    1: `Amazon Inspector assesses EC2 instances, container images and Lambda functions for vulnerabilities; it does not detect unusual API activity or suspicious network behavior.`,
    2: `Amazon Macie is focused on sensitive-data discovery in S3 buckets, so it cannot provide the managed threat detection across accounts described.`,
    3: `AWS Config evaluates resource compliance and configuration history; it does not analyze CloudTrail, flow logs and DNS for malicious activity.`
  };
  why[`sec-24`] = {
    1: `Amazon GuardDuty is a threat detection service; it does not inventory software or assess compute and container images for vulnerabilities.`,
    2: `Amazon Macie focuses on discovering sensitive data in S3, not scanning EC2, ECR images or Lambda code for software vulnerabilities.`,
    3: `AWS Security Hub aggregates and prioritizes findings from other services; it does not itself scan EC2, containers and Lambda for vulnerabilities.`
  };
  why[`sec-25`] = {
    1: `AWS CloudTrail records API activity; it does not discover, sample or classify sensitive data stored in S3 objects.`,
    2: `AWS WAF filters HTTP requests to web applications; it does not scan S3 objects to discover and classify sensitive data.`,
    3: `Amazon Inspector finds software vulnerabilities on compute resources; it does not identify or classify sensitive data held in S3.`
  };
  why[`sec-26`] = {
    1: `Amazon CloudWatch monitors metrics, logs and alarms; it does not maintain a resource configuration history or evaluate compliance rules.`,
    2: `AWS CloudTrail records who made API calls; it does not track resource configuration history or whether resources comply with rules over time.`,
    3: `AWS X-Ray traces distributed application requests; it does not record resource configuration history or evaluate compliance with AWS Config rules.`
  };
  why[`res-01`] = {
    0: `Increasing the instance size makes one larger instance inside the same single Availability Zone, so the web tier still fails if that zone fails.`,
    2: `More frequent EBS snapshots improve recovery point objectives but do not keep the application serving during an Availability Zone failure.`,
    3: `A read replica in the same Availability Zone adds read capacity but fails together with the primary when that Availability Zone is lost.`
  };
  why[`res-02`] = {
    1: `Extending the EC2 status check interval still watches host and instance health, not the application endpoint, so failing instances stay in service.`,
    2: `Termination protection only prevents accidental instance termination; it neither performs application health checks nor removes failing targets from the load balancer.`,
    3: `A spread placement group distributes instances across hardware, but it does not add application-level health checks or trigger target removal.`
  };
  why[`res-03`] = {
    0: `A larger instance type gives more resources per server, but sessions remain trapped on each instance and failover still loses them.`,
    2: `Disabling cross-zone load balancing keeps traffic within each zone and can worsen uneven distribution without making sessions available on other instances.`,
    3: `Instance store volumes are local to one EC2 instance and are lost on stop or replacement, so they cannot share sessions across the fleet.`
  };
  why[`res-04`] = {
    0: `A read replica copies data asynchronously for read scaling and promotion; it is not the synchronous standby that fails over automatically when the primary fails.`,
    2: `A larger instance class improves capacity on a single database instance but does not create a standby in another Availability Zone or automatic failover.`,
    3: `Automated snapshots support point-in-time recovery, but they do not maintain a live synchronous standby or fail over automatically.`
  };
  why[`res-05`] = {
    2: `Routing all outbound traffic through one NAT gateway in a single Availability Zone makes that gateway and zone a single point of failure.`,
    3: `Storing sessions only in EC2 instance store ties each user to one instance and loses session state when that instance fails.`,
    4: `Placing the web and database tiers in one Availability Zone leaves both tiers exposed to the same zone failure, preserving the single point of failure.`
  };
  why[`res-06`] = {
    0: `Backup and restore keeps only backups in the recovery Region and rebuilds infrastructure after a disaster; it does not keep a scaled-down running stack.`,
    1: `Pilot light keeps only core data services replicating and launches application servers on demand, whereas this scenario runs a complete scaled-down stack.`,
    3: `Active-active runs full production capacity in both Regions and serves traffic from both simultaneously, not a scaled-down copy awaiting failover.`
  };
  why[`res-07`] = {
    0: `Warm standby keeps a scaled-down but complete application stack running in the recovery Region, which is more than core data services alone.`,
    2: `Backup and restore would rely on backups and rebuild application servers too, without core data services already replicating in the recovery Region.`,
    3: `Active-active serves production traffic from both Regions with full capacity, not just core data services with application servers launched on demand.`
  };
  why[`res-08`] = {
    0: `RTO is the maximum acceptable time to restore service after disruption, not the acceptable amount of data loss measured in minutes.`,
    2: `Availability is the percentage of time a service is operational; it is not the maximum tolerable data loss expressed as fifteen minutes.`,
    3: `Durability describes the likelihood that stored data is not lost, not the acceptable window of data loss during a disaster.`
  };
  why[`res-09`] = {
    0: `S3 Transfer Acceleration speeds long-distance uploads and downloads; it is unrelated to the replication prerequisites between buckets.`,
    2: `S3 Intelligent-Tiering automatically moves objects between access tiers; it does not satisfy the versioning requirement for replication.`,
    3: `Static website hosting serves bucket content over HTTP; it has no role in enabling the versioning needed for Cross-Region Replication.`
  };
  why[`res-10`] = {
    2: `Cross-Region Replication alone copies current objects and deletion markers, so it can propagate deletions rather than protect historical versions.`,
    3: `A lifecycle rule that expires objects after one day deliberately deletes data quickly, which increases rather than reduces deletion risk.`,
    4: `S3 Transfer Acceleration only speeds up network transfers; it provides no version history or write-once retention against deletion.`
  };
  why[`res-11`] = {
    0: `An SQS Standard queue provides at-least-once delivery without ordering, so duplicates and out-of-order customer events could still occur despite the DLQ.`,
    2: `An SNS topic fans messages out to subscribers and cannot buffer a seven-day backlog or guarantee per-customer processing order and retry isolation.`,
    3: `Kinesis Data Firehose delivers streaming data to storage and analytics destinations; it does not provide per-customer ordered queue processing with retry isolation.`
  };
  why[`res-12`] = {
    0: `SQS FIFO is a point-to-point queue and delivers each message to one consumer, so it cannot simultaneously send email, SMS and three queue copies.`,
    2: `AWS Step Functions orchestrates multi-step workflows with state and retries; it is not the pub/sub fan-out service for email, SMS and multiple queues.`,
    3: `Amazon EventBridge is an event bus for rule-based routing, not the direct fan-out publishing that delivers one event to email and SMS subscribers.`
  };
  why[`res-13`] = {
    0: `Amazon SQS is a queue for point-to-point buffering and does not route SaaS or AWS events to different targets based on their content.`,
    1: `Amazon SNS fan-out does not provide the content-based routing, archive and replay capabilities expected for SaaS event integration.`,
    3: `Kinesis Data Firehose delivers streaming data to destinations such as S3; it does not ingest SaaS events and route them by content with replay.`
  };
  why[`res-14`] = {
    0: `Amazon SQS holds individual messages but does not maintain multi-step workflow state, wait days for approval or coordinate retries across steps.`,
    2: `Kinesis Data Streams ingests and replays streaming records; it is not a workflow engine that stores process state and pauses for human approval.`,
    3: `AWS Glue is a serverless ETL service for data preparation and cataloging; it does not orchestrate multi-day business workflows with approvals.`
  };
  why[`res-15`] = {
    1: `FIFO ordering is guaranteed only within each message group, not as one global order across all groups in the queue.`,
    3: `SQS requires the consumer to delete a message after processing; it remains visible again if not deleted before the visibility timeout expires.`,
    4: `SQS is a queue, not a replayable stream; once a consumer deletes a message it is gone and cannot be read again later.`
  };
  why[`res-16`] = {
    1: `EBS volumes attach to one instance in one Availability Zone, so they cannot be shared as a low-latency session store across multiple web servers.`,
    2: `Instance store is local and ephemeral; sessions stored there disappear if the instance is replaced and are not available to other instances.`,
    3: `Browser local storage keeps session data on each user's device, not in a shared server-side store, so it cannot survive server failure or support shared state.`
  };
  why[`res-17`] = {
    1: `Redis with Multi-AZ supplies replication, persistence and failover that this simple cache does not need, adding cost and complexity.`,
    2: `DAX is an in-memory write-through cache for DynamoDB, not a general-purpose Memcached-style object cache for arbitrary application data.`,
    3: `Amazon RDS Proxy pools and multiplexes database connections; it does not provide a horizontally scalable object cache.`
  };
  why[`res-18`] = {
    1: `Amazon CloudFront is a content delivery network that caches HTTP responses at the edge; it does not pool or multiplex database connections.`,
    2: `ElastiCache is an in-memory cache and does not manage or multiplex connection pools; it cannot sit transparently in front of RDS for connection handling.`,
    3: `AWS Database Migration Service migrates database schemas and data, but it does not pool or proxy connections for Lambda invocations.`
  };
  why[`res-19`] = {
    1: `AWS Global Accelerator accelerates TCP and UDP traffic over the AWS network but does not cache static images or videos like a CDN.`,
    2: `AWS Direct Connect provides a private dedicated network connection from a data centre; it does not cache content for a global audience.`,
    3: `Amazon Route 53 with simple routing only resolves DNS names to endpoints; it does not cache objects or reduce origin load.`
  };
  why[`res-20`] = {
    0: `AWS Lambda runs event-driven functions with a fifteen-minute execution limit and is not intended for a continuously running containerised web service.`,
    2: `Amazon EMR is a managed Hadoop and Spark cluster for data processing, not a serverless container runtime for a web service.`,
    3: `AWS Batch schedules batch computing jobs on managed compute environments; it is not designed to host a continuously running containerised web service.`
  };
  why[`res-21`] = {
    0: `Amazon ECS is AWS-native container orchestration, not a managed Kubernetes control plane or Kubernetes API ecosystem.`,
    2: `AWS Elastic Beanstalk deploys applications on managed platforms but does not provide a managed Kubernetes control plane or the Kubernetes API.`,
    3: `AWS Fargate is a serverless compute launch option for containers, not a Kubernetes control plane with the Kubernetes API and ecosystem.`
  };
  why[`res-22`] = {
    0: `AWS Lambda has a fifteen-minute maximum execution time, so it cannot run a twenty-five-minute batch job.`,
    2: `Amazon SQS is a message queue, not compute; it has no execution environment to run the twenty-five-minute batch job.`,
    3: `AWS Step Functions coordinates workflow steps but does not execute container code itself for a twenty-five-minute batch job.`
  };
  why[`res-23`] = {
    1: `A single larger EC2 instance with a static Elastic IP is still one failure domain and does not replace unhealthy instances or scale out across zones.`,
    2: `An RDS read replica provides read scaling for a database, not EC2 instance replacement or application capacity scaling across Availability Zones.`,
    3: `A cron job that emails an administrator is manual alerting, not automatic health replacement or capacity scaling for the web tier.`
  };
  why[`res-24`] = {
    1: `Logging in to each production instance for manual changes creates drift and prevents repeatable, immutable deployments.`,
    2: `Disabling Auto Scaling prevents automatic replacement of instances and works against the goal of replacing rather than patching instances.`,
    3: `Storing configuration only on the root volume ties settings to one instance and makes reproducible rebuilds and instance replacement difficult.`
  };
  why[`perf-01`] = {
    0: `Amazon EBS provides block storage attached to one instance in a single Availability Zone, not a shared NFS file system.`,
    2: `Amazon S3 is object storage accessed through APIs, not a POSIX-style NFS file system that application servers can mount.`,
    3: `FSx for Windows File Server provides SMB shares for Windows, not NFS for Linux application servers.`
  };
  why[`perf-02`] = {
    0: `Amazon EFS provides NFS for Linux workloads and does not support native SMB share access or Active Directory integration for Windows.`,
    2: `Amazon S3 is object storage accessed via APIs, not an SMB file share for Windows applications.`,
    3: `Instance store is local block storage for a single instance; it does not provide a shared SMB file system or Active Directory integration.`
  };
  why[`perf-03`] = {
    0: `Amazon EFS is a general-purpose NFS file system and is not designed for high-throughput parallel HPC or S3 data-repository integration.`,
    2: `Amazon EBS is block storage for EC2 instances and does not provide a shared parallel file system or native S3 data repository.`,
    3: `AWS Storage Gateway Tape provides virtual tape archival, not a high-performance parallel file system for HPC.`
  };
  why[`perf-04`] = {
    0: `gp2 ties its IOPS to volume size, does not allow independent throughput provisioning and does not match the gp3 baseline described.`,
    2: `st1 is a throughput-optimized HDD volume, not a general-purpose SSD with a 3,000 IOPS baseline and independently provisioned throughput.`,
    3: `sc1 is a cold HDD volume for infrequently accessed data; it cannot deliver the SSD performance or provisioned throughput described.`
  };
  why[`perf-05`] = {
    1: `A single PUT from a NAT gateway uses one stream over long-distance internet paths and does not parallelise or accelerate the 200 GB upload.`,
    2: `An interface VPC endpoint keeps traffic private within AWS but does not accelerate WAN transfer or improve multipart parallelism for the distant office.`,
    3: `Disabling versioning and using Intelligent-Tiering affects storage cost tiers; neither improves transfer speed for a 200 GB upload.`
  };
  why[`perf-06`] = {
    1: `A spread placement group distributes instances across distinct hardware to reduce correlated failure, which increases latency and cannot guarantee single-AZ locality.`,
    2: `A partition placement group isolates groups of instances on separate racks for large distributed systems; it does not provide the lowest network latency for tightly coupled HPC.`,
    3: `Multi-AZ is a resilience design that spreads instances across Availability Zones, increasing network latency rather than minimising it for tightly coupled HPC.`
  };
  why[`perf-07`] = {
    2: `Increasing the Lambda timeout lets a slow function run longer but does not make CPU-bound execution faster or reduce cold-start latency.`,
    3: `S3 Transfer Acceleration speeds data transfer into and out of S3 and has no effect on Lambda CPU performance or invocation latency.`,
    4: `Moving the function code to an S3 bucket changes where code is stored, not how much CPU it receives or whether cold starts are reduced.`
  };
  why[`perf-08`] = {
    0: `Amazon Athena is a serverless query service over S3; it does not provide managed Hadoop or Spark clusters with library and tuning control.`,
    1: `AWS Glue is a serverless ETL service and Data Catalog, not a managed Hadoop or Spark cluster where the team tunes libraries.`,
    3: `Amazon Redshift is a columnar data warehouse for SQL analytics, not a managed Hadoop or Spark cluster for petabyte-scale custom processing.`
  };
  why[`perf-09`] = {
    1: `AWS Fargate runs containers without managing hosts, but it does not provide managed job queues and Spot compute environments that schedule batch jobs.`,
    2: `Amazon EKS is a managed Kubernetes service, not a managed batch job queue with Spot compute environments for scheduling jobs.`,
    3: `AWS Elastic Beanstalk deploys and manages web applications, not a job queue service that provisions Spot compute for batch workloads.`
  };
  why[`perf-10`] = {
    1: `A larger instance type adds capacity to existing instances but does not make the group scale its instance count based on queue depth.`,
    2: `A Multi-AZ RDS deployment improves database availability and does not scale the web tier in response to queue depth.`,
    3: `A static Elastic IP address provides a stable public address; it has no role in scaling capacity from a queue metric.`
  };
  why[`perf-11`] = {
    1: `RDS Multi-AZ keeps a synchronous standby for availability and failover; it does not add read capacity or offload reporting queries.`,
    2: `A larger primary instance increases capacity on one instance but still serves all reporting and transactional traffic from that single primary.`,
    3: `RDS automated backups protect data for recovery but do not serve read traffic or reduce the load on the primary instance.`
  };
  why[`perf-12`] = {
    0: `Aurora does not replicate three copies within one Availability Zone; its durability design spreads six copies across three Availability Zones.`,
    2: `Aurora does not keep just one primary copy and one backup copy; it maintains six copies across three Availability Zones by default.`,
    3: `Six copies across three Availability Zones is the Aurora storage design, not two copies in one Region plus one in another Region.`
  };
  why[`perf-13`] = {
    1: `Increasing the Lambda timeout does not change how DynamoDB partitions data or relieve the hot partition receiving most writes.`,
    2: `Moving the table to ElastiCache would replace DynamoDB with a cache, not fix the skewed partition key causing the throttling.`,
    3: `Switching to strongly consistent reads changes consistency behavior, not the partition key distribution that is causing write throttling.`
  };
  why[`perf-14`] = {
    1: `Amazon CloudFront caches HTTP content at edge locations, not individual DynamoDB items at the microsecond latency DAX provides.`,
    2: `Amazon EFS is a shared NFS file system; it does not cache DynamoDB item reads or provide a DynamoDB-compatible API.`,
    3: `AWS Glue is an ETL and data catalog service; it does not provide an in-memory cache for repeated DynamoDB item reads.`
  };
  why[`perf-15`] = {
    0: `Amazon RDS is a relational transaction database, not a columnar, massively parallel analytics warehouse for complex SQL over large datasets.`,
    1: `Amazon DynamoDB is a key-value NoSQL database; it is not a columnar warehouse with massively parallel SQL analytics.`,
    3: `Amazon ElastiCache is an in-memory cache, not a columnar data warehouse with massively parallel processing for complex SQL analytics.`
  };
  why[`perf-16`] = {
    0: `A fixed large RDS for MySQL instance cannot scale capacity automatically for variable demand and may overpay during intermittent idle periods.`,
    2: `DynamoDB on-demand scales automatically but is a NoSQL key-value database, not MySQL-compatible relational.`,
    3: `Redshift Serverless is a serverless data warehouse for analytics, not a MySQL-compatible relational transactional database.`
  };
  why[`perf-17`] = {
    1: `Network Load Balancer operates at Layer 4 and does not support host-based and path-based HTTP routing or WAF integration.`,
    2: `Gateway Load Balancer distributes traffic to third-party security appliances; it does not terminate TLS or route HTTP requests by host and path.`,
    3: `AWS Global Accelerator improves global TCP and UDP performance but is not an HTTP load balancer with host and path routing or WAF integration.`
  };
  why[`perf-18`] = {
    0: `Application Load Balancer is a Layer 7 HTTP load balancer and does not provide the extreme TCP performance or static IPs for this trading application.`,
    2: `Gateway Load Balancer is for inserting third-party security appliances, not for delivering extreme TCP performance with static IPs to a trading application.`,
    3: `Amazon CloudFront is a content delivery network for HTTP and HTTPS caching, not a TCP load balancer with static IPs and source-IP preservation.`
  };
  why[`perf-19`] = {
    1: `AWS Global Accelerator accelerates TCP and UDP traffic over the AWS network but does not cache static website content at edge locations.`,
    2: `AWS Transit Gateway is a regional network routing hub for VPCs and does not cache content or reduce latency for global website visitors.`,
    3: `Amazon Route 53 is a DNS service and routes users to endpoints but does not cache static content at edge locations.`
  };
  why[`perf-20`] = {
    0: `Amazon CloudFront is an HTTP and HTTPS content delivery network, not a TCP/UDP accelerator with static anycast IP addresses for non-HTTP applications.`,
    2: `Application Load Balancer is a regional Layer 7 HTTP load balancer, not a global TCP accelerator with static anycast IPs and health-checked failover.`,
    3: `Amazon API Gateway publishes and manages HTTP and REST APIs; it does not accelerate non-HTTP TCP traffic with static anycast IP addresses.`
  };
  why[`perf-21`] = {
    2: `AWS Transit Gateway is a regional hub for connecting VPCs and networks; it does not provide a global edge presence for content caching or acceleration.`,
    3: `Network Load Balancer is a regional Layer 4 load balancer, not a global edge service that caches content or accelerates TCP/UDP worldwide.`,
    4: `Amazon Route 53 Resolver provides DNS resolution for hybrid networks; it does not cache content or accelerate TCP/UDP traffic at the edge.`
  };
  why[`perf-22`] = {
    1: `Amazon Redshift is a data warehouse that needs capacity and data loading, which conflicts with the requirement for ad hoc SQL over S3 without warehouse setup.`,
    2: `Amazon RDS is a relational transactional database and does not query millions of S3 objects ad hoc without loading data first.`,
    3: `Amazon EMR requires managing or provisioning clusters for big data frameworks, contrary to the no-cluster-management, serverless requirement.`
  };
  why[`perf-23`] = {
    1: `Kinesis Data Firehose streams data to destinations and can convert formats, but it does not build the queryable Data Catalog or serverless ETL job management required.`,
    2: `Amazon ElastiCache is an in-memory cache and does not perform ETL, convert CSV to Parquet or build a queryable catalog.`,
    3: `AWS Batch schedules compute jobs; it does not provide serverless ETL transformations or a queryable Data Catalog for the converted data.`
  };
  why[`perf-24`] = {
    0: `Amazon SQS Standard delivers a message to one consumer and deletes it after processing, so it does not support multiple independent consumers or replay.`,
    2: `Amazon SNS publishes a message to subscribers but does not retain a replayable record stream for several independent consumers.`,
    3: `AWS Step Functions orchestrates workflows; it does not ingest and retain a real-time event stream for multiple consumers and later replay.`
  };
  why[`perf-25`] = {
    1: `Kinesis Data Streams provides the durable replayable stream, but the team would need custom consumers to deliver data into S3 and Redshift.`,
    2: `Amazon MQ is a managed message broker for traditional messaging protocols, not a managed streaming delivery service to S3 and Redshift.`,
    3: `AWS DataSync moves data between on-premises storage and AWS services; it is not a near-real-time streaming delivery service for S3 and Redshift.`
  };
  why[`perf-26`] = {
    1: `Amazon Macie discovers and classifies sensitive data in S3; it does not provide interactive business dashboards over Athena and Redshift.`,
    2: `AWS Glue Data Catalog stores table metadata for query engines but is not the business intelligence layer that builds interactive dashboards.`,
    3: `Amazon EMR processes big data with Hadoop and Spark clusters; it does not provide interactive business dashboards over Athena and Redshift data.`
  };
  why[`cost-01`] = {
    0: `AWS Budgets tracks cost and usage against thresholds and sends alerts; it does not provide historical trend visualization or future spend forecasting.`,
    2: `The AWS Cost and Usage Report delivers detailed line-item billing data to S3; it is not the interactive visual tool for trends and forecasts.`,
    3: `AWS Compute Optimizer recommends right-sizing for compute resources; it does not visualize historical cost trends or forecast total spend by tag.`
  };
  why[`cost-02`] = {
    1: `AWS Cost Explorer visualizes and forecasts spend but does not send threshold alerts when monthly EC2 spend exceeds eighty percent of plan.`,
    2: `AWS Trusted Advisor checks best-practice recommendations and cost opportunities, not budget threshold alerts for planned monthly EC2 spend.`,
    3: `Amazon CloudWatch monitors metrics and logs, but it does not natively track cost budgets and alert on a percentage of planned monthly EC2 spend.`
  };
  why[`cost-03`] = {
    1: `AWS Budgets sets cost and usage thresholds and alerts; it does not provide granular line-item billing data or queryable datasets for Athena.`,
    2: `AWS Cost Explorer is an interactive cost analysis tool, not the most granular line-item billing dataset designed for Athena queries.`,
    3: `AWS Pricing Calculator estimates costs for planned architectures; it does not deliver historical billing line items that can be queried with Athena.`
  };
  why[`cost-04`] = {
    1: `Security groups named after teams are not billing dimensions and do not make costs visible by team or project in reports.`,
    2: `A single consolidated invoice combines accounts but does not attribute costs to teams and projects using tag-based dimensions.`,
    3: `AWS Artifact provides compliance reports and agreements; it does not tag resources or attribute costs to teams in billing reports.`
  };
  why[`cost-05`] = {
    0: `Consolidated billing only combines invoices and shares discounts; it does not grant administrator access to member accounts.`,
    2: `Consolidated billing does not remove the need for IAM; member accounts still require their own users, roles and policies.`,
    3: `Consolidated billing shares eligible volume discounts but does not convert On-Demand capacity into Reserved Instances or Savings Plans.`
  };
  why[`cost-06`] = {
    0: `EC2 Instance Savings Plans commit to a specific instance family and Region, offering less flexibility across EC2, Fargate and Lambda than the scenario needs.`,
    2: `Spot Instances can be interrupted and suit flexible batch work, but they do not provide the predictable three-year commitment discount for steady workloads.`,
    3: `Dedicated Hosts provide physical servers for licensing and compliance needs; they are not a flexible commitment discount across EC2, Fargate and Lambda.`
  };
  why[`cost-07`] = {
    0: `On-Demand is the most expensive for this flexible, interruption-tolerant batch work and offers no commitment discount.`,
    2: `Reserved Instances require a commitment and tie savings to steady usage, which is unnecessary for a flexible nightly batch with no deadline.`,
    3: `Dedicated Hosts are the most expensive option, intended for licensing and physical-server requirements, not cost-optimised interruptible batch processing.`
  };
  why[`cost-08`] = {
    1: `Spot Instances run on shared capacity and can be reclaimed, so they cannot guarantee a physical server dedicated to the company for licensing control.`,
    2: `On-Demand Instances share the underlying hardware and do not provide a dedicated physical server or host-level licensing control.`,
    3: `Compute Savings Plans are a pricing discount across instance usage, not a dedicated physical host with licensing control.`
  };
  why[`cost-09`] = {
    1: `Spot Instances do not offer a three-year commitment discount for a steady fleet and can be interrupted, which conflicts with the requirement.`,
    2: `On-Demand Instances provide no commitment discount and are generally more expensive than any Savings Plan for a steady three-year workload.`,
    3: `Dedicated Instances provide physical server isolation for compliance and licensing, not the deepest commitment discount for the steady fleet.`
  };
  why[`cost-10`] = {
    2: `Enabling detailed monitoring on every instance adds CloudWatch charges and does not reduce compute spend or address the low utilization.`,
    3: `Spreading instances across more Availability Zones improves resilience, not compute cost, and may add cross-AZ data transfer charges.`,
    4: `Increasing instance size raises compute cost and worsens the over-provisioning shown by the fifteen percent average CPU utilization.`
  };
  why[`cost-11`] = {
    0: `S3 Standard has no automatic tiering and keeps paying standard rates for infrequently accessed data with unknown access patterns.`,
    1: `S3 Standard-IA requires knowing the data is infrequently accessed and charges retrieval fees, so it does not handle unknown changing patterns.`,
    3: `S3 Glacier Deep Archive is for long-term archived data with slow retrieval and minimum storage duration, not frequently changing access patterns.`
  };
  why[`cost-12`] = {
    0: `S3 Standard-IA costs more to store than Glacier Deep Archive; the lowest storage cost requirement points to the deepest archive class.`,
    1: `S3 One Zone-IA stores data in one Availability Zone and is not designed for seven-year regulatory retention at the lowest cost.`,
    2: `S3 Glacier Flexible Retrieval costs more than Deep Archive; with twelve-hour retrieval acceptable and seven-year retention, Deep Archive is cheaper.`
  };
  why[`cost-13`] = {
    1: `S3 Transfer Acceleration speeds transfers and does not transition old objects to cheaper storage automatically.`,
    2: `S3 Block Public Access prevents public access to buckets and objects; it does not move old objects to lower-cost storage classes.`,
    3: `S3 static website hosting serves bucket content as a website and does not manage storage-class transitions over time.`
  };
  why[`cost-14`] = {
    1: `S3 Cross-Region Replication copies objects to another Region for durability and latency, not to shift request and transfer charges to the requester.`,
    2: `S3 versioning preserves multiple versions of objects for recovery and does not change who pays request or data-transfer charges.`,
    3: `S3 Object Lock enforces write-once retention for compliance and does not shift request and data-transfer charges to the requester.`
  };
  why[`cost-15`] = {
    2: `Enabling detailed monitoring on every instance adds CloudWatch charges and does not reduce EBS storage costs.`,
    3: `Creating a snapshot every hour adds snapshot storage charges and does not lower the cost of the source EBS volumes.`,
    4: `Increasing provisioned IOPS raises the cost of the volume and does not reduce the storage cost of the EBS fleet.`
  };
  why[`cost-16`] = {
    0: `Provisioned mode with Auto Scaling still requires choosing capacity settings and reacting to unpredictable peaks, which the team wants to avoid.`,
    2: `Reserved capacity is a billing discount for committed provisioned throughput; it does not remove capacity planning for unpredictable traffic.`,
    3: `DAX with provisioned capacity caches reads and still requires capacity planning; it does not make DynamoDB writes or reads scale on demand.`
  };
  why[`cost-17`] = {
    1: `Spot Instances are not a supported purchasing option for RDS and cannot provide the steady three-year discount this database requires.`,
    2: `On-Demand with a larger instance increases cost; it offers no commitment discount for a predictable three-year database workload.`,
    3: `Read replicas add instances and cost for read scaling, not a discount on the continuously running primary RDS instance.`
  };
  why[`cost-18`] = {
    1: `DynamoDB Global Tables replicate data across Regions for multi-region access and do not automatically delete expired items.`,
    2: `DAX is an in-memory read cache for DynamoDB and does not expire or delete items from the table.`,
    3: `Point-in-time recovery restores data to a prior time and does not automatically delete items based on a timestamp.`
  };
  why[`cost-19`] = {
    1: `RDS for MySQL is a relational transaction database, not a serverless data warehouse for variable analytics demand.`,
    2: `ElastiCache for Redis is an in-memory cache, not a serverless data warehouse for analytics queries.`,
    3: `DynamoDB on-demand is a NoSQL key-value database, not a serverless data warehouse for analytical SQL over large datasets.`
  };
  why[`cost-20`] = {
    1: `AWS Transit Gateway adds per-attachment fees that the team wants to avoid for only three VPCs; peering is cheaper for that small mesh.`,
    2: `AWS Direct Connect is a dedicated private connection from a data centre to AWS, not a cost-effective option for connecting three VPCs in a mesh.`,
    3: `AWS PrivateLink exposes specific services to consumers through interface endpoints; it does not provide simple VPC-to-VPC mesh connectivity among three VPCs.`
  };
  why[`cost-21`] = {
    1: `AWS Direct Connect is a private network connection from a data centre to AWS and does not cache popular web content or reduce origin egress.`,
    2: `AWS Global Accelerator speeds TCP and UDP traffic over the AWS network but does not cache content at edge locations or improve cache-hit ratio.`,
    3: `Amazon Route 53 is a DNS service that directs users to endpoints, not a content cache that reduces origin egress.`
  };
  why[`cost-22`] = {
    1: `Sending all traffic through a NAT gateway adds per-gigabyte processing charges and does not remove cross-AZ traffic between the chatty services.`,
    2: `Enabling Multi-AZ for the workload increases resilience and cross-AZ traffic, which works against the goal of reducing cross-AZ charges.`,
    3: `Adding more load balancers does not reduce cross-AZ transfer charges and may add cost; the services still communicate across Availability Zones.`
  };
  why[`cost-23`] = {
    0: `AWS Site-to-Site VPN runs over the public internet and offers variable bandwidth, not the predictable high-bandwidth private connection required.`,
    2: `AWS Client VPN connects individual remote users to AWS; it is not a dedicated high-bandwidth data centre connection.`,
    3: `Amazon CloudFront is a content delivery network for web content and does not provide a private dedicated connection from the data centre.`
  };
  why[`cost-24`] = {
    2: `Routing S3 traffic through a NAT gateway adds NAT hourly and data-processing charges instead of avoiding them with a gateway endpoint.`,
    3: `Enabling S3 Transfer Acceleration adds transfer charges and is unnecessary for private-subnet access to a bucket in the same Region.`,
    4: `Enabling VPC Flow Logs captures network traffic metadata and adds logging costs without reducing S3 access charges.`
  };
})();
