/*
 * SAA-C03 Practice Lab — Resilience expansion
 * 145 original practice questions across resilience topics.
 * This is an independent study aid and is not an official AWS product.
 */
(function () {
  const q = window.SAA_DATA.questions;
  q.push(
    // ──────────────────────────── High availability ────────────────────────────
    {
      id: `res-25`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A three-tier application runs across two Availability Zones, but every private subnet routes outbound traffic to a single NAT gateway in AZ-A. When AZ-A fails, the instances in AZ-B stay healthy but cannot reach the internet. What should be changed?`,
      options: [
        `Replace the NAT gateway with a NAT instance in AZ-A.`,
        `Enable cross-zone load balancing on the NAT gateway.`,
        `Create a NAT gateway in each Availability Zone and route each private subnet to the NAT gateway in its own Availability Zone.`,
        `Attach an internet gateway directly to the private subnets.`
      ],
      correct: [2],
      explanation: `NAT gateways are regional resources but are deployed in a single AZ, so AZ-B needs its own NAT gateway and route. A NAT instance in AZ-A would remain a single point of failure, and an internet gateway cannot route private subnets to the internet without public IPs.`
    },
    {
      id: `res-26`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A team runs Amazon Aurora MySQL and must keep serving reads and fail over writes with minimal downtime if one Availability Zone is impaired. Which configuration meets the requirement?`,
      options: [
        `A single Aurora instance with automated backups`,
        `A single-AZ RDS for MySQL instance with a read replica in another Region`,
        `An EC2 MySQL server with EBS snapshots copied to another AZ`,
        `An Aurora cluster with the writer and at least one reader in different Availability Zones`
      ],
      correct: [3],
      explanation: `Aurora stores data across AZs and can fail over to a reader in another AZ. A standalone instance, a cross-Region replica, or an EC2 database does not provide that automatic in-Region failover.`
    },
    {
      id: `res-27`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `multi`,
      stem: `A company's VPC has two Availability Zones, but a single NAT gateway, one interface VPC endpoint, and the web Auto Scaling group all exist only in AZ-A. Which two changes remove these Availability Zone dependencies?`,
      options: [
        `Add a NAT gateway in AZ-B and route the AZ-B private subnets to it.`,
        `Replace the NAT gateway with a NAT instance in AZ-A.`,
        `Increase the Auto Scaling group's desired capacity in AZ-A.`,
        `Disable the interface endpoint and route all traffic through the internet.`,
        `Add an interface VPC endpoint in AZ-B so endpoint DNS answers remain usable if AZ-A fails.`
      ],
      correct: [0, 4],
      explanation: `Each AZ needs its own NAT gateway and interface endpoint network interfaces so that an AZ failure does not remove the only path. A NAT instance in the same AZ or more capacity in that AZ preserves the single point of failure.`
    },
    {
      id: `res-28`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A batch service on EC2 must copy in-progress output to Amazon S3 and drain connections before an Auto Scaling scale-in terminates an instance. The team needs to run custom cleanup code during termination. What should be configured?`,
      options: [
        `Instance scale-in protection`,
        `A spread placement group`,
        `A lifecycle hook for instance termination that invokes a Lambda function or sends a notification`,
        `Cross-zone load balancing`
      ],
      correct: [2],
      explanation: `An Auto Scaling lifecycle hook pauses termination so custom cleanup code can run and then signals the hook to continue. Scale-in protection prevents scale-in rather than performing cleanup.`
    },
    {
      id: `res-29`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A gaming backend accepts millions of persistent UDP sessions. Clients need fixed public IP addresses, TLS passthrough for TCP chat, and the ability to fail over between Availability Zones. Which load balancer should be used?`,
      options: [
        `Application Load Balancer with HTTP and WebSocket listeners`,
        `Network Load Balancer with TCP and UDP listeners`,
        `Gateway Load Balancer with GENEVE endpoints`,
        `Classic Load Balancer with HTTP listeners`
      ],
      correct: [1],
      explanation: `Network Load Balancer supports TCP and UDP, preserves static IP addresses, and can pass TLS through without terminating it. Application Load Balancer is HTTP/S only, and Gateway Load Balancer is for inline third-party appliances.`
    },
    {
      id: `res-30`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A Network Load Balancer has targets in two Availability Zones. Ten targets are healthy in AZ-A and two in AZ-B, and AZ-B receives far less than its share of new connections. The team wants each healthy target to receive a similar number of new connections. What should be enabled?`,
      options: [
        `Cross-zone load balancing`,
        `Connection draining`,
        `Proxy Protocol v2`,
        `Route 53 failover routing`
      ],
      correct: [0],
      explanation: `NLB cross-zone load balancing is disabled by default, so each AZ receives traffic only from its own targets. Enabling it lets the load balancer distribute new connections across healthy targets in all zones.`
    },
    {
      id: `res-31`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A deployment replaces web instances every evening. Users report failed requests during replacement, and logs show requests still running when instances are removed. Requests can take up to four minutes. What should be configured to reduce dropped requests?`,
      options: [
        `Shorten the health check interval to 5 seconds.`,
        `Disable cross-zone load balancing.`,
        `Change the Auto Scaling termination policy to OldestInstance.`,
        `Increase the target group deregistration delay to cover the longest request duration.`
      ],
      correct: [3],
      explanation: `The deregistration delay keeps a target in the draining state so in-flight requests can finish before the instance is removed. Health check timing and termination policy do not let active requests complete.`
    },
    {
      id: `res-32`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A web tier must scale from 10 to 100 instances within a few minutes during flash sales. Bootstrapping an instance takes eight minutes to install packages and warm caches. Which Auto Scaling feature keeps pre-initialized instances ready to be added quickly?`,
      options: [
        `Lifecycle hooks`,
        `Scheduled scaling only`,
        `Warm pools`,
        `Predictive scaling`
      ],
      correct: [2],
      explanation: `A warm pool keeps pre-initialized instances that can be moved into the Auto Scaling group quickly. Predictive scaling forecasts demand but does not pre-bootstrap instances.`
    },
    {
      id: `res-33`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `An Auto Scaling group uses a mixed instances policy with 70% Spot capacity. The team wants the group to replace Spot instances proactively after a Spot rebalance recommendation, before the instances are interrupted. Which setting should be enabled?`,
      options: [
        `Capacity Rebalance`,
        `A warm pool`,
        `Instance scale-in protection`,
        `A spread placement group`
      ],
      correct: [0],
      explanation: `Capacity Rebalance attempts to replace Spot instances when a rebalance recommendation or interruption notice arrives, reducing the chance of capacity loss. Instance scale-in protection and warm pools do not respond to Spot signals.`
    },
    {
      id: `res-34`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `An ECS service runs four tasks on a single container instance in one Availability Zone. The team wants the service to keep running if that host fails and to spread tasks across two Availability Zones. What should be changed?`,
      options: [
        `Increase the desired task count to eight on the same host.`,
        `Use a spread placement strategy across container instances and Availability Zones, and register instances or subnets in two AZs.`,
        `Move the tasks to AWS Batch.`,
        `Enable ECS Exec and restart the tasks.`
      ],
      correct: [1],
      explanation: `ECS spreads tasks when the placement strategy allows it and capacity exists in both AZs; an ECS service then replaces failed tasks. Running more tasks on one host or changing tooling does not remove the single host and AZ dependency.`
    },
    {
      id: `res-35`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `New instances in an Auto Scaling group take about four minutes to start the application, but the group terminates them after two minutes as unhealthy. Which setting should be adjusted?`,
      options: [
        `The load balancer idle timeout`,
        `The target group deregistration delay`,
        `The Auto Scaling group health check grace period`,
        `The instance scale-in protection setting`
      ],
      correct: [2],
      explanation: `The health check grace period gives new instances time to become healthy before Auto Scaling acts on failed health checks. Deregistration delay and idle timeout govern traffic draining and connection idle behavior, not startup.`
    },
    {
      id: `res-36`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `An Auto Scaling group is scaling in from six instances to four across three Availability Zones. The team wants the remaining instances balanced evenly across zones. What does the default termination policy do first?`,
      options: [
        `Terminates instances with the oldest launch template regardless of AZ.`,
        `Terminates instances in the Availability Zone with the most instances to rebalance across zones.`,
        `Terminates the most recently launched instances first.`,
        `Terminates instances that are closest to the next billing hour.`
      ],
      correct: [1],
      explanation: `The default termination policy first balances the group across Availability Zones, then prefers instances with older launch templates or configurations. Billing-hour alignment is not the first consideration.`
    },
    {
      id: `res-37`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A small cluster of seven memory-intensive instances must avoid correlated hardware failures and must all run in one Availability Zone. Which placement strategy should be used?`,
      options: [
        `Cluster placement group spanning three Availability Zones`,
        `Partition placement group with one partition`,
        `Partition placement groups across three Availability Zones`,
        `Spread placement group in one Availability Zone`
      ],
      correct: [3],
      explanation: `A spread placement group places each instance on separate hardware and supports up to seven instances per AZ, which fits the seven-instance requirement in one AZ. Cluster placement puts instances close together but does not avoid shared hardware failure, and partition is intended for large distributed workloads.`
    },
    {
      id: `res-38`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A single EC2 instance runs a legacy license server that cannot run in parallel. The company wants an automated response if the underlying host fails, with the same instance ID, private IP address, and attached EBS volumes restored. Which CloudWatch alarm action should be configured?`,
      options: [
        `Recover the instance`,
        `Stop the instance and start it in another Availability Zone`,
        `Terminate the instance and launch a replacement from an AMI`,
        `Add the instance to an Auto Scaling group`
      ],
      correct: [0],
      explanation: `The EC2 recover action moves an instance to new hardware and keeps its instance ID, private IP, and attached volumes. It addresses host failure, not an Availability Zone failure, which would require a different architecture.`
    },
    {
      id: `res-39`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `multi`,
      stem: `A startup has no operations staff and wants two AWS services that automatically replicate data across multiple Availability Zones without the team building or managing replicas. Which two services meet this requirement?`,
      options: [
        `Amazon EC2 with instance store volumes`,
        `Amazon DynamoDB`,
        `Amazon RDS Single-AZ`,
        `Amazon EBS gp3 volumes`,
        `Amazon S3 Standard`
      ],
      correct: [1, 4],
      explanation: `DynamoDB and S3 Standard replicate data across multiple AZs as managed regional services. Single-AZ RDS, an EC2 instance, and a single EBS volume stay in one AZ.`
    },
    {
      id: `res-40`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `multi`,
      stem: `A team is designing an Application Load Balancer for a web tier that must survive the loss of an Availability Zone. Which two configurations are required or recommended for that goal?`,
      options: [
        `Specify subnets in at least two Availability Zones for the load balancer.`,
        `Place the load balancer in one subnet and rely on Route 53 DNS failover.`,
        `Register healthy targets in both Availability Zones.`,
        `Register targets only in AZ-A.`,
        `Put a Gateway Load Balancer in front of the Application Load Balancer.`
      ],
      correct: [0, 2],
      explanation: `An ALB should be enabled in at least two AZs and have healthy targets in both so traffic can continue when one zone fails. A single subnet or targets in one AZ preserves the single point of failure.`
    },
    {
      id: `res-41`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `multi`,
      stem: `A campaign service stores sessions in a single ElastiCache for Redis node. The team wants sessions to survive an Availability Zone failure and an instance failure with minimal application changes. Which two actions are part of the recommended design?`,
      options: [
        `Create a Redis cluster with a primary and at least one replica in a different Availability Zone.`,
        `Use a Memcached cluster instead.`,
        `Disable Multi-AZ to keep writes on the primary.`,
        `Enable automatic failover for the cluster.`,
        `Store sessions in instance store on each web server.`
      ],
      correct: [0, 3],
      explanation: `A Redis replication group with a replica in another AZ and automatic failover can promote the replica if the primary fails. Memcached has no automatic failover, and instance-local sessions are lost with the instance.`
    },
    {
      id: `res-42`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `Linux web servers in two Availability Zones mount an Amazon EFS file system for shared uploads. During an AZ failure, the surviving servers lose access because the EFS mount target exists only in the failed AZ. What should be done?`,
      options: [
        `Enable EFS Provisioned Throughput.`,
        `Recreate the file system as a single-AZ EFS file system.`,
        `Create a mount target in each Availability Zone and have each instance use its local mount target.`,
        `Attach the EFS file system to EBS volumes in each AZ.`
      ],
      correct: [2],
      explanation: `Each EC2 instance connects to a mount target in its own AZ, so a mount target is needed in every AZ where clients run. Provisioned Throughput and single-AZ file systems do not add cross-AZ reachability.`
    },
    {
      id: `res-43`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A company must inspect all inbound and outbound traffic with a third-party firewall appliance fleet. The appliances must scale and remain available if an Availability Zone fails. Which load balancer design fits?`,
      options: [
        `An Application Load Balancer with host-based routing`,
        `A Network Load Balancer in front of a single firewall instance`,
        `A Classic Load Balancer with sticky sessions`,
        `A Gateway Load Balancer with endpoints in multiple Availability Zones and appliance targets in each zone`
      ],
      correct: [3],
      explanation: `Gateway Load Balancer is designed for inline third-party appliances and distributes traffic across endpoints and targets in multiple AZs. ALB and NLB are application or transport load balancers, and a single appliance is a single point of failure.`
    },
    {
      id: `res-44`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `An ALB keeps web requests open while a backend generates a report, but connections close after 60 seconds of inactivity. Which setting should be increased?`,
      options: [
        `Target group deregistration delay`,
        `Load balancer idle timeout`,
        `Health check timeout`,
        `Backend keep-alive timeout`
      ],
      correct: [1],
      explanation: `The ALB idle timeout controls how long an idle connection stays open, with a default of 60 seconds. Deregistration delay only affects target removal, and health check timeout affects health checks.`
    },
    {
      id: `res-45`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `An Auto Scaling group scales in while long analysis jobs are still running on some instances, and the jobs are lost. The team wants instances running jobs to be excluded from scale-in automatically and released when the job finishes. What should be done?`,
      options: [
        `Turn off target tracking and use scheduled scaling.`,
        `Increase the group's minimum capacity permanently.`,
        `Enable instance scale-in protection while the job runs and remove it when the job completes.`,
        `Place the instances in a spread placement group.`
      ],
      correct: [2],
      explanation: `Instance scale-in protection prevents Auto Scaling from selecting an instance for scale-in until the protection is removed. A lifecycle hook can pause termination, but the requirement here is to keep the instance from being selected in the first place.`
    },
    {
      id: `res-46`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `A company wants its RDS for MySQL database to fail over quickly and also wants two readable standbys to serve reporting queries. Which deployment option should it choose?`,
      options: [
        `An RDS Multi-AZ DB cluster`,
        `An RDS Single-AZ instance with a read replica`,
        `An RDS Multi-AZ DB instance`,
        `An Aurora Serverless v2 cluster with one writer and no readers`
      ],
      correct: [0],
      explanation: `An RDS Multi-AZ DB cluster has a writer and two readable standby instances in different AZs, with faster failover than a Multi-AZ DB instance. A Multi-AZ DB instance has one non-readable standby, and Single-AZ has no automatic failover.`
    },
    {
      id: `res-47`,
      domain: `resilience`,
      topic: `res-ha`,
      type: `single`,
      stem: `After an RDS Multi-AZ failover, an application using thousands of pooled connections takes several minutes to reconnect and the database is overloaded. The team wants a managed service that keeps connections alive across failover and reduces reconnection storms. Which service should be added?`,
      options: [
        `Amazon ElastiCache`,
        `AWS Database Migration Service`,
        `Route 53 failover routing`,
        `Amazon RDS Proxy`
      ],
      correct: [3],
      explanation: `RDS Proxy pools and multiplexes connections and can keep client connections while it reconnects to the new primary after failover. ElastiCache is a cache, DMS is for migration, and DNS failover does not pool database connections.`
    },
    // ──────────────────────────── Disaster recovery ────────────────────────────
    {
      id: `res-48`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A startup keeps only encrypted backups in a second Region and, after a disaster, rebuilds its infrastructure from AWS CloudFormation templates before restoring the data. Which disaster recovery strategy is this?`,
      options: [
        `Backup and restore`,
        `Warm standby`,
        `Active-active`,
        `Pilot light`
      ],
      correct: [0],
      explanation: `Backup and restore keeps backups in the recovery site and creates the infrastructure only during recovery. Warm standby and pilot light keep some compute running in the recovery Region.`
    },
    {
      id: `res-49`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A company must retain RDS for PostgreSQL automated backups for 30 days and keep copies in a second Region for regulatory reasons. The database team does not want to run a replica. What should be configured?`,
      options: [
        `Enable cross-Region automated backup replication for the DB instance.`,
        `Enable S3 Cross-Region Replication on the RDS backup bucket.`,
        `Create a cross-Region read replica and stop it.`,
        `Increase the RDS backup retention period beyond 35 days.`
      ],
      correct: [0],
      explanation: `RDS can replicate automated backups to another Region, where they can be restored if needed. S3 CRR does not apply to RDS-managed backups, and RDS automated backup retention is capped at 35 days.`
    },
    {
      id: `res-50`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `Auditors require that AWS Backup recovery points be immutable and that no administrator, including the backup administrator, can delete them for seven years. Which AWS Backup feature should be used?`,
      options: [
        `A lifecycle policy that transitions recovery points to cold storage`,
        `AWS Backup Audit Manager`,
        `A backup plan with a 35-day retention`,
        `AWS Backup Vault Lock in compliance mode`
      ],
      correct: [3],
      explanation: `Vault Lock in compliance mode enforces a write-once retention policy that even the account root cannot override during the retention period. Audit Manager reports on backup compliance but does not make recovery points immutable.`
    },
    {
      id: `res-51`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `multi`,
      stem: `A company must protect its AWS Backup recovery points from deletion by malicious administrators and keep them available if the primary Region is lost. Which two measures should be used?`,
      options: [
        `Enable Vault Lock in compliance mode on the backup vault.`,
        `Reduce the backup retention period to 7 days.`,
        `Copy recovery points to a backup vault in another Region.`,
        `Store backups on a single EBS volume in one Availability Zone.`,
        `Disable encryption so restores are faster.`
      ],
      correct: [0, 2],
      explanation: `Vault Lock makes recovery points immutable for the retention period, and cross-Region copy provides a copy that survives loss of the primary Region. Shorter retention, single-AZ storage, and disabled encryption weaken protection.`
    },
    {
      id: `res-52`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A manufacturer runs VMware vSphere workloads in a data center and wants continuous replication to AWS with automated launch of EC2-based copy servers for disaster recovery, without rewriting the applications. Which service should be used?`,
      options: [
        `AWS DataSync`,
        `AWS Storage Gateway`,
        `AWS Elastic Disaster Recovery`,
        `AWS Application Migration Service`
      ],
      correct: [2],
      explanation: `AWS Elastic Disaster Recovery continuously replicates on-premises servers and can launch recovery instances on AWS. Application Migration Service is for migrating workloads, and DataSync and Storage Gateway move or expose data rather than replicate whole servers for DR.`
    },
    {
      id: `res-53`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `An application's EC2 volumes are encrypted with an AWS KMS key in eu-west-1. To recover in us-east-1, the team copies EBS snapshots there. What must be used for the copied snapshots in the destination Region?`,
      options: [
        `The original KMS key ARN from eu-west-1`,
        `A KMS key in us-east-1 or a KMS multi-Region key`,
        `No key, because snapshots are encrypted automatically`,
        `An S3 bucket key`
      ],
      correct: [1],
      explanation: `KMS keys are Regional, so the copied snapshot must be encrypted with a key in the destination Region or with a multi-Region key. The source Region key cannot be used directly in us-east-1.`
    },
    {
      id: `res-54`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A broker-dealer requires that at least 99.99% of objects replicate from its primary bucket to a DR bucket within 15 minutes, and it needs metrics and notifications to verify replication progress. Which S3 feature should be enabled?`,
      options: [
        `S3 Transfer Acceleration`,
        `S3 Intelligent-Tiering`,
        `Same-Region Replication with a 15-minute latency objective`,
        `S3 Replication Time Control`
      ],
      correct: [3],
      explanation: `S3 Replication Time Control provides a 15-minute replication SLA for 99.99% of objects, along with replication metrics and notifications. Transfer Acceleration and Intelligent-Tiering do not control replication timing.`
    },
    {
      id: `res-55`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A DynamoDB table is corrupted by a bad deployment, and the team must restore it to a state from 18 hours ago. The table has no on-demand backups. What should have been enabled?`,
      options: [
        `Point-in-time recovery`,
        `DynamoDB Accelerator`,
        `DynamoDB Streams with 24-hour retention`,
        `A global secondary index`
      ],
      correct: [0],
      explanation: `DynamoDB point-in-time recovery keeps continuous backups for 35 days and can restore to any point within that window. Streams record changes but are not a restore mechanism, and DAX and GSIs do not provide backups.`
    },
    {
      id: `res-56`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A healthcare company must retain RDS for SQL Server backups for seven years. RDS automated backup retention is limited to 35 days. What is the most appropriate approach?`,
      options: [
        `Set automated backup retention to 2555 days.`,
        `Keep one read replica for seven years.`,
        `Use AWS Backup to create a long-term backup plan and retain recovery points for seven years.`,
        `Take one manual snapshot and assume it is never deleted.`
      ],
      correct: [2],
      explanation: `AWS Backup can retain RDS recovery points for years and copies them according to a backup plan. RDS automated backups cannot be retained beyond 35 days, and a read replica or unreplicated manual snapshot is not a long-term backup strategy.`
    },
    {
      id: `res-57`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A company enables S3 Cross-Region Replication for a bucket that already contains 80 TB of objects. A week later, the DR bucket contains only newly uploaded objects. Why, and what should be done?`,
      options: [
        `Versioning is disabled; enable it.`,
        `Replication rules apply only to new objects; use S3 Batch Replication to copy the existing objects.`,
        `S3 CRR is asynchronous and will eventually copy all objects.`,
        `The objects are too large; use S3 Transfer Acceleration.`
      ],
      correct: [1],
      explanation: `CRR begins replicating objects created after the rule is enabled; existing objects need S3 Batch Replication. Versioning is already required for CRR, and Transfer Acceleration does not copy objects between buckets.`
    },
    {
      id: `res-58`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `multi`,
      stem: `A company plans to use an RDS for PostgreSQL read replica in another Region as part of its DR strategy. Which two statements describe this setup?`,
      options: [
        `Replication is synchronous.`,
        `The replica can be promoted to become a standalone primary DB instance.`,
        `Replication is asynchronous and may lag behind the primary.`,
        `The replica automatically takes over through the existing Multi-AZ endpoint.`,
        `The replica cannot be used for reads until it is promoted.`
      ],
      correct: [1, 2],
      explanation: `A cross-Region read replica uses asynchronous replication and can be promoted to a standalone database during disaster recovery. Promotion is a deliberate action, not an automatic Multi-AZ failover, and the replica can serve reads before promotion.`
    },
    {
      id: `res-59`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A developer accidentally deletes rows from an Aurora MySQL cluster. The team must rewind the cluster to a point 10 minutes earlier without restoring a new cluster. Which feature should be used?`,
      options: [
        `Aurora Global Database`,
        `Aurora cloning`,
        `Aurora Backtrack`,
        `RDS automated backup retention`
      ],
      correct: [2],
      explanation: `Aurora Backtrack rewinds an Aurora MySQL cluster to an earlier point in time in place. Global Database is for cross-Region replication, cloning is copy-on-write for new clusters, and automated backups restore to a new cluster.`
    },
    {
      id: `res-60`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A company deploys containers from Amazon ECR in its primary Region and must be able to run the same images in a DR Region if the primary fails. Which approach should be used?`,
      options: [
        `Copy images by pulling and pushing them from a custom script during failover only.`,
        `Configure ECR cross-Region replication to the DR Region.`,
        `Enable ECR image scanning in the primary Region.`,
        `Use ECR lifecycle policies to retain images.`
      ],
      correct: [1],
      explanation: `ECR replication automatically copies images to repositories in the DR Region so they are available before failover. Scanning and lifecycle policies manage image security and retention but do not replicate images.`
    },
    {
      id: `res-61`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `An administrator accidentally deletes an EBS snapshot needed for disaster recovery. The company wants a grace period during which deleted snapshots or AMIs can be recovered. Which feature should be enabled?`,
      options: [
        `AWS Backup Vault Lock`,
        `EBS snapshot archiving`,
        `S3 Versioning`,
        `EBS Recycle Bin`
      ],
      correct: [3],
      explanation: `The EBS Recycle Bin retains deleted snapshots and AMIs for a configured period so they can be restored. Vault Lock applies to AWS Backup recovery points, and archiving changes storage cost rather than protecting against deletion.`
    },
    {
      id: `res-62`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A company keeps EBS snapshots for 90 days for DR, but snapshots older than 30 days are rarely restored and are expensive to store. Which EBS feature can reduce the cost of these long-term snapshots?`,
      options: [
        `EBS Snapshot Archive`,
        `EBS Provisioned IOPS`,
        `EBS Multi-Attach`,
        `EBS Recycle Bin`
      ],
      correct: [0],
      explanation: `EBS Snapshot Archive moves snapshots to a lower-cost archival tier, though restores take longer. Recycle Bin protects deleted snapshots, and the other options affect performance or attachment, not snapshot storage cost.`
    },
    {
      id: `res-63`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A media company stores shared assets on Amazon EFS and needs scheduled backups with 90-day retention and the ability to restore a file system. Which approach should be used?`,
      options: [
        `Enable EFS replication to another Region.`,
        `Configure an AWS Backup backup plan for the EFS file system.`,
        `Use S3 lifecycle policies on the file system.`,
        `Take EBS snapshots of the underlying volumes.`
      ],
      correct: [1],
      explanation: `AWS Backup supports EFS file systems with scheduled backup plans and retention. EFS replication creates a replica for DR but is not a scheduled backup with retention, and EBS snapshots do not back up EFS.`
    },
    {
      id: `res-64`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A company needs scheduled backups of a DynamoDB table that are retained for seven years and copied to a second Region. Which AWS solution should be used?`,
      options: [
        `DynamoDB point-in-time recovery only`,
        `DynamoDB Streams with a Lambda consumer`,
        `AWS Backup with a backup plan, lifecycle retention, and cross-Region copy`,
        `DynamoDB global tables`
      ],
      correct: [2],
      explanation: `AWS Backup supports DynamoDB backups, long retention through backup plans, and cross-Region copies. Point-in-time recovery is limited to 35 days, and global tables replicate data but do not provide retained backups.`
    },
    {
      id: `res-65`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `multi`,
      stem: `A company runs an EC2-based application with an RDS database in one Region and wants to recover it in a second Region. Which two actions should be part of the DR design?`,
      options: [
        `Rely on S3 Cross-Region Replication to copy EBS volumes.`,
        `Rely on the RDS Multi-AZ standby in the primary Region.`,
        `Copy the required AMIs and EBS snapshots to the DR Region.`,
        `Create a Route 53 health check only.`,
        `Enable cross-Region automated backup replication or a cross-Region read replica for RDS.`
      ],
      correct: [2, 4],
      explanation: `Recovery in another Region requires the compute images and data to exist there: copy AMIs and snapshots and replicate RDS backups or replicas. S3 CRR does not copy EBS volumes, and a primary-Region Multi-AZ standby does not survive a Regional failure.`
    },
    {
      id: `res-66`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `S3 Cross-Region Replication of objects encrypted with SSE-KMS fails. The source and destination buckets are in different Regions. What must be configured for replication to work?`,
      options: [
        `Disable versioning on the destination bucket.`,
        `Give the replication role permission to decrypt with the source KMS key and encrypt with a KMS key in the destination Region, and allow those permissions in the key policies.`,
        `Use S3-managed keys, because SSE-KMS objects cannot be replicated.`,
        `Enable S3 Transfer Acceleration.`
      ],
      correct: [1],
      explanation: `Replicating SSE-KMS objects requires permissions to use the source key for decryption and a destination-Region KMS key for encryption. The replication role and both key policies must allow the operation.`
    },
    {
      id: `res-67`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A security team wants backups of a production account to remain recoverable even if the production account is compromised and its administrators delete everything. Which AWS Backup configuration is most appropriate?`,
      options: [
        `Copy recovery points to a backup vault in a separate, tightly controlled AWS account.`,
        `Store backups only in the production account with Vault Lock.`,
        `Enable only RDS automated backups with 35-day retention.`,
        `Use S3 Cross-Region Replication within the production account.`
      ],
      correct: [0],
      explanation: `Cross-account backup places recovery points in an account that production administrators cannot control, so compromise of the production account does not remove them. Vault Lock in the same account helps against deletion but not against account compromise.`
    },
    {
      id: `res-68`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A company encrypts data in its primary Region with AWS KMS and wants to copy encrypted backups to a DR Region without re-encrypting the data. Which KMS feature should be used?`,
      options: [
        `A KMS custom key store backed by CloudHSM`,
        `An S3 bucket key`,
        `KMS multi-Region keys`,
        `An asymmetric KMS key`
      ],
      correct: [2],
      explanation: `KMS multi-Region keys share key material across Regions, so ciphertext can be decrypted in the DR Region. Standard KMS keys are Regional and would require re-encryption.`
    },
    {
      id: `res-69`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `multi`,
      stem: `A company is choosing a disaster recovery approach for an application with an RPO of one hour and an RTO of 24 hours and wants the lowest ongoing cost. Which two statements describe a backup-and-restore strategy that fits?`,
      options: [
        `It requires a continuously running scaled-down copy of the application in the DR Region.`,
        `Backups are copied to the DR Region, and infrastructure is recreated only when recovery is needed.`,
        `It typically has a higher RTO than a warm standby strategy.`,
        `It replicates every write synchronously to the DR Region.`,
        `It provides a recovery time measured in seconds.`
      ],
      correct: [1, 2],
      explanation: `Backup and restore has the lowest ongoing cost because only backups are stored in the DR Region; capacity is created during recovery, which usually means a longer RTO. Warm standby keeps a running copy and has a shorter RTO.`
    },
    {
      id: `res-70`,
      domain: `resilience`,
      topic: `res-dr`,
      type: `single`,
      stem: `A company runs Amazon Redshift and needs nightly snapshots copied to a DR Region for recovery. Which feature should be enabled?`,
      options: [
        `S3 Cross-Region Replication`,
        `Redshift Spectrum`,
        `Redshift concurrency scaling`,
        `Cross-Region snapshot copy for Redshift`
      ],
      correct: [3],
      explanation: `Redshift can automatically copy automated or manual snapshots to another Region. S3 CRR does not copy Redshift snapshots, and Spectrum and concurrency scaling are query and performance features.`
    },
    // ──────────────────────────── Messaging and loose coupling ────────────────────────────
    {
      id: `res-71`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A worker receives an SQS message, processes it for 10 minutes, and then deletes it. The queue's visibility timeout is 30 seconds, so other workers receive duplicates while the first worker is still processing. What should be adjusted?`,
      options: [
        `Add a dead-letter queue.`,
        `Enable long polling.`,
        `Use a delay queue.`,
        `Increase the visibility timeout to longer than the processing time.`
      ],
      correct: [3],
      explanation: `The visibility timeout hides a received message from other consumers. Setting it longer than the maximum processing time prevents other workers from receiving the message before the first consumer deletes it.`
    },
    {
      id: `res-72`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `Consumers poll an SQS queue 20 times per second and receive mostly empty responses, which adds request costs and load. The application can tolerate up to 20 seconds of wait for new messages. What should be enabled?`,
      options: [
        `A larger visibility timeout`,
        `Long polling`,
        `A dead-letter queue`,
        `A larger maximum batch size`
      ],
      correct: [1],
      explanation: `Long polling keeps the ReceiveMessage request open until a message arrives or the wait time expires, reducing empty responses and cost. Batch size and visibility timeout do not address empty polls.`
    },
    {
      id: `res-73`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A poison message causes repeated processing failures in an SQS queue. The team wants failed messages isolated after three receives and later reprocessed in bulk after a code fix. What should be configured?`,
      options: [
        `A dead-letter queue with maxReceiveCount set to 3, plus a redrive job to move messages back after the fix.`,
        `A visibility timeout of 12 hours.`,
        `Long polling with a 20-second wait.`,
        `A FIFO queue with content-based deduplication.`
      ],
      correct: [0],
      explanation: `maxReceiveCount moves a message to the DLQ after the configured number of unsuccessful receives, and the DLQ redrive feature can move messages back. Visibility timeout, polling, and deduplication do not isolate poison messages.`
    },
    {
      id: `res-74`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `multi`,
      stem: `A company needs ordered fan-out of events to several FIFO SQS queues, with duplicate messages suppressed. Which two requirements must the design satisfy?`,
      options: [
        `Use an SNS FIFO topic.`,
        `Use SNS Standard topics and rely on each SQS queue for ordering.`,
        `Subscribe FIFO SQS queues to the topic.`,
        `Publish without a message group ID.`,
        `Disable deduplication on all queues.`
      ],
      correct: [0, 2],
      explanation: `An SNS FIFO topic can deliver to FIFO SQS queues while preserving order within a message group and suppressing duplicates. Standard topics do not preserve FIFO ordering end to end.`
    },
    {
      id: `res-75`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `One SNS topic publishes order events that are consumed by 40 SQS queues. Each queue should receive only its own event type to reduce processing and cost. What should be configured on the subscriptions?`,
      options: [
        `Raw message delivery`,
        `A larger visibility timeout`,
        `A filter policy`,
        `A dead-letter queue`
      ],
      correct: [2],
      explanation: `A subscription filter policy evaluates message attributes and delivers only matching messages to each queue. Raw message delivery only changes the message format, and DLQs handle failures.`
    },
    {
      id: `res-76`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A downstream service expects the original JSON payload from SNS without the SNS envelope metadata. The service cannot be changed to parse the envelope. What should be enabled on the subscription?`,
      options: [
        `An SNS FIFO topic`,
        `A message filter policy`,
        `Server-side encryption`,
        `Raw message delivery`
      ],
      correct: [3],
      explanation: `Raw message delivery sends the message payload directly to the endpoint without SNS metadata. Filter policies select messages, and FIFO changes ordering behavior.`
    },
    {
      id: `res-77`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A consumer silently dropped events for six hours because of a bug. The bug is fixed, and the team wants to reprocess the events from that period. Which EventBridge feature should be configured?`,
      options: [
        `An event bus with a shorter retention period`,
        `A dead-letter queue`,
        `An archive and replay of the event bus`,
        `An API destination`
      ],
      correct: [2],
      explanation: `EventBridge archives retain events on an event bus and allow replay to targets. A DLQ captures delivery failures but does not keep a replayable history for a bug fix.`
    },
    {
      id: `res-78`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A team wants to connect a DynamoDB stream to an SQS queue with filtering and a Lambda enrichment step, without writing custom consumers or a Step Functions workflow. Which service fits?`,
      options: [
        `Amazon SNS`,
        `Amazon EventBridge Pipes`,
        `Amazon Kinesis Data Firehose`,
        `Amazon MQ`
      ],
      correct: [1],
      explanation: `EventBridge Pipes provides point-to-point integrations from a source such as DynamoDB Streams to a target, with optional filtering and enrichment. SNS is pub/sub, Firehose delivers streaming data to storage or analytics, and MQ is a message broker.`
    },
    {
      id: `res-79`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A high-volume event-processing workflow finishes in under five minutes per execution and can tolerate at-least-once processing. The team wants the lowest-cost Step Functions workflow type. Which type should be used?`,
      options: [
        `Standard workflow`,
        `A Map state in a Standard workflow`,
        `A Wait state in a Standard workflow`,
        `Express workflow`
      ],
      correct: [3],
      explanation: `Express workflows are designed for high-volume, short-duration work at lower cost but support at-least-once execution. Standard workflows run up to one year and provide exactly-once execution semantics.`
    },
    {
      id: `res-80`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A claims workflow must wait up to three days for a human to approve a case without polling. Which Step Functions integration pattern should be used?`,
      options: [
        `A Wait state that polls a Lambda function`,
        `A callback task token pattern that resumes the workflow when the approver responds`,
        `A Parallel state with an approval branch`,
        `A Map state over approvers`
      ],
      correct: [1],
      explanation: `Step Functions can pause a task and wait for a task token to be returned, which enables human approval without polling. A Wait state only delays; it does not register an external response.`
    },
    {
      id: `res-81`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A workflow step calls an external API that intermittently returns throttling errors. The team wants automatic retries with backoff and a notification after three failed attempts. Which Step Functions feature should be used?`,
      options: [
        `Retry and Catch with a backoff rate on the task`,
        `A Map state`,
        `A Parallel state`,
        `A Choice state`
      ],
      correct: [0],
      explanation: `Step Functions Retry handles transient errors with backoff, and Catch routes to a fallback such as a notification after retries are exhausted. Map, Parallel, and Choice control flow but do not handle transient failures.`
    },
    {
      id: `res-82`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A company is migrating a JMS application from on-premises RabbitMQ and wants to keep using AMQP and JMS APIs with minimal code changes. Which AWS service should it use?`,
      options: [
        `Amazon MQ`,
        `Amazon SNS`,
        `Amazon SQS`,
        `Amazon Kinesis Data Streams`
      ],
      correct: [0],
      explanation: `Amazon MQ is a managed message broker for ActiveMQ and RabbitMQ that supports JMS and AMQP. SQS and SNS use AWS-specific APIs, and Kinesis is a streaming service rather than a message broker.`
    },
    {
      id: `res-83`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A data platform needs Apache Kafka APIs, topic partitioning, durable log retention, and multiple independent consumers, but does not want to operate Kafka brokers. Which service should be used?`,
      options: [
        `Amazon Kinesis Data Firehose`,
        `Amazon SQS`,
        `Amazon MQ for RabbitMQ`,
        `Amazon Managed Streaming for Apache Kafka`
      ],
      correct: [3],
      explanation: `Amazon MSK provides managed Apache Kafka with Kafka APIs, topics, partitions, and replayable retention. Firehose is for delivery, SQS is a queue, and MQ for RabbitMQ is not Kafka-compatible.`
    },
    {
      id: `res-84`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `An analytics platform ingests clickstream events and needs three independent applications to process the same events in near real time, with the ability to reprocess up to 24 hours of data. Which service should be used?`,
      options: [
        `Amazon SQS Standard`,
        `Amazon Kinesis Data Streams`,
        `Amazon SNS`,
        `Amazon Simple Email Service`
      ],
      correct: [1],
      explanation: `Kinesis Data Streams retains records and allows multiple consumers to read the same stream independently, with replay. SQS gives each message to one consumer, SNS is fan-out messaging without a replayable stream, and SES is email.`
    },
    {
      id: `res-85`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A company wants to deliver application logs to Amazon S3 and OpenSearch without writing consumers, with optional Lambda transformation and near-real-time buffering. Which service should be used?`,
      options: [
        `Amazon Data Firehose`,
        `Amazon Kinesis Data Streams`,
        `Amazon EventBridge Pipes`,
        `Amazon MSK`
      ],
      correct: [0],
      explanation: `Amazon Data Firehose (Kinesis Data Firehose) is a managed delivery stream that buffers, optionally transforms, and loads data into destinations such as S3 and OpenSearch. Kinesis Data Streams requires consumers, and Pipes connects sources to targets rather than managing delivery to analytics stores.`
    },
    {
      id: `res-86`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `Several consumers read the same Kinesis data stream and are throttled by the shared read capacity of the shards. The team wants each consumer to receive dedicated read bandwidth. What should be enabled?`,
      options: [
        `Kinesis Data Firehose`,
        `A larger shard count only`,
        `Enhanced fan-out with registered consumers`,
        `SQS long polling`
      ],
      correct: [2],
      explanation: `Enhanced fan-out gives each registered consumer a dedicated 2 MiB/s read throughput per shard through a push-based connection. Adding shards increases total capacity but does not give each consumer dedicated bandwidth.`
    },
    {
      id: `res-87`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `A service must send a 1.5 MiB JSON payload through SQS. The maximum SQS message payload is 1 MiB. Which approach should be used?`,
      options: [
        `Use a FIFO queue, which supports larger messages.`,
        `Enable SNS raw message delivery.`,
        `Send the payload as multiple messages with no correlation.`,
        `Store the payload in S3 and send a message containing a reference, using the SQS Extended Client Library.`
      ],
      correct: [3],
      explanation: `The SQS Extended Client Library stores the payload in S3 and sends a reference through SQS, supporting payloads up to 2 GB. FIFO does not raise the message size limit, and raw delivery applies to SNS.`
    },
    {
      id: `res-88`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `single`,
      stem: `After a customer signs up, the system should send a welcome email 10 minutes later. The producer should not have to manage a delayed send, and the message should be hidden from consumers until then. Which SQS feature should be used?`,
      options: [
        `A visibility timeout of 10 minutes set by the consumer`,
        `A delay queue with a 10-minute delivery delay`,
        `Long polling with a 10-second wait`,
        `A dead-letter queue with a redrive policy`
      ],
      correct: [1],
      explanation: `A delay queue postpones delivery of new messages by up to 15 minutes. Visibility timeout is set when a consumer receives a message, and long polling waits for available messages.`
    },
    {
      id: `res-89`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `multi`,
      stem: `A team uses EventBridge to route order events. It needs to replay past events after a consumer bug and capture events that a rule target cannot process. Which two features should it configure?`,
      options: [
        `A longer SQS visibility timeout.`,
        `An archive with event replay.`,
        `A dead-letter queue on the rule target.`,
        `Kinesis enhanced fan-out.`,
        `SNS raw message delivery.`
      ],
      correct: [1, 2],
      explanation: `EventBridge archives retain events for replay, and a dead-letter queue on a rule target captures delivery failures. Visibility timeout, enhanced fan-out, and raw delivery apply to other services.`
    },
    {
      id: `res-90`,
      domain: `resilience`,
      topic: `res-messaging`,
      type: `multi`,
      stem: `A Lambda function consumes a Standard SQS queue. A batch fails because one record is malformed, and the team wants only failed records retried and ultimately isolated. Which two features should be used?`,
      options: [
        `Set the visibility timeout to zero so failed messages return immediately.`,
        `Increase the function memory to avoid failures.`,
        `Return a partial batch response that identifies failed records.`,
        `Delete the entire batch when one record fails.`,
        `Configure redrive to a dead-letter queue after a maximum receive count.`
      ],
      correct: [2, 4],
      explanation: `Lambda partial batch responses, using ReportBatchItemFailures, let only failed records become visible again. A DLQ with a redrive policy isolates records that keep failing after the maximum receive count.`
    },
    // ──────────────────────────── Caching, state and proxies ────────────────────────────
    {
      id: `res-91`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `An ElastiCache for Redis replication group in cluster mode disabled has one primary and three read replicas. The application must spread read connections across the replicas without hard-coding individual node endpoints. Which endpoint should it use?`,
      options: [
        `The primary endpoint`,
        `The reader endpoint`,
        `The configuration endpoint`,
        `A separate node endpoint for each replica`
      ],
      correct: [1],
      explanation: `The reader endpoint distributes read connections across the replicas. The primary endpoint handles writes, the configuration endpoint is used by cluster-mode clients, and hard-coding node endpoints does not balance connections.`
    },
    {
      id: `res-92`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A company has unpredictable cache traffic and does not want to choose node sizes, manage shards, or provision capacity. It needs a Redis-compatible cache that scales automatically. Which ElastiCache option fits?`,
      options: [
        `A cluster-mode-disabled Redis replication group`,
        `ElastiCache Serverless`,
        `A Memcached cluster with Auto Discovery`,
        `A single Redis node with reserved capacity`
      ],
      correct: [1],
      explanation: `ElastiCache Serverless automatically scales capacity and handles node and shard management for Redis or Valkey workloads. Provisioned clusters require choosing node types and managing capacity.`
    },
    {
      id: `res-93`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `An API must enforce a limit of 100 requests per minute per customer across a fleet of servers. Which caching design is best?`,
      options: [
        `An in-memory counter on each web server`,
        `A local disk file on each web server`,
        `An S3 object overwritten on each request`,
        `Atomic counters in ElastiCache for Redis with a one-minute TTL`
      ],
      correct: [3],
      explanation: `A shared Redis store with atomic increments and TTL gives all servers a consistent per-customer counter. Server-local counters are not coordinated across the fleet.`
    },
    {
      id: `res-94`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A product catalog is read heavily, and price updates must be reflected in the cache immediately. The team wants the cache updated whenever the database is written. Which caching pattern should be used?`,
      options: [
        `Write-through caching`,
        `Lazy loading with a 24-hour TTL`,
        `A read-through cache with no writes`,
        `A client-side cache only`
      ],
      correct: [0],
      explanation: `Write-through updates the cache as part of the write, keeping cache data current. Lazy loading with a long TTL can serve stale prices until the entry expires.`
    },
    {
      id: `res-95`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `multi`,
      stem: `A team is evaluating Amazon DynamoDB Accelerator (DAX) for a read-heavy DynamoDB table. Which two characteristics should it consider?`,
      options: [
        `DAX is a durable replacement for DynamoDB tables.`,
        `DAX is a write-through cache and is API-compatible with existing DynamoDB calls.`,
        `DAX supports relational SQL queries.`,
        `DAX provides microsecond read latency for eventually consistent reads, while strongly consistent reads bypass the cache.`,
        `DAX runs in a single Availability Zone only.`
      ],
      correct: [1, 3],
      explanation: `DAX sits in front of DynamoDB as a write-through, DynamoDB-compatible cache and serves eventually consistent reads from memory; strongly consistent reads go to DynamoDB. It is not a durable database and can be deployed across AZs.`
    },
    {
      id: `res-96`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A team migrated its REST API to an API Gateway HTTP API to reduce cost, but the API now needs response caching at the gateway. What is the most appropriate change?`,
      options: [
        `Enable the cache on the HTTP API stage.`,
        `Add an SQS queue in front of the API.`,
        `Use a CloudFront distribution or a REST API with caching.`,
        `Enable API Gateway usage plans.`
      ],
      correct: [2],
      explanation: `API Gateway HTTP APIs do not support built-in response caching; use a REST API with cache enabled or a caching layer such as CloudFront. Usage plans and SQS do not provide HTTP response caching.`
    },
    {
      id: `res-97`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A CloudFront distribution's cache hit ratio is low because requests include many tracking query-string parameters that do not change the content. The content varies only by a product ID parameter. What should be configured?`,
      options: [
        `Forward all query strings in the cache key.`,
        `Configure a cache policy that includes only the product ID query string in the cache key.`,
        `Disable caching for all requests.`,
        `Enable origin shield only.`
      ],
      correct: [1],
      explanation: `A cache policy controls which query strings are part of the cache key, so limiting the key to the product ID lets requests with different tracking parameters share cached content. Forwarding all query strings or disabling caching would lower the hit ratio further.`
    },
    {
      id: `res-98`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A CloudFront distribution serves static assets from S3 under /assets, but the application sends session cookies on every request. The team wants to cache those assets for all users without affecting the dynamic site. Which change should be made?`,
      options: [
        `Set the default TTL to zero`,
        `Enable Origin Shield`,
        `Create a cache behavior for /assets that does not forward cookies`,
        `Use signed cookies for every request`
      ],
      correct: [2],
      explanation: `A separate cache behavior for /assets with a cache policy that does not forward cookies lets CloudFront share one cached copy. Forwarding session cookies fragments the cache; Origin Shield and signed cookies do not fix cache-key variation.`
    },
    {
      id: `res-99`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `Static assets are cached at CloudFront for a year. After each release the team must make new HTML reference the updated CSS and JavaScript files. What change avoids repeated cache invalidations?`,
      options: [
        `Set the default TTL to zero.`,
        `Add all query strings to the cache key.`,
        `Include a content version in the file names and update the references in the HTML.`,
        `Disable compression.`
      ],
      correct: [2],
      explanation: `Versioned file names create new cache keys, so clients fetch the new assets without invalidating old ones. CloudFront invalidations work but are unnecessary and can be costly at scale.`
    },
    {
      id: `res-100`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A REST API receives many identical GET requests for a catalog that changes infrequently. The team wants to cache responses at the API Gateway stage. Which feature should be configured?`,
      options: [
        `Usage plans`,
        `API keys only`,
        `Lambda authorizers`,
        `API Gateway stage caching with a cache TTL`
      ],
      correct: [3],
      explanation: `API Gateway REST APIs support stage-level response caching with a configurable TTL. Usage plans, API keys, and authorizers control access, not response caching.`
    },
    {
      id: `res-101`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A product page service uses cache-aside caching. When the cache misses, it reads from the database and populates the cache. Which setting controls how long stale data may be served without a database write?`,
      options: [
        `The item TTL`,
        `The cache node size`,
        `The database connection pool size`,
        `The load balancer idle timeout`
      ],
      correct: [0],
      explanation: `With cache-aside, a TTL on cached entries bounds how long stale data can be served. Node size, connection pool size, and idle timeout do not control cache freshness.`
    },
    {
      id: `res-102`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `multi`,
      stem: `A Redis workload must store more data than a single node can hold and support higher write throughput. Which two actions are part of the appropriate ElastiCache design?`,
      options: [
        `Enable cluster mode to shard data across multiple shards.`,
        `Use a single node with the largest available instance type.`,
        `Add read replicas to the shards for availability and read scaling.`,
        `Switch to Memcached because it replicates data across Availability Zones.`,
        `Disable Multi-AZ to reduce failover overhead.`
      ],
      correct: [0, 2],
      explanation: `Cluster mode shards the keyspace across nodes to increase capacity and write throughput, and read replicas add availability and read capacity. Memcached does not replicate across AZs, and disabling Multi-AZ weakens availability.`
    },
    {
      id: `res-103`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A Redis cache must lose as little recent data as possible if the primary node restarts. The team can accept some write overhead. Which Redis persistence option should be enabled?`,
      options: [
        `No persistence, because the database is the source of truth`,
        `Append-only file (AOF) persistence`,
        `A larger maxmemory policy`,
        `Automatic failover only`
      ],
      correct: [1],
      explanation: `AOF persistence writes each change to a log and can replay recent writes after a restart, limiting data loss. Automatic failover addresses node failure, not data persistence on restart, and maxmemory controls eviction.`
    },
    {
      id: `res-104`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A CloudFront distribution serves static assets from S3 under /static and API calls from an ALB under /api. The two paths need different origins and cache TTLs. Which CloudFront feature should be used?`,
      options: [
        `Signed cookies`,
        `Origin shield`,
        `Cache behaviors with path patterns`,
        `Geo restriction`
      ],
      correct: [2],
      explanation: `Cache behaviors use path patterns to route different URL paths to different origins, policies, and TTLs. Origin shield and signed cookies do not route paths to different origins.`
    },
    {
      id: `res-105`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A CloudFront distribution must forward a custom request header to the origin for logging, but that header should not affect which cached response is returned. Which CloudFront configuration achieves this?`,
      options: [
        `A cache policy controls the cache key, while an origin request policy controls values forwarded to the origin in addition to the cache key.`,
        `A response headers policy controls which values are part of the cache key.`,
        `Signed cookies automatically prevent the header from being cached.`,
        `Origin Shield decides which headers reach the origin.`
      ],
      correct: [0],
      explanation: `Cache policies define what is included in the cache key, while origin request policies define additional headers, cookies, and query strings sent to the origin. Response headers policies only add or modify response headers.`
    },
    {
      id: `res-106`,
      domain: `resilience`,
      topic: `res-caching`,
      type: `single`,
      stem: `A CloudFront distribution has a default TTL of 86,400 seconds and a maximum TTL of 31,536,000 seconds. The origin returns Cache-Control: max-age=600. How long will CloudFront cache the response?`,
      options: [
        `86,400 seconds, because the default TTL overrides the origin`,
        `31,536,000 seconds, because the maximum TTL applies`,
        `0 seconds, because Cache-Control disables caching`,
        `600 seconds, because the origin header is used when it is within the minimum and maximum TTLs`
      ],
      correct: [3],
      explanation: `CloudFront uses the origin's Cache-Control max-age when present, as long as it falls within the configured minimum and maximum TTLs. The default TTL applies only when the origin does not send a cache lifetime.`
    },
    // ──────────────────────────── Containers, serverless and automation ────────────────────────────
    {
      id: `res-107`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A Lambda function is invoked asynchronously by S3 events. The company must capture failed invocations for later analysis while retaining Lambda's automatic retries. What should be configured?`,
      options: [
        `Reserved concurrency`,
        `An on-failure destination for asynchronous invocations`,
        `Provisioned concurrency`,
        `An SQS event source mapping`
      ],
      correct: [1],
      explanation: `Lambda can send asynchronous invocation results, including failures, to a destination such as SQS, SNS, EventBridge, or another Lambda function. Reserved and provisioned concurrency affect capacity, not failed-event capture.`
    },
    {
      id: `res-108`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A Lambda function that queries RDS can scale to thousands of concurrent executions during peaks and overwhelm the database. The team wants to cap this function's concurrency while leaving capacity for other functions. What should be configured?`,
      options: [
        `Provisioned concurrency`,
        `A longer function timeout`,
        `A DLQ`,
        `Reserved concurrency`
      ],
      correct: [3],
      explanation: `Reserved concurrency sets the maximum number of concurrent executions for a function and reserves that amount from the account limit. Provisioned concurrency pre-warms instances but does not cap scale-out; a timeout or DLQ does not limit concurrency.`
    },
    {
      id: `res-109`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A payment service processes messages from an SQS queue. During a network timeout the same payment request is retried, and the customer is charged twice. What should the design use to prevent duplicate side effects?`,
      options: [
        `A longer visibility timeout`,
        `A larger message batch size`,
        `Idempotency keys and a conditional write per payment ID`,
        `Long polling`
      ],
      correct: [2],
      explanation: `Idempotency keys let the handler detect repeated requests and return the original result instead of charging again. Visibility timeout and polling control message delivery, not duplicate business operations.`
    },
    {
      id: `res-110`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `multi`,
      stem: `A research team runs nightly AWS Batch jobs on Spot compute. Jobs sometimes fail when capacity is reclaimed. Which two configurations improve completion reliability?`,
      options: [
        `Disable job timeouts.`,
        `Configure a retry strategy on the job definition.`,
        `Run all jobs as a single array job with no retries.`,
        `Use a single-AZ compute environment only.`,
        `Add an on-demand compute environment to the job queue as a fallback.`
      ],
      correct: [1, 4],
      explanation: `A job retry strategy retries failed attempts, and an on-demand compute environment in the same job queue provides capacity when Spot is unavailable. Disabling timeouts and removing retries make failures more likely, and a single-AZ design reduces availability.`
    },
    {
      id: `res-111`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A new ECS task definition fails its load balancer health checks and never becomes healthy. The team wants the service to detect the bad deployment and automatically return to the previous task definition. What should be enabled?`,
      options: [
        `The ECS deployment circuit breaker with rollback`,
        `A larger task CPU allocation`,
        `ECS Exec`,
        `A longer deregistration delay`
      ],
      correct: [0],
      explanation: `The ECS deployment circuit breaker monitors deployment health and can roll back to the last stable service revision. CPU, ECS Exec, and deregistration delay do not revert a failed deployment.`
    },
    {
      id: `res-112`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `An ECS service behind an ALB should add tasks when the number of requests per target rises and remove them when it falls. Which scaling configuration should be used?`,
      options: [
        `A scheduled scaling action at a fixed time`,
        `Manual desired-count changes`,
        `A target tracking policy on the ALB request count per target metric`,
        `A larger Fargate task size`
      ],
      correct: [2],
      explanation: `Target tracking scales the service to keep the ALB request count per target near the target value. Scheduled and manual scaling do not react to request demand, and a larger task does not add capacity automatically.`
    },
    {
      id: `res-113`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A team runs interruption-tolerant batch-style ECS tasks and wants to reduce compute cost while keeping the service running on on-demand capacity when needed. Which capacity option is suitable?`,
      options: [
        `Fargate Spot capacity provider`,
        `Dedicated Hosts`,
        `On-Demand Fargate only`,
        `AWS Batch`
      ],
      correct: [0],
      explanation: `Fargate Spot runs tasks on spare capacity at a discount and can be interrupted, which suits fault-tolerant work. Dedicated Hosts and On-Demand Fargate cost more, and AWS Batch is a different compute service rather than an ECS capacity option.`
    },
    {
      id: `res-114`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `An EKS application runs all pods on one managed node group in a single Availability Zone. The company wants pods to keep running if that zone fails. What should be changed?`,
      options: [
        `Increase the pod CPU requests.`,
        `Use a single Fargate profile in one subnet.`,
        `Disable the pod disruption budget.`,
        `Create node groups and subnets in at least two Availability Zones and spread replicas across them.`
      ],
      correct: [3],
      explanation: `Worker nodes and subnets must exist in more than one AZ, and multiple pod replicas should be spread across them so the scheduler can reschedule pods when a zone fails. Fargate profiles in one subnet and larger resource requests do not add AZ redundancy.`
    },
    {
      id: `res-115`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A company is concerned that the Amazon EKS control plane runs in one Availability Zone and wants to make it highly available. What should the company do?`,
      options: [
        `Nothing; the EKS control plane is managed and automatically runs across multiple Availability Zones.`,
        `Deploy a second EKS control plane in another AZ.`,
        `Move the control plane to Fargate.`,
        `Place the control plane in a spread placement group.`
      ],
      correct: [0],
      explanation: `The EKS control plane is managed by AWS and is automatically distributed across Availability Zones. Customers manage worker capacity and application replicas, not a second control plane.`
    },
    {
      id: `res-116`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A Lambda function consumes a Kinesis data stream. One malformed record repeatedly fails and blocks the shard from making progress. The team wants Lambda to isolate the bad record automatically. What should be configured?`,
      options: [
        `Increase the function timeout.`,
        `Enable reserved concurrency.`,
        `Bisect on function error and configure an on-failure destination.`,
        `Use synchronous invocation only.`
      ],
      correct: [2],
      explanation: `BisectBatchOnFunctionError splits a failing batch so the bad record can be isolated, and an on-failure destination captures it. Timeout, concurrency, and invocation mode do not split or isolate failed records.`
    },
    {
      id: `res-117`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `multi`,
      stem: `A platform team updates production CloudFormation stacks frequently and wants to avoid unintended resource replacements and recover from failed updates. Which two practices support this?`,
      options: [
        `Preview changes with a change set before executing the update.`,
        `Delete and recreate the stack for every change.`,
        `Set DeletionPolicy: Delete on stateful resources.`,
        `Enable rollback on stack failure and test the template in a nonproduction stack.`,
        `Disable rollback so partially updated resources stay in place.`
      ],
      correct: [0, 3],
      explanation: `Change sets show the resource changes before execution, including replacements, and rollback restores the prior state if an update fails. Deleting stacks or disabling rollback increases risk.`
    },
    {
      id: `res-118`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A critical DynamoDB table must remain available if its CloudFormation stack is accidentally deleted. Which stack setting should be applied to the table resource?`,
      options: [
        `UpdateReplacePolicy: Delete`,
        `DeletionPolicy: Snapshot`,
        `Condition: AllowDelete`,
        `DeletionPolicy: Retain`
      ],
      correct: [3],
      explanation: `DeletionPolicy: Retain keeps the table when the stack is deleted. Snapshot creates a backup and deletes the resource, and UpdateReplacePolicy controls replacement behavior rather than stack deletion.`
    },
    {
      id: `res-119`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A team updates the AMI in an Auto Scaling group's launch template and wants to replace running instances gradually while keeping capacity above a minimum. Which feature should be used?`,
      options: [
        `Warm pool`,
        `Auto Scaling instance refresh`,
        `Lifecycle hook`,
        `Capacity Rebalance`
      ],
      correct: [1],
      explanation: `Instance refresh replaces instances in an Auto Scaling group using the latest launch template and can enforce a minimum healthy percentage. Warm pools prepare capacity, lifecycle hooks pause events, and capacity rebalance handles Spot.`
    },
    {
      id: `res-120`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `An API Gateway API invokes a Lambda function through an alias. The team wants to send 10% of traffic to a new Lambda version for testing and shift all traffic back immediately if errors rise. What should be configured?`,
      options: [
        `A new Lambda function name for the test.`,
        `Local testing on a developer machine.`,
        `A Lambda alias with a weighted routing configuration between the stable and new versions.`,
        `A longer Lambda timeout.`
      ],
      correct: [2],
      explanation: `A Lambda alias can route a percentage of traffic to up to two versions, letting the team canary the new version and change weights for rollback. A timeout change does not split or revert traffic.`
    },
    {
      id: `res-121`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `An EC2 instance triggers a critical CloudWatch alarm. The operations team wants to run a defined remediation workflow automatically, including restarting services and tagging the instance. Which Systems Manager feature should be used?`,
      options: [
        `An Automation runbook triggered by the alarm or an EventBridge rule`,
        `Session Manager`,
        `Parameter Store`,
        `A Patch Manager baseline`
      ],
      correct: [0],
      explanation: `Systems Manager Automation runs a runbook that can perform remediation steps such as restarting a service or tagging a resource, and it can be triggered by CloudWatch or EventBridge. Session Manager provides shell access, Parameter Store holds configuration, and Patch Manager applies patches.`
    },
    {
      id: `res-122`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `Administrators currently use a single bastion host in one Availability Zone with SSH open to the internet. The company wants audited access to private instances without inbound ports and without that single point of failure. What should be used?`,
      options: [
        `A larger bastion host`,
        `An Application Load Balancer in front of the bastion`,
        `A NAT gateway`,
        `AWS Systems Manager Session Manager`
      ],
      correct: [3],
      explanation: `Session Manager provides browser or CLI access to instances through the Systems Manager control plane without a bastion host or inbound ports, and access can be audited. A larger bastion or an ALB does not remove the bastion dependency.`
    },
    {
      id: `res-123`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `An ECS service has a desired count of four tasks. A deployment must never reduce the number of healthy tasks below four. Which deployment settings should be used?`,
      options: [
        `Minimum healthy percent 0, maximum percent 100`,
        `Minimum healthy percent 100, maximum percent 200`,
        `Minimum healthy percent 50, maximum percent 100`,
        `Minimum healthy percent 0, maximum percent 200`
      ],
      correct: [1],
      explanation: `Setting minimum healthy percent to 100 keeps all four tasks healthy while the maximum of 200 allows up to eight tasks during deployment. A minimum below 100 permits the service to drop below four tasks.`
    },
    {
      id: `res-124`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A company must patch a fleet of EC2 instances monthly with minimal disruption and automatically stop the rollout if error rates rise. Which Systems Manager feature should it use?`,
      options: [
        `Parameter Store`,
        `Session Manager`,
        `AWS Config rules`,
        `Patch Manager maintenance windows with stop conditions`
      ],
      correct: [3],
      explanation: `Patch Manager maintenance windows can patch instances on a schedule with concurrency controls and CloudWatch alarm stop conditions. Session Manager provides access, Parameter Store stores values, and Config evaluates configuration.`
    },
    {
      id: `res-125`,
      domain: `resilience`,
      topic: `res-compute`,
      type: `single`,
      stem: `A team launches standalone Fargate tasks from a script. When a task fails, nothing replaces it. The team wants failed tasks replaced automatically while maintaining a target count. What should be used?`,
      options: [
        `An ECS service with a desired count`,
        `A larger task definition`,
        `AWS Batch`,
        `A standalone task with a longer timeout`
      ],
      correct: [0],
      explanation: `An ECS service maintains the desired number of running tasks and replaces failed tasks. Standalone tasks are not restarted automatically, and a longer timeout or larger task does not add self-healing.`
    },
    // ──────────────────────────── Multi-Region and global failover ────────────────────────────
    {
      id: `res-126`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `An application runs on an ALB in us-east-1 as primary and an identical ALB in us-west-2 as standby. Route 53 must send all traffic to the standby only when the primary's HTTPS health check fails. Which Route 53 routing policy should be used?`,
      options: [
        `Weighted routing with equal weights`,
        `Failover routing with primary and secondary records`,
        `Latency-based routing with no health checks`,
        `Multivalue answer routing`
      ],
      correct: [1],
      explanation: `Failover routing designates a primary and secondary record and uses the health check on the primary to switch traffic. Weighted and latency routing distribute traffic rather than keeping traffic on primary until failure.`
    },
    {
      id: `res-127`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `Route 53 must detect when an internal application load balancer in a private subnet becomes unhealthy. The endpoint has no public address, so Route 53 health checkers cannot reach it. What should be used?`,
      options: [
        `An HTTPS health check with the private IP address`,
        `A TCP health check on the internal load balancer port`,
        `A Route 53 health check based on a CloudWatch alarm`,
        `A calculated health check that combines three public endpoints`
      ],
      correct: [2],
      explanation: `Route 53 health checkers run from public locations and cannot reach private IPs. A health check can instead be based on a CloudWatch alarm that monitors the private resource.`
    },
    {
      id: `res-128`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company needs a controlled, manual way to shift traffic between two Regions during a partial failure, with readiness checks that confirm the secondary Region can take over, independent of endpoint health checks. Which Route 53 feature should be used?`,
      options: [
        `Route 53 Application Recovery Controller`,
        `Route 53 simple routing`,
        `Route 53 private hosted zones`,
        `Route 53 Resolver DNS Firewall`
      ],
      correct: [0],
      explanation: `Route 53 Application Recovery Controller provides readiness checks and routing controls that let operators shift traffic between Regions or cells during recovery. Simple routing cannot perform controlled failover, and hosted zones and DNS Firewall are DNS management and security features.`
    },
    {
      id: `res-129`,
      domain: `resilience`,
      topic: `res-global`,
      type: `multi`,
      stem: `A company is configuring Route 53 failover between a primary and a standby Region. Which two steps are required for automatic DNS failover?`,
      options: [
        `Create a health check only for the secondary record.`,
        `Associate an endpoint health check with the primary record.`,
        `Set the TTL on both records to 24 hours.`,
        `Create primary and secondary records using the failover routing policy.`,
        `Use weighted routing with equal weights.`
      ],
      correct: [1, 3],
      explanation: `Failover routing uses primary and secondary records, and the primary record must have a health check to trigger automatic failover. A long TTL delays client pickup, and a secondary-only health check does not control when the primary is used.`
    },
    {
      id: `res-130`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `During a planned migration, a company wants to send 90% of Global Accelerator traffic to the primary Region and 10% to the secondary Region, then adjust the split without changing DNS. Which Global Accelerator feature should be used?`,
      options: [
        `Client affinity`,
        `Port overrides`,
        `Endpoint group traffic dials`,
        `A custom routing accelerator`
      ],
      correct: [2],
      explanation: `Traffic dials on endpoint groups set the percentage of traffic for each Region and can be adjusted during a migration. Client affinity and port overrides change persistence or ports, not the regional traffic split.`
    },
    {
      id: `res-131`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `Clients with long-lived TCP sessions connect to a Global Accelerator and report that sessions sometimes move between endpoint groups, breaking in-memory state. The team wants each client to stay on the same endpoint group for the life of the session. Which setting should be enabled?`,
      options: [
        `Cross-zone load balancing`,
        `Traffic dials`,
        `Proxy Protocol v2`,
        `Client affinity`
      ],
      correct: [3],
      explanation: `Client affinity keeps a client's connections on the same endpoint group using a client IP-based mapping, which helps stateful sessions. Cross-zone balancing, traffic dials, and proxy protocol do not provide that persistence.`
    },
    {
      id: `res-132`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company distributes a static site through CloudFront and wants the distribution to fail over to a standby bucket in another Region when the primary origin returns 503 errors. Which CloudFront feature should be used?`,
      options: [
        `A cache behavior with a path pattern`,
        `An origin group with a primary and secondary origin`,
        `Geo restriction`,
        `A signed URL`
      ],
      correct: [1],
      explanation: `An origin group specifies a primary origin and a failover origin, and CloudFront switches based on configured failover criteria such as HTTP status codes. Cache behaviors route paths, and geo restriction and signed URLs control access.`
    },
    {
      id: `res-133`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A global application needs low-latency reads and writes to a DynamoDB table in multiple Regions, with local writes served in each Region. Which DynamoDB feature should be used?`,
      options: [
        `DynamoDB global tables`,
        `DynamoDB point-in-time recovery`,
        `DynamoDB Accelerator`,
        `A DynamoDB local secondary index`
      ],
      correct: [0],
      explanation: `Global tables provide multi-Region, active-active replication so each Region can serve local reads and writes. Point-in-time recovery, DAX, and local secondary indexes operate within a Region.`
    },
    {
      id: `res-134`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company runs an Aurora MySQL cluster in us-east-1 and needs a secondary Region that stays within about one second of replication lag and can be promoted if the primary Region fails. Which design should it use?`,
      options: [
        `An RDS cross-Region read replica`,
        `An Aurora single-Region cluster with automated backups`,
        `A manual snapshot copied to us-west-2`,
        `An Aurora Global Database with a secondary cluster in us-west-2`
      ],
      correct: [3],
      explanation: `Aurora Global Database replicates to secondary Regions with low lag, and a secondary cluster can be promoted during a Regional failure. A single Region, a manual snapshot, or an RDS read replica does not provide that Aurora cross-Region capability.`
    },
    {
      id: `res-135`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company stores session data in ElastiCache for Redis in one Region and wants a read-only copy in another Region for disaster recovery, with the ability to promote it. Which feature should be used?`,
      options: [
        `A Redis cluster with read replicas in the same Region`,
        `AWS Backup`,
        `ElastiCache Global Datastore`,
        `Amazon S3 Cross-Region Replication`
      ],
      correct: [2],
      explanation: `ElastiCache Global Datastore replicates a primary cluster to secondary Regions; the secondary is read-only and can be promoted for failover. Same-Region replicas and S3 replication do not provide cross-Region cache replication.`
    },
    {
      id: `res-136`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `Users are concentrated in North America and Europe. An application has an endpoint in each Region, and Route 53 should send users to the closest healthy Region, failing over to the other Region if one is unhealthy. Which routing policy should be used?`,
      options: [
        `Weighted routing with no health checks`,
        `Latency-based routing with health checks`,
        `Simple routing with one record`,
        `Multivalue answer routing without health checks`
      ],
      correct: [1],
      explanation: `Latency-based routing sends users to the Region with the lowest latency, and health checks remove an unhealthy Region. Weighted routing does not consider latency, and simple routing supports only one record.`
    },
    {
      id: `res-137`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company is migrating users to a new Region and wants to send 5% of traffic there initially, then increase the percentage gradually. Which Route 53 routing policy is best?`,
      options: [
        `Weighted routing`,
        `Failover routing with equal records`,
        `Geolocation routing`,
        `Multivalue answer routing`
      ],
      correct: [0],
      explanation: `Weighted routing assigns percentages to records and lets the team shift traffic gradually. Failover is all-or-nothing, geolocation targets by user location, and multivalue returns healthy records rather than a controlled split.`
    },
    {
      id: `res-138`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `An application has eight identical healthy web endpoints in one Region. Route 53 should return all healthy endpoints to clients, and the client will choose one, without a primary/secondary hierarchy. Which routing policy should be used?`,
      options: [
        `Failover routing`,
        `Latency-based routing`,
        `Geoproximity routing`,
        `Multivalue answer routing`
      ],
      correct: [3],
      explanation: `Multivalue answer routing returns up to eight healthy records, with a health check per record, so clients can randomly choose among them. Failover routing is primary/secondary, and latency and geoproximity route based on location.`
    },
    {
      id: `res-139`,
      domain: `resilience`,
      topic: `res-global`,
      type: `multi`,
      stem: `A company evaluates AWS Global Accelerator for a latency-sensitive TCP workload in two Regions. Which two statements are correct?`,
      options: [
        `It provides static anycast IP addresses.`,
        `It caches responses at edge locations.`,
        `It supports only HTTP and HTTPS listeners.`,
        `It requires separate public DNS records for each Region.`,
        `It uses endpoint health checks to route traffic away from unhealthy endpoints.`
      ],
      correct: [0, 4],
      explanation: `Global Accelerator provides static anycast IPs and routes over the AWS global network to healthy endpoints, moving traffic away from unhealthy ones. It does not cache content and supports TCP and UDP as well as HTTP/HTTPS.`
    },
    {
      id: `res-140`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A Global Accelerator has endpoint groups in two Regions. The team wants traffic to move to the second Region automatically if all endpoints in the first Region fail health checks. What happens by default?`,
      options: [
        `Traffic continues to the failed endpoint group until the team changes DNS.`,
        `Global Accelerator marks the endpoint group unhealthy and routes traffic to the next closest healthy endpoint group.`,
        `Global Accelerator terminates the accelerator.`,
        `Global Accelerator caches the last successful response.`
      ],
      correct: [1],
      explanation: `Global Accelerator health-checks endpoints and, if an endpoint group has no healthy endpoints, routes traffic to the next closest healthy endpoint group. It does not require a DNS change or cache responses.`
    },
    {
      id: `res-141`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company needs to accelerate a global UDP-based telemetry protocol and keep a single entry point that fails over between Regions. It does not need HTTP caching. Which service should it use?`,
      options: [
        `Amazon CloudFront`,
        `AWS Global Accelerator`,
        `Amazon Route 53 simple routing`,
        `ALB with cross-zone load balancing`
      ],
      correct: [1],
      explanation: `Global Accelerator handles TCP and UDP, provides a single static entry point, and routes to healthy endpoints across Regions. CloudFront is for HTTP/HTTPS content delivery and caching, not UDP.`
    },
    {
      id: `res-142`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company wants to serve its own domain name over HTTPS from CloudFront. The team is creating the certificate in AWS Certificate Manager. In which Region must the certificate be requested?`,
      options: [
        `us-east-1`,
        `The Region closest to the origin`,
        `The Region where the users are located`,
        `Any Region, because CloudFront uses a global certificate store`
      ],
      correct: [0],
      explanation: `CloudFront requires the ACM certificate to be in us-east-1, regardless of where the origin or users are. Certificates in other Regions cannot be attached to a CloudFront distribution.`
    },
    {
      id: `res-143`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A content owner has licensing agreements that allow streaming only in specific countries. Which CloudFront feature can enforce that restriction?`,
      options: [
        `Signed URLs`,
        `Origin shield`,
        `Geographic restrictions`,
        `Field-level encryption`
      ],
      correct: [2],
      explanation: `CloudFront geographic restrictions allow or deny access by country. Signed URLs control per-object access, and field-level encryption and origin shield do not enforce country restrictions.`
    },
    {
      id: `res-144`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A Route 53 failover record has a TTL of 300 seconds. After the primary Region fails, the health check changes to unhealthy quickly, but some clients keep sending requests to the failed Region for several minutes. What should the team do to reduce this delay?`,
      options: [
        `Increase the TTL to 24 hours.`,
        `Lower the TTL on the records so clients refresh the DNS answer sooner.`,
        `Disable the health check and rely on DNS caching.`,
        `Use an ALIAS record instead of a health check.`
      ],
      correct: [1],
      explanation: `Clients can cache DNS answers for the TTL, so a lower TTL lets them learn about the failover sooner. A longer TTL or removing health checks delays recovery and risks sending traffic to the failed Region.`
    },
    {
      id: `res-145`,
      domain: `resilience`,
      topic: `res-global`,
      type: `multi`,
      stem: `A company wants an active-active application in two Regions using DynamoDB. Which two characteristics should it design for?`,
      options: [
        `Synchronous replication across Regions.`,
        `Last-writer-wins conflict resolution when the same item is updated concurrently in different Regions.`,
        `Strongly consistent reads across Regions.`,
        `Shared write capacity across Regions.`,
        `Asynchronous replication of writes across Regions.`
      ],
      correct: [1, 4],
      explanation: `DynamoDB global tables replicate writes asynchronously and resolve concurrent updates to the same item with a last-writer-wins rule. Readers in each Region see eventually consistent copies, and each Region has its own capacity.`
    },
    {
      id: `res-146`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A Linux application uses Amazon EFS in us-east-1 and needs a replica file system in us-west-2 for disaster recovery. The replica will be read-only until a failover. Which feature should be used?`,
      options: [
        `AWS Backup cross-Region copy`,
        `S3 Cross-Region Replication`,
        `EBS snapshot copy`,
        `Amazon EFS Replication`
      ],
      correct: [3],
      explanation: `EFS Replication creates a replica file system in another Region; the destination is initially read-only and can be made writable for failover. Backup copy stores backups rather than a continuously replicated file system, and S3 and EBS replication do not apply to EFS.`
    },
    {
      id: `res-147`,
      domain: `resilience`,
      topic: `res-global`,
      type: `single`,
      stem: `A company has S3 buckets in two Regions and wants a single global endpoint that routes requests to the bucket with the lowest latency and supports failover between Regions. Which feature should be used?`,
      options: [
        `S3 Multi-Region Access Points`,
        `S3 Transfer Acceleration`,
        `S3 Same-Region Replication`,
        `S3 Static Website Hosting on one bucket`
      ],
      correct: [0],
      explanation: `S3 Multi-Region Access Points provide a single global endpoint that routes requests to the lowest-latency bucket and support failover controls. Transfer Acceleration only speeds uploads to one bucket, and Same-Region Replication does not create a global endpoint.`
    },
    // ──────────────────────────── Operational resilience ────────────────────────────
    {
      id: `res-148`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `CloudWatch alarms for an EC2 fleet never show memory or disk utilization. The EC2 console shows only CPU, network, and status-check metrics. What should the team do?`,
      options: [
        `Enable detailed monitoring on the instances.`,
        `Install and configure the CloudWatch agent on the instances.`,
        `Create a CloudWatch Logs metric filter.`,
        `Enable X-Ray tracing.`
      ],
      correct: [1],
      explanation: `EC2 does not publish memory or disk-space metrics by default; the CloudWatch agent collects them. Detailed monitoring only increases the frequency of existing standard metrics.`
    },
    {
      id: `res-149`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A request to an API sometimes takes several seconds, and the team cannot tell which of four microservices is responsible. The company wants end-to-end tracing with a service map. Which service should be used?`,
      options: [
        `AWS Health Dashboard`,
        `AWS Config`,
        `AWS X-Ray`,
        `Amazon CloudFront`
      ],
      correct: [2],
      explanation: `X-Ray traces requests across services and shows a service map with segment timing and errors, making the slow component visible. Health Dashboard reports AWS service events, and Config records resource configuration.`
    },
    {
      id: `res-150`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `An application logs each failed login as a line in CloudWatch Logs. The team wants an alarm when more than 50 failures occur in five minutes without changing application code. What should be created?`,
      options: [
        `A CloudWatch Logs metric filter and an alarm on the resulting metric`,
        `An X-Ray sampling rule`,
        `An AWS Config rule`,
        `A CloudWatch Synthetics canary`
      ],
      correct: [0],
      explanation: `A metric filter turns matching log events into a CloudWatch metric, which an alarm can evaluate. X-Ray, Config, and Synthetics do not count log lines into an alarmable metric.`
    },
    {
      id: `res-151`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company wants to test from multiple Regions that its public checkout page is reachable and loads within a time limit, and to receive alerts when it fails. Which service should be used?`,
      options: [
        `AWS Health Dashboard`,
        `AWS Config`,
        `AWS CloudTrail`,
        `Amazon CloudWatch Synthetics canaries`
      ],
      correct: [3],
      explanation: `CloudWatch Synthetics canaries run configurable scripts from multiple locations to test endpoint availability and latency. Health Dashboard reports AWS service health, Config evaluates resource configuration, and CloudTrail records API activity.`
    },
    {
      id: `res-152`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `multi`,
      stem: `A payment service calls a third-party API that occasionally returns throttling errors. The team wants retries to be safe and not overwhelm the API. Which two practices should it use?`,
      options: [
        `Retry immediately in a tight loop until the call succeeds.`,
        `Use exponential backoff with jitter and respect Retry-After hints.`,
        `Use idempotency keys so retried payment requests are not processed twice.`,
        `Increase the request timeout to 10 minutes.`,
        `Disable CloudWatch alarms during retries.`
      ],
      correct: [1, 2],
      explanation: `Backoff with jitter and honoring Retry-After avoid synchronized retry storms, while idempotency keys make retries of a non-idempotent payment operation safe. Tight loops and longer timeouts can worsen throttling, and monitoring should not be disabled.`
    },
    {
      id: `res-153`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `An engineer receives an alert that an AWS service has an operational issue in us-east-1 and wants to know whether the company's specific resources are affected. Which service should be checked?`,
      options: [
        `AWS Config`,
        `AWS Health Dashboard`,
        `AWS CloudTrail`,
        `Amazon CloudWatch Synthetics`
      ],
      correct: [1],
      explanation: `The AWS Health Dashboard shows service health events and account-specific resource events for the company's account. Config, CloudTrail, and Synthetics do not report AWS service health.`
    },
    {
      id: `res-154`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company wants to automatically open a ticket when AWS schedules maintenance that affects its EC2 instances. Which integration should be used?`,
      options: [
        `CloudWatch Logs subscription filters`,
        `AWS Config remediation actions`,
        `AWS Health events delivered to Amazon EventBridge`,
        `X-Ray service maps`
      ],
      correct: [2],
      explanation: `AWS Health events can be sent to EventBridge, where a rule can invoke a target to create a ticket. Logs subscriptions, Config, and X-Ray do not deliver AWS Health events.`
    },
    {
      id: `res-155`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company plans to launch a workload that needs 500 EC2 instances in one Region. The account currently has a lower quota for that instance family. What should the team do before launch?`,
      options: [
        `Request a quota increase through Service Quotas for that Region.`,
        `Wait for Auto Scaling to raise the quota automatically.`,
        `Use a different interface for the instances.`,
        `Enable detailed monitoring.`
      ],
      correct: [0],
      explanation: `Service quotas are enforced per account and Region, and many can be increased by requesting a quota increase in advance. Auto Scaling does not change account quotas, and monitoring does not add capacity.`
    },
    {
      id: `res-156`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `An operations team wants to scale out consumers when the number of visible messages in an SQS queue stays high. Which CloudWatch metric should the alarm use?`,
      options: [
        `NumberOfMessagesSent`,
        `VisibilityTimeout`,
        `ApproximateReceiveCount`,
        `ApproximateNumberOfMessagesVisible`
      ],
      correct: [3],
      explanation: `ApproximateNumberOfMessagesVisible represents messages waiting to be received and is the standard backlog signal. MessagesSent counts production, and the other two describe receive behavior rather than backlog.`
    },
    {
      id: `res-157`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A downstream service is slow, and callers keep waiting and retrying, which increases load on the already failing service. The team wants to stop sending requests after repeated failures and probe again later. Which pattern should be used?`,
      options: [
        `Long polling`,
        `Read replicas`,
        `Circuit breaker`,
        `Static website hosting`
      ],
      correct: [2],
      explanation: `A circuit breaker fails fast after a threshold of failures and periodically tests recovery, preventing a retry storm from sustaining the outage. Long polling affects queue receives, and read replicas add database read capacity.`
    },
    {
      id: `res-158`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A production incident generates dozens of individual CloudWatch alarms, flooding the on-call channel. The team wants a single alert only when multiple related alarms are in the alarm state. Which feature should be used?`,
      options: [
        `Metric filters`,
        `Composite alarms`,
        `X-Ray insights`,
        `Log subscription filters`
      ],
      correct: [1],
      explanation: `Composite alarms combine the states of multiple child alarms and can notify only when a combination is satisfied, reducing noise. Metric filters and X-Ray insights analyze data but do not combine alarm states.`
    },
    {
      id: `res-159`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `An alarm for a sparse custom metric sometimes enters the INSUFFICIENT_DATA state during outages, and the team wants missing data to be treated as a failure. What should be configured?`,
      options: [
        `Treat missing data as breaching.`,
        `Treat missing data as not breaching.`,
        `Increase the evaluation period.`,
        `Disable alarm actions.`
      ],
      correct: [0],
      explanation: `The alarm's missing-data treatment controls its state when no data points arrive; treating it as breaching raises the alarm. Increasing the period or disabling actions does not make gaps count as failures.`
    },
    {
      id: `res-160`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A team needs every request to its low-volume checkout endpoint traced, while only 5% of high-volume catalog requests should be traced. Which X-Ray feature should be used?`,
      options: [
        `The X-Ray daemon only`,
        `Annotations on segments`,
        `IAM policies for X-Ray`,
        `X-Ray sampling rules based on the URL path`
      ],
      correct: [3],
      explanation: `X-Ray sampling rules let the team set a higher reservoir or rate for specific paths and a lower rate for others. Daemon configuration, annotations, and IAM policies do not control which requests are sampled.`
    },
    {
      id: `res-161`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company has 30 AWS accounts and wants a central operations team to see AWS Health events for all accounts and resources in one place. What should be enabled?`,
      options: [
        `A CloudWatch cross-account dashboard only`,
        `AWS Config aggregator`,
        `AWS Health organizational view with a delegated administrator account`,
        `AWS CloudTrail organization trail`
      ],
      correct: [2],
      explanation: `AWS Health organizational view aggregates health events across accounts in an organization and requires a delegated administrator. CloudWatch dashboards, Config aggregators, and CloudTrail do not surface AWS Health events.`
    },
    {
      id: `res-162`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company's workload is deployed in us-east-1 and eu-west-1. The team checks that the required EC2 quota is high enough in us-east-1 but not in eu-west-1. What should the team do?`,
      options: [
        `Assume the quota is shared globally.`,
        `Request the quota increase separately for eu-west-1, because quotas are Region-specific.`,
        `Rely on Auto Scaling to bypass the quota.`,
        `Move the workload to a single Availability Zone.`
      ],
      correct: [1],
      explanation: `Many service quotas are enforced per Region, so a sufficient quota in us-east-1 does not apply to eu-west-1. Request the increase in each Region before deployment.`
    },
    {
      id: `res-163`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `multi`,
      stem: `A company must prove that its DR plan can meet a four-hour RTO and one-hour RPO. Which two activities provide valid evidence?`,
      options: [
        `Review the backup policy document without running recovery.`,
        `Perform scheduled restore tests and measure recovery time and data loss.`,
        `Rely on backup job success notifications.`,
        `Run game days or controlled fault-injection experiments that exercise failover runbooks.`,
        `Exclude the database from drills to shorten them.`
      ],
      correct: [1, 3],
      explanation: `Restore tests measure actual recovery time and data loss, and game days or fault-injection exercises validate failover runbooks and RTO assumptions. Document reviews, job notifications, and partial drills do not prove the objectives.`
    },
    {
      id: `res-164`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company wants to assess an application against its RTO and RPO targets, identify resilience gaps, and get recommended improvements before a launch. Which service should it use?`,
      options: [
        `AWS Resilience Hub`,
        `AWS Trusted Advisor`,
        `AWS Compute Optimizer`,
        `AWS Artifact`
      ],
      correct: [0],
      explanation: `AWS Resilience Hub assesses applications against resilience policies and provides recommendations and testing. Trusted Advisor, Compute Optimizer, and Artifact address best practices, rightsizing, and compliance documents rather than application RTO/RPO assessment.`
    },
    {
      id: `res-165`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A vulnerability is found in the base image of a production container service. The team must remediate all tasks quickly and be able to roll back if the new image fails. What approach should it use?`,
      options: [
        `Patch the running containers in place with a script.`,
        `Ignore the issue until the next quarterly release.`,
        `Increase the task memory and restart the tasks.`,
        `Build a patched image, deploy it as a new task definition revision through the ECS service, and keep the previous revision for rollback.`
      ],
      correct: [3],
      explanation: `Replacing tasks with a new immutable image avoids configuration drift and lets the service roll back to the previous revision. Patching containers in place breaks the immutable model, and larger tasks do not remediate the vulnerability.`
    },
    {
      id: `res-166`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company performs planned maintenance and does not want CloudWatch alarms to page on-call staff during the window. What should it do?`,
      options: [
        `Delete the alarms before maintenance.`,
        `Set the metric retention to zero.`,
        `Stop all EC2 instances.`,
        `Temporarily disable the alarm actions.`
      ],
      correct: [3],
      explanation: `Disabling alarm actions suppresses notifications without deleting the alarm configuration, and the actions can be re-enabled afterward. Deleting alarms or stopping instances increases risk and does not address the alert behavior.`
    },
    {
      id: `res-167`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company has 50 member accounts and wants a central monitoring account to view metrics and alarms from all of them in a single dashboard. What should be configured?`,
      options: [
        `AWS Config aggregators`,
        `CloudWatch cross-account observability`,
        `CloudTrail organization trails`,
        `AWS Health organizational view`
      ],
      correct: [1],
      explanation: `CloudWatch cross-account observability shares metrics, logs, and alarms from source accounts with a monitoring account. Config aggregators, CloudTrail trails, and Health views do not provide CloudWatch metrics and alarms across accounts.`
    },
    {
      id: `res-168`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company wants CloudWatch alarms to automatically engage on-call engineers, create an incident, and provide a runbook during a production failure. Which service should be used?`,
      options: [
        `AWS Config`,
        `AWS Health Dashboard`,
        `AWS Systems Manager Incident Manager`,
        `AWS X-Ray`
      ],
      correct: [2],
      explanation: `Incident Manager supports on-call schedules, escalation, incident creation, and runbooks, and it can be engaged from CloudWatch alarms. Config, Health Dashboard, and X-Ray do not manage on-call engagement and incidents.`
    },
    {
      id: `res-169`,
      domain: `resilience`,
      topic: `res-ops`,
      type: `single`,
      stem: `A company's DR runbook requires engineers to use the AWS console in the failed Region to launch a standby stack after an outage. Why is this design fragile?`,
      options: [
        `Recovery depends on manual actions and control planes in the affected Region, which may be unavailable; pre-provision standby capacity and use failover that does not rely on that Region.`,
        `The AWS console cannot launch resources in a standby Region.`,
        `Route 53 cannot fail over between Regions.`,
        `Snapshots cannot be restored in a different Region.`
      ],
      correct: [0],
      explanation: `Static stability avoids depending on the failed Region's control plane during recovery; pre-provisioned capacity and health-based failover reduce RTO. The console, Route 53, and cross-Region restores are capable, but they may be unavailable or too slow during the incident.`
    }
  );
})();
