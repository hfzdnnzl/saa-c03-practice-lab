/*
 * SAA-C03 Practice Lab — why-not notes for the resilience expansion.
 * Explanations for incorrect options, used by the answer review screen.
 */
(function () {
  const why = (window.SAA_DATA.whyNot = window.SAA_DATA.whyNot || {});

  why[`res-25`] = {
    0: `A NAT instance in AZ-A is still confined to the failing zone and remains a single point of failure, so AZ-B loses internet access.`,
    1: `Cross-zone load balancing is an ELB feature and does not apply to NAT gateways or make a gateway in AZ-A reachable after AZ-A fails.`,
    3: `An internet gateway only connects a VPC to the internet; private subnets still need a NAT device and public IPs to send outbound traffic.`
  };

  why[`res-26`] = {
    0: `A single Aurora instance with backups can restore after failure but does not provide an automatic writer failover or a standby in another Availability Zone.`,
    1: `A single-AZ RDS instance with a cross-Region replica lacks an in-Region standby, so an AZ failure interrupts writes and requires manual promotion.`,
    2: `An EC2 MySQL server with snapshots copied to another AZ is self-managed and does not fail over automatically when the instance or zone fails.`
  };

  why[`res-27`] = {
    1: `Replacing the NAT gateway with a NAT instance in AZ-A still concentrates outbound access in one Availability Zone, so AZ-B remains dependent on AZ-A.`,
    2: `Increasing desired capacity in AZ-A adds more instances to the same zone, preserving the single AZ dependency rather than removing it.`,
    3: `Disabling the endpoint and routing through the internet removes private connectivity and preserves the single NAT gateway as a shared failure point.`
  };

  why[`res-28`] = {
    0: `Instance scale-in protection blocks Auto Scaling from terminating the instance but does not run cleanup code or copy output before termination.`,
    1: `A spread placement group only distributes instances across hardware and does not pause termination or execute custom cleanup logic.`,
    3: `Cross-zone load balancing affects how traffic is distributed across Availability Zones and plays no role in instance termination cleanup.`
  };

  why[`res-29`] = {
    0: `Application Load Balancer supports only HTTP and HTTPS, cannot handle UDP sessions, and lacks the static IP addresses the gaming clients require.`,
    2: `Gateway Load Balancer is for inline third-party appliances using GENEVE and does not serve UDP sessions directly to application targets with fixed public IPs.`,
    3: `Classic Load Balancer supports HTTP listeners but not UDP, and it is intended for legacy workloads rather than millions of persistent sessions.`
  };

  why[`res-30`] = {
    1: `Connection draining only manages existing connections during target deregistration; it does not redistribute new connections across both Availability Zones.`,
    2: `Proxy Protocol v2 passes client connection information to targets but does not change how the load balancer distributes new connections.`,
    3: `Route 53 failover routing switches DNS between endpoints and does not control how an NLB distributes connections across healthy targets in two zones.`
  };

  why[`res-31`] = {
    0: `Shortening the health check interval only detects unhealthy targets sooner; it does not let in-flight requests finish before instances are removed.`,
    1: `Disabling cross-zone load balancing changes traffic distribution between Availability Zones and can worsen replacement impact rather than draining requests.`,
    2: `Changing the termination policy only selects which instances Auto Scaling removes; it does not extend the draining period for active requests.`
  };

  why[`res-32`] = {
    0: `Lifecycle hooks pause instance launch or termination transitions but do not keep a pool of pre-initialized instances ready for rapid scale-out.`,
    1: `Scheduled scaling only adjusts capacity at predefined times and does not pre-bootstrap instances, so the eight-minute startup delay remains.`,
    3: `Predictive scaling forecasts future demand and adjusts capacity proactively but does not keep pre-warmed instances available to add within minutes.`
  };

  why[`res-33`] = {
    1: `A warm pool keeps pre-initialized instances for faster scale-out but does not react to Spot rebalance recommendations or replace Spot instances proactively.`,
    2: `Instance scale-in protection prevents Auto Scaling from terminating an instance during scale-in and has no role in responding to Spot interruption signals.`,
    3: `A spread placement group separates instances onto distinct hardware for failure isolation and does not replace Spot instances before they are interrupted.`
  };

  why[`res-34`] = {
    0: `Increasing the desired count to eight adds more tasks to the same single host, so failure of that container instance or zone still stops all tasks.`,
    2: `AWS Batch is a batch compute service for jobs and does not provide ECS service placement, rolling replacement, or multi-AZ task spreading.`,
    3: `ECS Exec only provides interactive shell access into running tasks; restarting tasks on the same host does not remove the single-AZ dependency.`
  };

  why[`res-35`] = {
    0: `The load balancer idle timeout controls how long idle client connections remain open and does not delay unhealthy instance termination during startup.`,
    1: `The target group deregistration delay controls connection draining when targets are removed, not how long Auto Scaling waits before marking new instances unhealthy.`,
    3: `Instance scale-in protection prevents instances from being selected for scale-in but does not extend the health check grace period during startup.`
  };

  why[`res-36`] = {
    0: `The default termination policy does not simply remove instances with older launch templates regardless of Availability Zone; it balances zones first.`,
    2: `The default termination policy does not start with the most recently launched instances; it begins by rebalancing instances across Availability Zones.`,
    3: `Billing-hour alignment is not the first step of the default termination policy; the policy first balances the group across Availability Zones.`
  };

  why[`res-37`] = {
    0: `A cluster placement group spanning multiple Availability Zones is not supported, and cluster placement packs instances together rather than isolating their hardware.`,
    1: `A partition placement group with one partition still shares hardware across the partition and does not guarantee each of seven instances avoids correlated failures.`,
    2: `Partition placement groups across three Availability Zones do not satisfy the requirement that all seven instances run within a single Availability Zone.`
  };

  why[`res-38`] = {
    1: `Stopping and starting the instance can move it to another Availability Zone but changes the private IP and requires a stop, unlike recovering from host failure in place.`,
    2: `Terminating and relaunching from an AMI gives a new instance ID and private IP, losing the single-instance identity the license server requires.`,
    3: `Adding the instance to an Auto Scaling group does not restore the same instance ID, private IP, or attached EBS volumes after a host failure.`
  };

  why[`res-39`] = {
    0: `Amazon EC2 with instance store volumes is tied to a single host and Availability Zone, so it does not automatically replicate data across Availability Zones.`,
    2: `Amazon RDS Single-AZ runs in one Availability Zone without a standby replica, so it does not replicate data across multiple Availability Zones automatically.`,
    3: `An Amazon EBS gp3 volume exists in a single Availability Zone; cross-AZ durability requires snapshots or replication rather than automatic volume replication.`
  };

  why[`res-40`] = {
    1: `Placing the load balancer in one subnet and relying on Route 53 DNS failover leaves the load balancer itself confined to a single Availability Zone.`,
    3: `Registering targets only in AZ-A means all backend capacity disappears if that zone fails, even though the load balancer has subnets in two zones.`,
    4: `A Gateway Load Balancer in front of an Application Load Balancer is for inline inspection appliances and does not add Availability Zone redundancy.`
  };

  why[`res-41`] = {
    1: `Memcached is a multi-node cache without replication or automatic failover, so switching to it would not help sessions survive an Availability Zone failure.`,
    2: `Disabling Multi-AZ keeps all writes on the primary and removes the standby that automatic failover depends on, increasing session loss risk.`,
    4: `Storing sessions in instance store on each web server ties session data to one instance, so failures or zone loss discard sessions and break shared state.`
  };

  why[`res-42`] = {
    0: `Provisioned Throughput changes EFS performance characteristics and does not create mount targets or restore access from another Availability Zone.`,
    1: `A single-AZ EFS file system confines all mount targets to one Availability Zone and would make the cross-zone access problem worse.`,
    3: `Attaching EFS to EBS volumes is not a supported way to mount EFS, and replicating uploads into per-AZ EBS does not give shared access.`
  };

  why[`res-43`] = {
    0: `An Application Load Balancer routes HTTP layer traffic to application targets and is not designed to chain traffic through third-party inspection appliances.`,
    1: `A Network Load Balancer in front of one firewall instance leaves that appliance as a single point of failure and does not provide multi-AZ inspection capacity.`,
    2: `A Classic Load Balancer with sticky sessions distributes traffic to instances but does not provide transparent inline inspection across an appliance fleet.`
  };

  why[`res-44`] = {
    0: `Target group deregistration delay only controls how long removed targets drain existing connections; it does not change the idle timeout of open ALB connections.`,
    2: `Health check timeout defines how long the load balancer waits for a health check response, not how long idle client connections may stay open.`,
    3: `Backend keep-alive timeout controls reuse of connections between the load balancer and targets, not the 60-second idle limit on client-facing connections.`
  };

  why[`res-45`] = {
    0: `Scheduled scaling replaces demand-based scaling with fixed times and does not prevent instances running analysis jobs from being chosen for scale-in.`,
    1: `Permanently raising the minimum capacity keeps extra instances running even without work, and does not allow running jobs to finish before termination.`,
    3: `A spread placement group affects instance hardware placement and does not exclude instances with running jobs from Auto Scaling scale-in.`
  };

  why[`res-46`] = {
    1: `A Single-AZ instance with a read replica lacks an automatic failover target for the writer and its standby is not managed as part of the DB instance.`,
    2: `A Multi-AZ DB instance has one standby that cannot serve reporting queries; it does not provide two readable standbys with faster failover.`,
    3: `An Aurora Serverless v2 cluster with one writer and no readers provides no readable standby for reporting and no reader to promote on failure.`
  };

  why[`res-47`] = {
    0: `ElastiCache caches query results but does not pool database connections, hold client connections open, or reduce reconnection storms after RDS failover.`,
    1: `AWS Database Migration Service migrates and replicates data between databases; it does not act as a connection pool for application reconnects.`,
    2: `Route 53 failover routing changes DNS answers between endpoints and does not preserve pooled database connections or multiplex new connections.`
  };

  why[`res-48`] = {
    1: `Warm standby keeps a scaled-down copy of the application running in the recovery Region, which this design does not maintain.`,
    2: `Active-active runs full capacity in both Regions simultaneously, whereas this design has no infrastructure in the second Region until recovery.`,
    3: `Pilot light keeps core components running in the recovery Region, but the scenario rebuilds all infrastructure from templates only after a disaster.`
  };

  why[`res-49`] = {
    1: `S3 Cross-Region Replication applies to S3 buckets and objects, not to RDS automated backups managed by the RDS service.`,
    2: `A cross-Region read replica keeps another running database and is not the requested backup-only copy; stopping it does not make backups retained 30 days.`,
    3: `RDS automated backup retention is capped at 35 days, and increasing it would not create the required cross-Region backup copy.`
  };

  why[`res-50`] = {
    0: `A lifecycle policy transitions recovery points to colder storage to reduce cost but does not make them immutable or prevent deletion.`,
    1: `AWS Backup Audit Manager reports on backup compliance and can run audits, but it does not enforce immutability or block administrative deletion.`,
    2: `A backup plan with 35-day retention only sets a lifecycle retention period and cannot enforce seven-year immutability against administrators.`
  };

  why[`res-51`] = {
    1: `Reducing retention to seven days shortens protection and makes recovery points eligible for earlier deletion, contrary to the protection goal.`,
    3: `Storing backups on one EBS volume in a single Availability Zone exposes them to zone failure and gives no cross-Region durability.`,
    4: `Disabling encryption removes a control the company should retain and makes backups more accessible to attackers rather than safer.`
  };

  why[`res-52`] = {
    0: `AWS DataSync transfers files and object data between storage systems; it does not continuously replicate whole VMware servers or launch EC2 recovery instances.`,
    1: `AWS Storage Gateway exposes on-premises or cloud storage over standard protocols and does not provide continuous server replication with automated DR launches.`,
    3: `AWS Application Migration Service migrates servers to AWS for cutover; it is not the service for ongoing replication and DR launch of on-premises VMware workloads.`
  };

  why[`res-53`] = {
    0: `The original KMS key ARN belongs to eu-west-1 and cannot encrypt or decrypt snapshots copied into us-east-1 because KMS keys are Regional.`,
    2: `Copied encrypted snapshots still require a KMS key in the destination Region; snapshots are not automatically decryptable or encrypted without a key choice.`,
    3: `An S3 bucket key is an S3 encryption feature and is not a valid KMS key for encrypting EBS snapshots in the destination Region.`
  };

  why[`res-54`] = {
    0: `S3 Transfer Acceleration speeds uploads and downloads over long distances but does not guarantee cross-Region replication timing or provide replication metrics.`,
    1: `S3 Intelligent-Tiering moves objects between storage classes automatically and has no role in replicating objects or meeting a 15-minute SLA.`,
    2: `Same-Region Replication copies objects within one Region, so it cannot create the required cross-Region DR copy or meet the replication time objective.`
  };

  why[`res-55`] = {
    1: `DynamoDB Accelerator is a caching layer for reads and does not store backup copies or enable restore to an earlier point in time.`,
    2: `DynamoDB Streams records recent item changes for consumers but captures only 24 hours and is not a restore mechanism for the whole table.`,
    3: `A global secondary index provides an alternate query path over current table data and does not retain historical versions for restore.`
  };

  why[`res-56`] = {
    0: `RDS automated backup retention is capped at 35 days, so setting 2555 days is not possible and cannot satisfy the seven-year requirement.`,
    1: `A read replica is a live copy of the database rather than a retained backup; keeping it for seven years does not provide point-in-time backup retention.`,
    3: `A single manual snapshot is one point in time and is not managed by a retention plan; assuming it is never deleted is not a durable strategy.`
  };

  why[`res-57`] = {
    0: `Versioning is already enabled because CRR requires it; enabling it would not retroactively copy the existing 80 TB of objects.`,
    2: `CRR does not automatically backfill existing objects when first enabled, so waiting will not copy the 80 TB that predates the rule.`,
    3: `Object size is not the obstacle; Transfer Acceleration only improves upload speed to a bucket and does not replicate existing objects.`
  };

  why[`res-58`] = {
    0: `Cross-Region read replica replication is asynchronous, not synchronous; the replica therefore may lag and is not guaranteed to be current.`,
    3: `The replica has its own endpoint and does not automatically take over through the primary's Multi-AZ endpoint; promotion is a separate manual action.`,
    4: `A cross-Region read replica can serve read queries before promotion; it does not need to be promoted first just to be read.`
  };

  why[`res-59`] = {
    0: `Aurora Global Database replicates to other Regions for DR and does not rewind a cluster in place to a point minutes ago.`,
    1: `Aurora cloning creates a new cluster using copy-on-write; it does not rewind the existing cluster in place.`,
    3: `RDS automated backups restore to a new cluster rather than rewinding the existing one, which the team explicitly wants to avoid.`
  };

  why[`res-60`] = {
    0: `A custom pull and push script during failover depends on manual execution and prolonged image transfer, adding delay and operational risk during an incident.`,
    2: `ECR image scanning identifies vulnerabilities in images but does not copy images to the DR Region or make them available for failover.`,
    3: `ECR lifecycle policies expire old images to control storage and do not replicate images into another Region.`
  };

  why[`res-61`] = {
    0: `AWS Backup Vault Lock protects AWS Backup recovery points, not independently deleted EBS snapshots and AMIs managed through the EBS Recycle Bin.`,
    1: `EBS snapshot archiving moves snapshots to a lower-cost storage tier for long-term retention and does not provide a recovery grace period after deletion.`,
    2: `S3 Versioning protects objects in S3 buckets and does not retain deleted EBS snapshots or AMIs.`
  };

  why[`res-62`] = {
    1: `EBS Provisioned IOPS controls volume performance and has no effect on the storage cost or archival tier of EBS snapshots.`,
    2: `EBS Multi-Attach lets a volume be attached to multiple instances in one Zone and does not reduce snapshot storage cost.`,
    3: `The EBS Recycle Bin retains deleted snapshots for a grace period but does not move long-term snapshots to a cheaper archival tier.`
  };

  why[`res-63`] = {
    0: `EFS replication copies the file system to another Region for DR but does not provide scheduled backups with a 90-day retention policy.`,
    2: `S3 lifecycle policies apply to S3 objects, not to files stored directly in an Amazon EFS file system.`,
    3: `EBS snapshots back up EBS volumes; they cannot snapshot or restore the shared EFS file system.`
  };

  why[`res-64`] = {
    0: `DynamoDB point-in-time recovery keeps backups for only 35 days and cannot copy them to a second Region or retain them seven years.`,
    1: `DynamoDB Streams capture item changes for consumers and Lambda processing but do not provide retained backups or cross-Region copies.`,
    3: `Global tables replicate live data between Regions for availability, not scheduled backups with seven-year retention and restore points.`
  };

  why[`res-65`] = {
    0: `S3 Cross-Region Replication copies S3 objects, not EBS volumes; EBS snapshots must be copied separately to the DR Region.`,
    1: `The RDS Multi-AZ standby is in another Availability Zone within the primary Region and does not survive a Regional failure.`,
    3: `A Route 53 health check can detect failure but does not create compute images or data in the DR Region by itself.`
  };

  why[`res-66`] = {
    0: `CRR requires versioning enabled on both source and destination buckets; disabling it on the destination would prevent replication.`,
    2: `SSE-KMS objects can be replicated when the role and key policies allow source decryption and destination encryption; switching to S3-managed keys is not required.`,
    3: `Transfer Acceleration improves upload speed over long distances and does not resolve KMS permission or key requirements for replication.`
  };

  why[`res-67`] = {
    1: `Vault Lock in the production account protects backups from deletion but an account compromise could still remove access or the vault itself.`,
    2: `Automated RDS backups retained 35 days stay within the compromised production account and can be deleted alongside it.`,
    3: `S3 Cross-Region Replication within the production account leaves control and deletion access with the same compromised administrators.`
  };

  why[`res-68`] = {
    0: `A KMS custom key store backed by CloudHSM keeps key material in a single Region and does not allow cross-Region decryption without re-encryption.`,
    1: `An S3 bucket key is an S3-specific encryption optimization and does not make KMS ciphertext decryptable in another Region.`,
    3: `An asymmetric KMS key is regional like other KMS keys and does not share key material across Regions for cross-Region decryption.`
  };

  why[`res-69`] = {
    0: `A continuously running scaled-down copy in the DR Region describes warm standby, not the backup-and-restore strategy the question asks about.`,
    3: `Backup and restore copies backups, not every write synchronously; synchronous replication describes active-active or synchronous standby designs.`,
    4: `Recovery in seconds is not typical of backup and restore, which recreates infrastructure and usually has a much longer RTO.`
  };

  why[`res-70`] = {
    0: `S3 Cross-Region Replication applies to S3 objects and does not copy Amazon Redshift snapshots to another Region.`,
    1: `Redshift Spectrum queries data directly in S3 and does not create or copy Redshift cluster snapshots.`,
    2: `Redshift concurrency scaling adds query processing capacity and does not manage cross-Region snapshot copies.`
  };

  why[`res-71`] = {
    0: `A dead-letter queue stores messages that fail processing repeatedly; it does not stop other workers from receiving the message during the ten-minute job.`,
    1: `Long polling reduces empty receives by waiting for messages, but it does not extend how long a received message stays hidden from other consumers.`,
    2: `A delay queue postpones new messages before first delivery and does not affect the visibility timeout of a message already being processed.`
  };

  why[`res-72`] = {
    0: `A larger visibility timeout hides a received message longer but does not reduce empty ReceiveMessage responses when the queue is empty.`,
    2: `A dead-letter queue captures failed messages after a receive limit and has no effect on empty polling responses or request cost.`,
    3: `A larger maximum batch size can return more messages per receive but does not prevent empty responses when no messages are available.`
  };

  why[`res-73`] = {
    1: `A 12-hour visibility timeout delays redelivery of the poison message but does not isolate it after three receives or support bulk redrive.`,
    2: `Long polling waits for messages and reduces empty receives; it does not track receive counts or move poison messages to a separate queue.`,
    3: `A FIFO queue with content-based deduplication removes duplicates but does not count failed receives or isolate poison messages for later reprocessing.`
  };

  why[`res-74`] = {
    1: `SNS Standard topics do not preserve FIFO ordering end to end, and each SQS queue cannot restore ordering once messages are delivered out of order.`,
    3: `Publishing without a message group ID prevents SNS FIFO from maintaining ordering within a group, so ordered fan-out would not be guaranteed.`,
    4: `Disabling deduplication on the queues removes duplicate suppression rather than satisfying the requirement.`
  };

  why[`res-75`] = {
    0: `Raw message delivery changes the message format delivered to endpoints but does not select which event types each queue receives.`,
    1: `A larger visibility timeout controls how long a received SQS message stays hidden and does not filter subscription deliveries.`,
    3: `A dead-letter queue captures failed deliveries for later analysis and does not route only matching event types to each queue.`
  };

  why[`res-76`] = {
    0: `An SNS FIFO topic adds ordering and deduplication but still wraps messages in the SNS envelope unless raw delivery is enabled.`,
    1: `A message filter policy decides which messages are delivered and does not remove SNS envelope metadata from the payload.`,
    2: `Server-side encryption protects messages at rest but does not change the envelope format the downstream service must parse.`
  };

  why[`res-77`] = {
    0: `Shortening retention on the event bus makes old events expire sooner and works against replaying the six-hour gap.`,
    1: `A dead-letter queue captures failed target deliveries but does not retain a replayable history of all events for reprocessing after a fix.`,
    3: `An API destination is a target for EventBridge rules and does not archive events or replay a historical period.`
  };

  why[`res-78`] = {
    0: `Amazon SNS is pub/sub messaging and does not connect a DynamoDB stream to a queue with built-in filtering and Lambda enrichment.`,
    2: `Kinesis Data Firehose delivers streaming data to storage and analytics destinations rather than connecting a DynamoDB stream to SQS.`,
    3: `Amazon MQ is a managed message broker and does not provide the point-to-point source-to-target integration with filtering and enrichment.`
  };

  why[`res-79`] = {
    0: `Standard workflows cost more for high-volume short executions and provide exactly-once semantics, which is more than this workload requires.`,
    1: `A Map state inside a Standard workflow still runs under Standard pricing and semantics, so it does not provide the lowest-cost type.`,
    2: `A Wait state in a Standard workflow does not change the workflow type or its pricing, so it cannot lower the cost of these executions.`
  };

  why[`res-80`] = {
    0: `A Wait state followed by polling a Lambda function still requires repeated polling and does not let an external approver resume the workflow directly.`,
    2: `A Parallel state runs branches concurrently but does not pause for an external human response or resume when an approver acts.`,
    3: `A Map state processes multiple items in parallel and does not implement a callback that waits days for a human approval token.`
  };

  why[`res-81`] = {
    1: `A Map state iterates over items and does not implement automatic retries with backoff or a fallback on transient task errors.`,
    2: `A Parallel state runs branches concurrently and does not provide retry with backoff or a Catch path for throttling errors.`,
    3: `A Choice state branches on conditions but does not retry a failing task or route to a notification after retry exhaustion.`
  };

  why[`res-82`] = {
    1: `Amazon SNS is a pub/sub topic service with AWS-specific APIs and does not support JMS or AMQP broker protocols.`,
    2: `Amazon SQS is a queue with an AWS-specific API and does not provide JMS or AMQP compatibility for the RabbitMQ application.`,
    3: `Amazon Kinesis Data Streams is a streaming service and does not expose JMS or AMQP broker interfaces.`
  };

  why[`res-83`] = {
    0: `Kinesis Data Firehose delivers streaming data to destinations and does not provide Apache Kafka APIs or topic partitions for multiple Kafka consumers.`,
    1: `Amazon SQS is a queue service and does not offer Kafka APIs, Kafka topic partitioning, or durable replayable Kafka log semantics.`,
    2: `Amazon MQ for RabbitMQ supports AMQP and RabbitMQ features but is not compatible with Apache Kafka APIs or Kafka topic partitioning.`
  };

  why[`res-84`] = {
    0: `Amazon SQS Standard delivers each message to one consumer and does not keep a replayable stream that three applications can read independently.`,
    2: `Amazon SNS fan-out messaging delivers notifications but does not retain a replayable stream for independent near-real-time consumers.`,
    3: `Amazon Simple Email Service sends email and has no capability to ingest, retain, or replay clickstream event streams.`
  };

  why[`res-85`] = {
    1: `Kinesis Data Streams requires consumers to read and load data; it does not provide managed delivery to S3 and OpenSearch with optional transformation.`,
    2: `EventBridge Pipes connects a source to a target and does not manage buffered delivery streams to analytics stores like S3 and OpenSearch.`,
    3: `Amazon MSK is a managed Kafka service and does not provide turnkey buffered delivery to S3 and OpenSearch without consumers.`
  };

  why[`res-86`] = {
    0: `Kinesis Data Firehose is a delivery service for loading data into destinations and does not change how consumers read from the data stream.`,
    1: `Adding shards increases total stream capacity, but consumers still share each shard's read throughput and do not receive dedicated bandwidth.`,
    3: `SQS long polling reduces empty receives on a queue and has no effect on Kinesis consumer read throughput or shard sharing.`
  };

  why[`res-87`] = {
    0: `FIFO queues do not increase the SQS message size limit, which remains 1 MiB for both Standard and FIFO queues.`,
    1: `SNS raw message delivery changes how SNS delivers payloads and is not an SQS message-size solution.`,
    2: `Sending the payload as multiple uncorrelated messages loses atomicity and ordering, and requires the consumer to reassemble it without correlation.`
  };

  why[`res-88`] = {
    0: `A visibility timeout set by the consumer applies only after the message is received and cannot delay initial delivery by ten minutes.`,
    2: `Long polling waits for messages to become available and does not schedule delayed delivery of a newly sent message.`,
    3: `A dead-letter queue with a redrive policy isolates failed messages and does not delay delivery of the welcome message.`
  };

  why[`res-89`] = {
    0: `A longer SQS visibility timeout affects message redelivery in SQS and does not enable EventBridge replay or failure capture for rule targets.`,
    3: `Kinesis enhanced fan-out gives Kinesis consumers dedicated read throughput and is unrelated to EventBridge archives or target dead-letter queues.`,
    4: `SNS raw message delivery changes SNS payload format and does not archive EventBridge events or capture failed rule target deliveries.`
  };

  why[`res-90`] = {
    0: `Setting the visibility timeout to zero makes failed messages immediately visible to other consumers, increasing retries without isolating the malformed record.`,
    1: `Increasing Lambda memory may help performance but does not give partial batch failure handling or move repeatedly failing records to a dead-letter queue.`,
    3: `Deleting the entire batch when one record fails discards the valid records and prevents the per-record retry behavior the team needs.`
  };

  why[`res-91`] = {
    0: `The primary endpoint sends traffic to the primary node for writes and does not distribute read connections across the three replicas.`,
    2: `The configuration endpoint is used by cluster-mode clients to discover shards and is not the endpoint for balancing reads in cluster mode disabled.`,
    3: `Hard-coding separate replica node endpoints does not automatically balance connections and requires managing endpoint changes in the application.`
  };

  why[`res-92`] = {
    0: `A cluster-mode-disabled Redis replication group requires choosing node types and managing shards manually rather than scaling automatically.`,
    2: `A Memcached cluster with Auto Discovery is not Redis-compatible and requires choosing and managing node capacity.`,
    3: `A single Redis node with reserved capacity fixes capacity and requires selecting an instance size, so it does not scale automatically.`
  };

  why[`res-93`] = {
    0: `An in-memory counter on each web server is local to that server, so the fleet cannot enforce a consistent shared per-customer limit.`,
    1: `A local disk file on each web server is not shared across the fleet, so each server counts only its own requests.`,
    2: `An S3 object overwritten on each request is not an atomic counter and would be slow and race-prone under high request rates.`
  };

  why[`res-94`] = {
    1: `Lazy loading with a 24-hour TTL serves cached prices for up to a day after a database write, so updates are not reflected immediately.`,
    2: `A read-through cache with no writes does not update the cache when the database changes, so it cannot guarantee immediate price freshness.`,
    3: `A client-side cache only caches within one client and is not updated by database writes, so other clients may see stale prices.`
  };

  why[`res-95`] = {
    0: `DAX is a cache in front of DynamoDB, not a durable primary database, so it cannot replace the table as the system of record.`,
    2: `DAX provides key-value cache access to DynamoDB items and does not support relational SQL queries.`,
    4: `DAX can be deployed across multiple Availability Zones; it is not restricted to a single Availability Zone.`
  };

  why[`res-96`] = {
    0: `API Gateway HTTP APIs do not support built-in response caching, so there is no cache setting to enable on the HTTP API stage.`,
    1: `An SQS queue in front of the API decouples requests but does not cache HTTP responses at the gateway.`,
    3: `API Gateway usage plans control throttling and API keys for consumers and do not provide response caching.`
  };

  why[`res-97`] = {
    0: `Forwarding all query strings puts every tracking parameter in the cache key, creating many cache variants and lowering the hit ratio.`,
    2: `Disabling caching for all requests guarantees cache misses and increases load on the origin instead of improving the hit ratio.`,
    3: `Origin Shield is an additional caching layer that reduces origin load but does not stop tracking parameters from varying the cache key.`
  };

  why[`res-98`] = {
    0: `Setting the default TTL to zero disables caching for paths using that policy and does not stop session cookies from varying cache keys.`,
    1: `Origin Shield adds a caching layer between CloudFront and the origin but does not prevent session cookies from fragmenting the cache.`,
    3: `Signed cookies restrict access to content and do not prevent session cookies from being forwarded and creating distinct cache entries.`
  };

  why[`res-99`] = {
    0: `Setting the default TTL to zero disables caching and increases origin load, rather than letting new assets be fetched by version.`,
    1: `Adding all query strings to the cache key fragments cached content and does not make HTML reference updated assets after a release.`,
    3: `Disabling compression increases transfer size and does not solve the need to reference updated filenames after each release.`
  };

  why[`res-100`] = {
    0: `Usage plans throttle requests and associate API keys with consumers; they do not cache identical GET responses at the stage.`,
    1: `API keys identify clients for usage plans and throttling but do not enable or configure response caching.`,
    2: `Lambda authorizers validate caller identity and do not cache API responses for repeated identical GET requests.`
  };

  why[`res-101`] = {
    1: `Cache node size determines memory and compute capacity and does not control how long cached items remain fresh.`,
    2: `The database connection pool size controls concurrent database connections and does not define cache entry freshness.`,
    3: `The load balancer idle timeout controls idle client connections and has no effect on cached item expiration.`
  };

  why[`res-102`] = {
    1: `A single node with the largest instance type has a maximum memory size and does not shard data or increase write throughput beyond that node.`,
    3: `Memcached does not replicate data across Availability Zones, so switching to it would weaken rather than improve the design.`,
    4: `Disabling Multi-AZ removes replicas and automatic failover, weakening availability while doing nothing to increase capacity or write throughput.`
  };

  why[`res-103`] = {
    0: `Running with no persistence means a restart loses all cached data in memory, contrary to the goal of minimizing recent data loss.`,
    2: `A larger maxmemory policy controls eviction when memory is full and does not persist data across a node restart.`,
    3: `Automatic failover handles a failed primary node by promoting a replica but does not persist data on a primary restart.`
  };

  why[`res-104`] = {
    0: `Signed cookies control access to private content and do not route /static and /api to different origins with different TTLs.`,
    1: `Origin Shield adds a shared caching layer in front of the origin but does not route different paths to different origins.`,
    3: `Geo restriction allows or denies access by country and does not map URL paths to origins or cache policies.`
  };

  why[`res-105`] = {
    1: `A response headers policy adds or modifies headers CloudFront returns to viewers and does not define the cache key.`,
    2: `Signed cookies control access to content and do not decide which request headers are forwarded or cached.`,
    3: `Origin Shield is an additional caching layer and does not decide which custom headers reach the origin.`
  };

  why[`res-106`] = {
    0: `The default TTL applies only when the origin sends no cache lifetime; here Cache-Control max-age=600 overrides it.`,
    1: `The maximum TTL caps cache lifetime but does not apply when the origin's Cache-Control value is within the minimum and maximum range.`,
    2: `Cache-Control max-age=600 enables caching for 600 seconds; it does not disable caching.`
  };

  why[`res-107`] = {
    0: `Reserved concurrency caps the function's concurrent executions and reserves capacity; it does not capture failed asynchronous invocation records.`,
    2: `Provisioned concurrency pre-initializes execution environments to reduce cold starts and does not capture failure records for analysis.`,
    3: `An SQS event source mapping changes how the function is invoked and polls a queue; it is not a destination for asynchronous invocation failures.`
  };

  why[`res-108`] = {
    0: `Provisioned concurrency pre-warms execution environments to reduce latency but does not cap maximum scale-out or protect the database.`,
    1: `A longer function timeout lets invocations run longer and can worsen database load rather than cap concurrent function executions.`,
    2: `A dead-letter queue captures failed asynchronous invocations and does not limit how many concurrent executions reach the database.`
  };

  why[`res-109`] = {
    0: `A longer visibility timeout reduces duplicate deliveries but cannot prevent duplicate charges when a request is retried after a network timeout.`,
    1: `A larger message batch size changes how many messages a consumer receives per call and does not make payment processing idempotent.`,
    3: `Long polling reduces empty receives and latency but does not detect or suppress duplicate business operations.`
  };

  why[`res-110`] = {
    0: `Disabling job timeouts lets stuck jobs run indefinitely and does not help jobs complete when Spot capacity is reclaimed.`,
    2: `Running all jobs as a single array job with no retries loses work when Spot capacity is reclaimed and prevents per-job retry.`,
    3: `Restricting the compute environment to one Availability Zone reduces capacity options and does not improve reliability when Spot is reclaimed.`
  };

  why[`res-111`] = {
    1: `More task CPU may improve performance but does not detect a failed deployment or restore the previous task definition when health checks fail.`,
    2: `ECS Exec provides interactive shell access into running tasks and does not monitor deployment health or roll back a bad revision.`,
    3: `A longer deregistration delay drains connections from old tasks during deployment but does not detect failure or revert the service.`
  };

  why[`res-112`] = {
    0: `Scheduled scaling changes capacity at fixed times and does not react to rising or falling ALB request count per target.`,
    1: `Manual desired-count changes require operator action and do not automatically scale tasks based on request demand.`,
    3: `A larger Fargate task size changes task resources but does not add or remove tasks in response to request count per target.`
  };

  why[`res-113`] = {
    1: `Dedicated Hosts provide dedicated physical servers and cost more, not a discounted interruptible capacity option for batch-style ECS tasks.`,
    2: `On-Demand Fargate avoids interruptions but costs more and misses the goal of reducing compute cost for interruption-tolerant tasks.`,
    3: `AWS Batch is a separate batch compute service and not an ECS capacity provider for running tasks on spare Fargate capacity.`
  };

  why[`res-114`] = {
    0: `Increasing pod CPU requests changes resource sizing and does not add worker nodes or subnets in a second Availability Zone.`,
    1: `A single Fargate profile in one subnet confines pods to one Availability Zone, so a zone failure would still affect the application.`,
    2: `Disabling the pod disruption budget removes protection during voluntary disruptions and does not add cross-zone node capacity.`
  };

  why[`res-115`] = {
    1: `Customers cannot deploy a second EKS control plane for the same cluster; the managed control plane is already distributed across Availability Zones.`,
    2: `Fargate runs worker pods, not the EKS control plane, so moving pods to Fargate does not change control plane Availability Zone design.`,
    3: `A spread placement group applies to EC2 instances, and the EKS control plane is managed by AWS rather than placed in a customer placement group.`
  };

  why[`res-116`] = {
    0: `A longer function timeout gives a failing batch more time but does not split the batch or isolate the malformed Kinesis record.`,
    1: `Reserved concurrency limits concurrent executions and reserves capacity but does not split failing batches or capture the bad record.`,
    3: `Synchronous invocation is not an option for a Kinesis event source mapping and does not provide batch bisection or failure destinations.`
  };

  why[`res-117`] = {
    1: `Deleting and recreating the stack for every change causes outages and loses resource state instead of safely previewing and rolling back updates.`,
    2: `DeletionPolicy: Delete removes stateful resources when the stack is deleted, which increases data-loss risk rather than protecting production.`,
    4: `Disabling rollback leaves partially updated resources in place after a failure instead of restoring the prior working state.`
  };

  why[`res-118`] = {
    0: `UpdateReplacePolicy: Delete controls what happens to a resource during a stack update replacement and does not protect it when the stack is deleted.`,
    1: `DeletionPolicy: Snapshot creates a final backup and then deletes the DynamoDB table, so the table itself would not remain available.`,
    2: `A Condition named AllowDelete is not a valid protection mechanism here and does not set CloudFormation's deletion behavior for the table.`
  };

  why[`res-119`] = {
    0: `A warm pool keeps pre-initialized instances ready for scale-out but does not gradually replace running instances with a new AMI.`,
    2: `A lifecycle hook pauses launch or termination transitions and does not orchestrate a rolling replacement of the group by AMI.`,
    3: `Capacity Rebalance handles Spot interruption signals and does not perform a rolling replacement of instances for an updated AMI.`
  };

  why[`res-120`] = {
    0: `A separate Lambda function name would require callers to switch functions and does not provide weighted traffic shifting for canary testing.`,
    1: `Local testing on a developer machine does not expose real production traffic or let the team shift percentages and roll back instantly.`,
    3: `A longer Lambda timeout affects invocation duration and does not split traffic between two versions or allow an immediate rollback.`
  };

  why[`res-121`] = {
    1: `Session Manager provides interactive access to instances but does not automatically run a remediation workflow triggered by an alarm.`,
    2: `Parameter Store stores configuration values and secrets and does not execute remediation actions or restart services.`,
    3: `A Patch Manager baseline defines patch compliance rules and does not run an automated remediation runbook in response to an alarm.`
  };

  why[`res-122`] = {
    0: `A larger bastion host is still a single point of failure in one Availability Zone and requires inbound SSH access from the internet.`,
    1: `An Application Load Balancer in front of the bastion still relies on the bastion host and does not remove inbound SSH exposure.`,
    2: `A NAT gateway provides outbound internet access for private instances and does not provide audited administrative shell access.`
  };

  why[`res-123`] = {
    0: `Minimum healthy percent 0 allows the service to stop all four tasks during deployment, violating the requirement never to drop below four.`,
    2: `Minimum healthy percent 50 permits the service to run as few as two healthy tasks during deployment.`,
    3: `Minimum healthy percent 0 permits deployment to stop all healthy tasks temporarily despite the higher maximum percent.`
  };

  why[`res-124`] = {
    0: `Parameter Store stores configuration and secrets and does not schedule patching or stop a rollout on CloudWatch alarms.`,
    1: `Session Manager provides shell access and port forwarding but does not orchestrate scheduled patching with concurrency controls.`,
    2: `AWS Config rules evaluate resource configuration compliance and do not run or stop a scheduled patch rollout.`
  };

  why[`res-125`] = {
    1: `A larger task definition changes resource allocation but does not monitor running tasks or replace failed standalone tasks.`,
    2: `AWS Batch is a separate job scheduling service and does not maintain a desired count of long-running ECS tasks.`,
    3: `A standalone task with a longer timeout is still not restarted after failure, so nothing maintains the target count.`
  };

  why[`res-126`] = {
    0: `Weighted routing with equal weights splits traffic between both regions continuously instead of keeping traffic on primary until it fails.`,
    2: `Latency-based routing without health checks sends users to the lowest-latency record and cannot stop traffic to an unhealthy primary.`,
    3: `Multivalue answer routing returns multiple healthy records and does not provide the primary-first, standby-only-on-failure behavior.`
  };

  why[`res-127`] = {
    0: `Route 53 health checkers run from public locations and cannot reach a private IP address inside the VPC.`,
    1: `A TCP health check on the internal load balancer port still originates from public Route 53 health checkers that cannot reach the private endpoint.`,
    3: `Calculated health checks combine other health checks but still rely on publicly reachable checks that cannot monitor the private load balancer.`
  };

  why[`res-128`] = {
    1: `Simple routing returns one record and does not provide readiness checks or controlled traffic shifting between Regions during recovery.`,
    2: `Private hosted zones resolve internal DNS names within a VPC and do not provide recovery readiness checks or routing controls.`,
    3: `Route 53 Resolver DNS Firewall filters outbound DNS queries for security and does not perform recovery traffic shifts.`
  };

  why[`res-129`] = {
    0: `A health check only on the secondary record cannot trigger failover when the primary fails; failover depends on the primary's health check.`,
    2: `A 24-hour TTL would make clients cache the old DNS answer for a day, delaying failover rather than enabling automatic switchover.`,
    4: `Weighted routing with equal weights splits traffic rather than providing primary and secondary failover semantics with a health check.`
  };

  why[`res-130`] = {
    0: `Client affinity keeps a client's connections on the same endpoint group and does not set the percentage split between Regions.`,
    1: `Port overrides let listeners use different ports at endpoints and do not control the regional traffic split.`,
    3: `A custom routing accelerator maps clients to specific destinations and does not provide percentage traffic dials between endpoint groups.`
  };

  why[`res-131`] = {
    0: `Cross-zone load balancing distributes traffic across endpoints within the accelerator and does not keep a client pinned to one endpoint group.`,
    1: `Traffic dials adjust the percentage of traffic sent to an endpoint group and do not provide per-client session persistence.`,
    2: `Proxy Protocol v2 passes client connection information to endpoints and does not ensure a client stays on one endpoint group.`
  };

  why[`res-132`] = {
    0: `A cache behavior with a path pattern routes requests by URL path and does not define a standby origin for 503 failover.`,
    2: `Geo restriction allows or denies access by country and does not switch to a secondary origin when the primary returns 503 errors.`,
    3: `A signed URL restricts access to specific objects and does not configure origin failover.`
  };

  why[`res-133`] = {
    1: `Point-in-time recovery provides continuous backups within a Region and does not replicate reads and writes across multiple Regions.`,
    2: `DAX caches items in front of one regional DynamoDB table and does not enable active-active multi-Region writes.`,
    3: `A local secondary index provides an alternative query index within one table and does not replicate data across Regions.`
  };

  why[`res-134`] = {
    0: `An RDS cross-Region read replica applies to RDS engines and does not provide an Aurora secondary cluster with sub-second replication lag.`,
    1: `An Aurora single-Region cluster with backups remains in us-east-1 and does not provide a low-lag secondary Region for failover.`,
    2: `A manual snapshot copied to us-west-2 is a point-in-time backup, not a continuously replicated secondary cluster with low lag.`
  };

  why[`res-135`] = {
    0: `Read replicas in the same Region provide local redundancy but do not create a cross-Region read-only copy that can be promoted.`,
    1: `AWS Backup creates backups for restore rather than a continuously replicated cross-Region Redis copy with promotion.`,
    3: `S3 Cross-Region Replication copies S3 objects and does not replicate or promote an ElastiCache for Redis cluster.`
  };

  why[`res-136`] = {
    0: `Weighted routing with no health checks does not direct users by latency and cannot fail over when a Region is unhealthy.`,
    2: `Simple routing with one record cannot represent both Regions, send users to the closest one, or fail over.`,
    3: `Multivalue answer routing without health checks can return multiple records but does not choose the lowest-latency healthy Region.`
  };

  why[`res-137`] = {
    1: `Failover routing with equal records still designates primary and secondary behavior rather than a gradual percentage split of traffic.`,
    2: `Geolocation routing directs users based on location and does not let the team send a chosen percentage to a new Region.`,
    3: `Multivalue answer routing returns healthy records for clients to choose among and does not provide a controlled percentage split.`
  };

  why[`res-138`] = {
    0: `Failover routing uses primary and secondary records and is not intended to return eight equivalent healthy endpoints.`,
    1: `Latency-based routing selects a Region by latency and does not return all eight healthy endpoints for the client to choose.`,
    2: `Geoproximity routing shifts traffic based on geographic location and bias, not by returning all healthy endpoints.`
  };

  why[`res-139`] = {
    1: `Global Accelerator does not cache responses at edge locations; that content caching function belongs to Amazon CloudFront.`,
    2: `Global Accelerator supports TCP and UDP as well as HTTP and HTTPS listeners, not only HTTP and HTTPS.`,
    3: `Global Accelerator provides static anycast IP addresses as a single entry point and does not require separate public DNS records for each Region.`
  };

  why[`res-140`] = {
    0: `Global Accelerator automatically routes away from an unhealthy endpoint group; it does not wait for a DNS or manual change.`,
    2: `An accelerator is not terminated when an endpoint group becomes unhealthy; traffic is directed to the next healthy group.`,
    3: `Global Accelerator does not cache last successful responses; it routes connections to endpoints and health checks endpoints.`
  };

  why[`res-141`] = {
    0: `Amazon CloudFront accelerates HTTP and HTTPS content delivery and does not support arbitrary UDP telemetry protocols.`,
    2: `Route 53 simple routing provides DNS answers and does not accelerate UDP traffic or provide health-checked multi-Region failover.`,
    3: `An ALB with cross-zone balancing distributes HTTP traffic within a Region and is not a global UDP entry point with Regional failover.`
  };

  why[`res-142`] = {
    1: `The origin Region is irrelevant to CloudFront certificate requirements; the certificate still must be issued in us-east-1.`,
    2: `The users' Region does not determine where the certificate is issued; ACM certificates for CloudFront must be in us-east-1.`,
    3: `CloudFront does not use a global certificate store; ACM certificates must be requested in us-east-1 to attach to a distribution.`
  };

  why[`res-143`] = {
    0: `Signed URLs control per-object access and expiration and do not enforce country-level licensing restrictions.`,
    1: `Origin Shield is an additional caching layer that reduces origin load and does not restrict access by country.`,
    3: `Field-level encryption encrypts specific form fields and does not allow or deny requests based on the viewer's country.`
  };

  why[`res-144`] = {
    0: `Increasing the TTL to 24 hours makes clients cache the failed Region's DNS answer longer and delays failover.`,
    2: `Disabling the health check removes automatic failover and relying on DNS caching would keep sending traffic to the failed Region.`,
    3: `Using an ALIAS record does not remove TTL caching or health-check dependency, so it does not reduce the failover delay.`
  };

  why[`res-145`] = {
    0: `DynamoDB global tables replicate writes asynchronously between Regions, not synchronously, so designs must accept replication lag.`,
    2: `Strongly consistent reads are available only within a Region's table; cross-Region copies are eventually consistent.`,
    3: `Each Region's replica has its own write capacity; global tables do not share a single write capacity pool across Regions.`
  };

  why[`res-146`] = {
    0: `AWS Backup cross-Region copy stores backups for restore and does not provide a continuously replicated EFS file system with a read-only replica.`,
    1: `S3 Cross-Region Replication copies S3 objects and does not apply to Amazon EFS file systems.`,
    2: `EBS snapshot copy applies to EBS volumes and does not replicate or create a replica of an Amazon EFS file system.`
  };

  why[`res-147`] = {
    1: `S3 Transfer Acceleration speeds transfers to a single bucket endpoint and does not create a global endpoint or cross-Region failover.`,
    2: `S3 Same-Region Replication copies objects within one Region and does not create a global endpoint or support cross-Region routing.`,
    3: `Static website hosting on one bucket serves from that bucket and Region; it does not route across two Regional buckets or fail over.`
  };

  why[`res-148`] = {
    0: `Detailed monitoring increases the frequency of standard EC2 metrics such as CPU and network; it does not add memory or disk utilization.`,
    2: `A CloudWatch Logs metric filter creates metrics from log events but does not collect memory or disk utilization from EC2 instances.`,
    3: `AWS X-Ray tracing records request traces and does not publish memory or disk utilization metrics for the EC2 fleet.`
  };

  why[`res-149`] = {
    0: `AWS Health Dashboard reports AWS service health events and does not trace individual requests across four microservices.`,
    1: `AWS Config records resource configuration changes and compliance, not request traces or service maps with component timing.`,
    3: `Amazon CloudFront is a content delivery network and does not provide end-to-end tracing across application microservices.`
  };

  why[`res-150`] = {
    1: `An X-Ray sampling rule controls which requests X-Ray traces and does not count failed-login log lines into an alarmable metric.`,
    2: `An AWS Config rule evaluates resource configuration compliance and does not parse CloudWatch Logs for failed-login counts.`,
    3: `A CloudWatch Synthetics canary runs scripted endpoint tests and does not count failed-login log events into an alarm.`
  };

  why[`res-151`] = {
    0: `AWS Health Dashboard reports AWS service and account health events and does not run synthetic checkout transactions or measure load time.`,
    1: `AWS Config evaluates resource configuration against rules and does not test page availability or load latency from multiple Regions.`,
    2: `AWS CloudTrail records API activity for auditing and does not test public page availability or performance.`
  };

  why[`res-152`] = {
    0: `Retrying immediately in a tight loop increases the request rate during throttling and worsens load on the third-party API.`,
    3: `Increasing the request timeout to ten minutes holds calls open longer and does not prevent throttling or make retries safe.`,
    4: `Disabling CloudWatch alarms during retries hides the failures and does not improve retry safety or protect the API.`
  };

  why[`res-153`] = {
    0: `AWS Config tracks resource configuration changes and compliance and does not report AWS service health events or affected account resources.`,
    2: `AWS CloudTrail records API calls made in the account and does not report regional AWS service operational issues.`,
    3: `CloudWatch Synthetics canaries test endpoints synthetically and do not report AWS service health events.`
  };

  why[`res-154`] = {
    0: `CloudWatch Logs subscription filters route log events to destinations and do not deliver AWS Health maintenance events.`,
    1: `AWS Config remediation actions respond to configuration rule violations and do not trigger on scheduled AWS Health maintenance notices.`,
    3: `X-Ray service maps visualize application request traces and do not deliver AWS Health maintenance events.`
  };

  why[`res-155`] = {
    1: `Auto Scaling does not raise account service quotas automatically; the extra capacity would still be blocked by the quota.`,
    2: `Changing the network interface type does not alter the account's EC2 instance-family quota in that Region.`,
    3: `Detailed monitoring increases metric frequency and has no effect on the EC2 instance quota available for launch.`
  };

  why[`res-156`] = {
    0: `NumberOfMessagesSent counts messages produced, not the backlog waiting to be consumed, so it is a poor scale-out signal.`,
    1: `VisibilityTimeout is a queue configuration property rather than a backlog metric and does not show how many messages are waiting.`,
    2: `ApproximateReceiveCount tracks how many times messages have been received and does not measure the current visible backlog.`
  };

  why[`res-157`] = {
    0: `Long polling reduces empty queue receives by waiting for messages and does not stop calls to a failing downstream service.`,
    1: `Read replicas add database read capacity and do not prevent callers from retrying a failing downstream service.`,
    3: `Static website hosting serves web content from a bucket and has no role in fault-tolerant service calls.`
  };

  why[`res-158`] = {
    0: `Metric filters derive metrics from log events and do not combine multiple CloudWatch alarm states into one notification.`,
    2: `X-Ray insights analyze trace data for anomalies and do not combine alarm states or reduce alarm notifications.`,
    3: `Log subscription filters route log events to other services and do not aggregate CloudWatch alarm states.`
  };

  why[`res-159`] = {
    1: `Treating missing data as not breaching keeps the alarm healthy during gaps and would miss the failure the team wants to detect.`,
    2: `Increasing the evaluation period changes how many periods are considered but not how missing data points are treated.`,
    3: `Disabling alarm actions prevents notifications from being sent and does not make missing data count as a failure.`
  };

  why[`res-160`] = {
    0: `Configuring the X-Ray daemon only controls where traces are sent, not which requests are sampled based on URL path.`,
    1: `Annotations add metadata to segments and do not decide sampling rates for checkout versus catalog requests.`,
    2: `IAM policies control who may send or read X-Ray data and do not set sampling rules by URL path.`
  };

  why[`res-161`] = {
    0: `A CloudWatch cross-account dashboard displays metrics and alarms, not AWS Health events across an organization.`,
    1: `An AWS Config aggregator collects configuration and compliance data across accounts, not AWS Health events.`,
    3: `A CloudTrail organization trail records API activity across accounts and does not aggregate AWS Health events.`
  };

  why[`res-162`] = {
    0: `Service quotas are not shared globally; many are enforced per account and Region, including EC2 quotas.`,
    2: `Auto Scaling cannot bypass account service quotas; launches beyond the quota in that Region would still fail.`,
    3: `Moving the workload to a single Availability Zone does not change the Regional EC2 quota and reduces resilience.`
  };

  why[`res-163`] = {
    0: `Reviewing the backup policy document without running recovery provides no measured evidence of RTO or RPO achievement.`,
    2: `Backup job success notifications show backups completed but do not prove that recovery meets the four-hour RTO or one-hour RPO.`,
    4: `Excluding the database from drills leaves the most critical recovery path untested and cannot prove the RTO and RPO targets.`
  };

  why[`res-164`] = {
    1: `AWS Trusted Advisor provides best-practice checks and recommendations and does not assess applications against RTO and RPO targets.`,
    2: `AWS Compute Optimizer recommends resource rightsizing and does not evaluate application resilience or recovery objectives.`,
    3: `AWS Artifact provides compliance reports and agreements and does not assess application resilience gaps.`
  };

  why[`res-165`] = {
    0: `Patching running containers in place causes configuration drift and loses the immutable image model, making rollback difficult.`,
    1: `Ignoring the vulnerability until the next quarterly release leaves the production container service exposed to a known flaw.`,
    2: `Increasing task memory and restarting tasks does not install a patched base image or remediate the vulnerability.`
  };

  why[`res-166`] = {
    0: `Deleting the alarms removes their configuration and requires recreating them after maintenance, increasing operational risk.`,
    1: `Setting metric retention to zero is not a supported way to suppress alarms and would harm monitoring data retention.`,
    2: `Stopping all EC2 instances disrupts the workload and does not prevent CloudWatch alarms from firing during maintenance.`
  };

  why[`res-167`] = {
    0: `AWS Config aggregators collect configuration and compliance data across accounts and do not centralize CloudWatch metrics and alarms.`,
    2: `CloudTrail organization trails record API activity across accounts and do not provide a central view of metrics and alarms.`,
    3: `AWS Health organizational view aggregates service health events and does not show CloudWatch metrics and alarms.`
  };

  why[`res-168`] = {
    0: `AWS Config evaluates resource configuration compliance and does not manage on-call schedules, incidents, or runbooks.`,
    1: `AWS Health Dashboard reports AWS service health events and does not engage on-call engineers or create incidents.`,
    3: `AWS X-Ray traces application requests and does not provide on-call scheduling, incident management, or runbooks.`
  };

  why[`res-169`] = {
    1: `The AWS console can launch resources in another Region; the problem is that the failed Region's control plane may be unavailable during an outage.`,
    2: `Route 53 supports failover between Regions; the design is fragile because recovery depends on manual actions in the failed Region.`,
    3: `Snapshots can be restored in a different Region; the fragility comes from relying on the failed Region's console and control plane during recovery.`
  };
})();
