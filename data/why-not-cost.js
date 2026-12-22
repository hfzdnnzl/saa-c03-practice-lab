(function () {
  const why = (window.SAA_DATA.whyNot = window.SAA_DATA.whyNot || {});

  why[`cost-25`] = {
    0: `CloudTrail data events record S3 object-level API calls for auditing; they do not activate tags as billing dimensions.`,
    2: `S3 bucket policies grant or deny access to objects; they have no role in making cost allocation tags appear in billing.`,
    3: `A Savings Plan is a compute billing discount and cannot activate user-defined tags as cost allocation dimensions.`
  };
  why[`cost-26`] = {
    0: `Trusted Advisor provides best-practice checks, not a linked-account cost breakdown that isolates the account driving S3 growth.`,
    1: `An AWS Budgets report monitors against thresholds and lacks the Cost Explorer grouping needed to pin the increase to a linked account.`,
    3: `S3 Storage Lens reports bucket storage and activity metrics, not layered linked-account billing across the organization.`
  };
  why[`cost-27`] = {
    1: `AWS Budgets tracks and alerts on spending against targets; it cannot split shared NAT, logging and support costs by rule.`,
    2: `Cost Anomaly Detection learns spend patterns and raises anomaly alerts; it does not allocate shared costs across product teams.`,
    3: `S3 Storage Lens analyzes S3 usage and activity, so it cannot distribute shared NAT gateway, logging and support charges.`
  };
  why[`cost-28`] = {
    0: `AWS Budgets requires a defined budget amount or threshold, which the company specifically wants to avoid for service-level spend.`,
    1: `Trusted Advisor offers best-practice recommendations, not machine-learning anomaly alerts on daily service spend above its normal pattern.`,
    2: `Cost Explorer forecasting projects future spend from history; it does not alert within hours when daily spend deviates from normal.`
  };
  why[`cost-29`] = {
    0: `Unblended cost records the upfront Reserved Instance or Savings Plan fee on the purchase date rather than spreading it.`,
    1: `Blended cost averages rates across accounts and usage, and it does not allocate upfront fees evenly across the commitment term.`,
    3: `List cost shows public on-demand rates without discounts, so it cannot amortize upfront commitment fees over the term.`
  };
  why[`cost-30`] = {
    0: `An Auto Scaling scheduled action runs on a fixed time schedule and does not react to AWS Budgets forecast thresholds.`,
    2: `S3 Lifecycle rules transition or expire objects; they cannot stop EC2 instances when forecast spend hits a budget.`,
    3: `Trusted Advisor does not provide alarm-driven budget actions, and its checks cannot stop tagged EC2 instances automatically.`
  };
  why[`cost-31`] = {
    0: `A cost budget tracks actual or forecast dollars spent, not the percentage of eligible usage covered by Savings Plans.`,
    1: `A usage budget tracks resource usage quantities or costs, not Savings Plans coverage of eligible compute.`,
    2: `A reservation utilization budget reports how much of purchased Reserved Instance capacity is used, not Savings Plans coverage.`
  };
  why[`cost-32`] = {
    1: `Management account root credentials expose every account's costs and are far broader than this analyst's single-team requirement.`,
    2: `Group membership in every member account would let her view all those accounts' spending, violating the isolation requirement.`,
    3: `AdministratorAccess in the management account would grant visibility into all member accounts' costs, not just her team's.`
  };
  why[`cost-33`] = {
    0: `IAM permissions boundaries limit identities and must be attached to each role individually; they do not centrally deny instance types across accounts.`,
    2: `Security groups filter network traffic to instances; they cannot prevent launching GPU instance types.`,
    3: `AWS WAF inspects HTTP requests at the edge and cannot block EC2 RunInstances calls for GPU instance types.`
  };
  why[`cost-34`] = {
    0: `AWS Config evaluates resource configuration compliance; its checks do not provide the Trusted Advisor cost-waste list the review needs.`,
    1: `Amazon Inspector scans for software vulnerabilities, not idle load balancers, unassociated Elastic IPs or underutilized databases.`,
    2: `AWS Artifact provides compliance reports and agreements, not an account-wide inventory of cost-waste findings.`
  };
  why[`cost-35`] = {
    1: `CloudTrail records API activity for auditing; it cannot detect missing CostCenter tags or apply them automatically.`,
    2: `GuardDuty detects malicious activity and threats; it has no capability to evaluate tags or remediate untagged RDS and EBS.`,
    3: `AWS Artifact only provides compliance documentation and reports; it cannot detect or auto-tag noncompliant resources.`
  };
  why[`cost-36`] = {
    0: `Cost Anomaly Detection monitors unusual spend and does not estimate Savings Plans commitment levels or projected savings.`,
    1: `Compute Optimizer recommends rightsizing and resource changes, not the commitment amount or savings estimates for Savings Plans.`,
    3: `AWS Budgets forecast alerts notify when spending is projected to exceed a threshold; they do not produce purchase recommendations.`
  };
  why[`cost-37`] = {
    0: `GuardDuty EKS audit logging detects threats; it does not attribute shared EKS node costs to pods for chargeback.`,
    2: `EKS control plane logs go to CloudWatch for operational debugging and contain no pod-level billing allocation data.`,
    3: `The Cluster Autoscaler adjusts node count for capacity; it does not split or report pod-level costs.`
  };
  why[`cost-38`] = {
    1: `GuardDuty is a threat-detection service; it does not generate billing anomaly alerts or cost attribution data.`,
    3: `Compute Optimizer recommends resource rightsizing; it does not detect abnormal spending patterns or produce alerts.`,
    4: `S3 Storage Lens reports storage metrics and insights; it does not detect billing anomalies or attribute costs to business units.`
  };
  why[`cost-39`] = {
    0: `Activating cost allocation tags only affects cost reporting; it cannot enforce tags at creation or fix existing resources.`,
    2: `An S3 bucket policy controls S3 access, not EC2 and RDS tag enforcement at resource creation.`,
    4: `Trusted Advisor tag checks report findings but cannot deny untagged creation or automatically remediate existing resources.`
  };
  why[`cost-40`] = {
    0: `Committing to the 60-instance peak means paying the Savings Plan rate for capacity that only runs during weekday bursts.`,
    1: `Nightly-only commitment ignores the weekday daytime demand that drives most instance hours, so most usage stays On-Demand.`,
    3: `Dedicated Hosts are priced for dedicated physical capacity and do not discount the flexible fleet compared with a Savings Plan.`
  };
  why[`cost-41`] = {
    0: `One large Spot type in a single AZ concentrates capacity risk, making correlated reclaims more likely rather than less.`,
    2: `Reserved Instances cover On-Demand capacity, not Spot Instances, so they add cost without reducing Spot interruptions.`,
    3: `Disabling health checks would leave unhealthy or reclaimed instances in service and does nothing to reduce Spot reclaims.`
  };
  why[`cost-42`] = {
    1: `Buying three-year All Upfront reservations for all 15 instances locks in payment for overnight and weekend idle hours.`,
    2: `Dedicated Hosts provide physical dedicated capacity at higher cost and do not address the idle-time waste.`,
    3: `Detailed monitoring adds CloudWatch metrics and charges but does not reduce idle instance hours or commitment cost.`
  };
  why[`cost-43`] = {
    0: `Standard Reserved Instances cannot be cancelled for a refund; cancellation is not a general recovery option.`,
    2: `Reserved Instances do not convert automatically into Savings Plans; moving to Savings Plans would require a separate purchase.`,
    3: `Reserved Instances are not freely transferable between AWS accounts; the Marketplace sale is the supported recovery path.`
  };
  why[`cost-44`] = {
    0: `A three-year Compute Savings Plan charges continuously for the term and would waste money on an infrequent monthly job.`,
    1: `A one-year Standard Reserved Instance is billed for the whole year and matches a 12-hour monthly job poorly.`,
    2: `Spot capacity can be reclaimed and this compliance job cannot be interrupted, despite the checkpoint option.`
  };
  why[`cost-45`] = {
    0: `Compute Optimizer does analyze CPU utilization; the missing memory metrics are the actual reason the recommendation is unreliable.`,
    1: `Windows instances are supported by Compute Optimizer, and the operating system is irrelevant to missing memory metrics.`,
    3: `Compute Optimizer analyzes On-Demand and Spot instances; its scope is not limited to Spot capacity.`
  };
  why[`cost-46`] = {
    1: `Fargate does not support Dedicated Hosts, so this option cannot be provisioned for the Fargate batch tasks.`,
    2: `Moving to EC2 with Dedicated Instances adds dedicated-capacity cost and does not target the fault-tolerant Fargate task pattern.`,
    3: `Reserved Instances are not available for Fargate tasks; Fargate pricing uses compute-hour savings plans instead.`
  };
  why[`cost-47`] = {
    0: `Trusted Advisor offers a limited set of best-practice checks and lacks the ML utilization analysis across EC2, EBS and Lambda.`,
    1: `AWS Budgets tracks cost and usage thresholds; it does not produce over-provisioning rightsizing recommendations.`,
    2: `Amazon Inspector scans for vulnerabilities; it does not analyze utilization to find over-provisioned or idle resources.`
  };
  why[`cost-48`] = {
    0: `Zonal Reserved Instances tie the discount to one Availability Zone, so capacity moving between AZs would lose the benefit.`,
    2: `Dedicated Host reservations are for dedicated physical hardware and do not provide the regional AZ flexibility required.`,
    3: `A Convertible RI limited to one AZ still fixes the reservation to that AZ, so it fails the shifting-capacity requirement.`
  };
  why[`cost-49`] = {
    1: `Standard Reserved Instances cannot be exchanged for a different instance family, so the planned memory-optimized move would not be covered.`,
    2: `Spot Instances have no commitment discount and can be reclaimed, which does not fit a steady three-year production workload.`,
    3: `Dedicated Hosts reserve physical servers and do not provide the family-exchange flexibility or the required commitment discount.`
  };
  why[`cost-50`] = {
    0: `No Upfront requires no initial payment and offers the smallest discount, so it does not maximize savings.`,
    1: `Partial Upfront offers a smaller discount than All Upfront, so it falls short of the largest discount available.`,
    3: `Monthly On-Demand is not a Savings Plan payment option and provides no commitment discount.`
  };
  why[`cost-51`] = {
    0: `A larger instance increases cost and does not change the price-performance advantage available from ARM64.`,
    1: `Dedicated Hosts cost more and add no benefit when the service does not need physical server isolation.`,
    2: `Detailed CloudWatch monitoring adds metrics charges and cannot lower the compute rate.`
  };
  why[`cost-52`] = {
    1: `Dedicated Hosts are expensive dedicated hardware and poorly matched to restartable, deadline-free evening simulation jobs.`,
    2: `On-Demand with a three-year reservation pays for capacity around the clock although Batch runs only in the evening.`,
    3: `A single large instance running 24/7 pays for idle hours and serializes the dozens of independent simulation jobs.`
  };
  why[`cost-53`] = {
    0: `Savings Plans provide no capacity reservation in any Availability Zone; capacity reservations require On-Demand Capacity Reservations.`,
    2: `Compute Savings Plans apply to EC2, Lambda and Fargate, not only Fargate tasks.`,
    3: `A Savings Plan creates no Dedicated Host reservation; it is solely a billing discount applied to eligible usage.`
  };
  why[`cost-54`] = {
    0: `Committing to the highest usage hour of the year pays for a commitment that is unused during most of the term.`,
    2: `Sizing from the busiest quarter's average ignores seasonal lows and would overcommit for the whole term.`,
    3: `The cost of all On-Demand instances ignores actual usage and would set the commitment far above the steady baseline.`
  };
  why[`cost-55`] = {
    0: `Savings Plans are not restricted to the purchasing account; consolidated billing shares them across member accounts.`,
    1: `Individual purchases per account are unnecessary because one Savings Plan can cover usage across the consolidated billing family.`,
    2: `Region consolidation is not a prerequisite; a Compute Savings Plan applies to eligible usage across Regions.`
  };
  why[`cost-56`] = {
    2: `Detailed monitoring increases CloudWatch metric costs and does not reduce over-provisioned capacity or nightly spend.`,
    3: `Increasing instance size raises cost and does not remove the waste identified in the fixed fleet.`,
    4: `Dedicated Hosts add dedicated hardware charges without addressing rightsizing or the nightly traffic drop.`
  };
  why[`cost-57`] = {
    0: `A single stateful database with no replicas can be reclaimed and lost; Spot needs interruption-tolerant, stateless or checkpointed work.`,
    1: `Spot Instances can be reclaimed with a two-minute notice even after running, so assuming permanence risks data loss.`,
    3: `One instance type in one AZ concentrates interruption risk, increasing the chance the whole transcode fleet is reclaimed together.`
  };
  why[`cost-58`] = {
    0: `EC2 Instance Savings Plans do not cover Lambda or Fargate usage; they apply only to specific EC2 instance families.`,
    3: `Lambda does not support Reserved Instances; Savings Plans are the commitment discount mechanism for Lambda.`,
    4: `Lambda runs serverless and has no Dedicated Hosts; that option cannot be provisioned for Lambda functions.`
  };
  why[`cost-59`] = {
    0: `S3 Standard replicates across Availability Zones and costs more than needed for regenerable thumbnails that tolerate AZ loss.`,
    2: `Glacier Flexible Retrieval needs minutes to hours to retrieve, so it fails the millisecond access requirement.`,
    3: `Deep Archive takes hours to retrieve and has long minimum storage duration, so it cannot meet immediate access.`
  };
  why[`cost-60`] = {
    0: `S3 Standard is more expensive than needed for data accessed about four times a year that requires immediate retrieval.`,
    1: `Standard-IA also offers millisecond access but costs more than Glacier Instant Retrieval for this archive access pattern.`,
    3: `Deep Archive retrieval takes hours, so it fails the auditors' requirement for millisecond access.`
  };
  why[`cost-61`] = {
    1: `Transitioning noncurrent versions addresses old object versions, not the stored parts of incomplete multipart uploads.`,
    2: `Expiring current objects after one day would delete valid data and does not clean up incomplete multipart parts.`,
    3: `Transfer Acceleration speeds uploads over long distances and adds cost; it does not remove incomplete multipart upload charges.`
  };
  why[`cost-62`] = {
    0: `Disabling versioning stops new versions but leaves existing noncurrent versions in the bucket and still billed.`,
    1: `Denying PutObject prevents new uploads but does not delete the accumulating noncurrent versions.`,
    2: `Cross-Region Replication copies objects and versions to another Region, increasing storage cost rather than reducing it.`
  };
  why[`cost-63`] = {
    0: `Keeping snapshots in the standard tier continues the higher storage rate that the company wants to reduce.`,
    2: `Copying snapshots to instance store is not a supported durable snapshot storage option and risks data loss.`,
    3: `Converting snapshots to io2 volumes provisions expensive SSD storage and is not a snapshot archive mechanism.`
  };
  why[`cost-64`] = {
    0: `AWS Backup Vault Lock enforces immutable retention for backups; it does not automate EBS snapshot creation and deletion.`,
    1: `S3 Lifecycle applies to S3 objects, not EBS snapshots, so it cannot enforce snapshot retention.`,
    3: `AWS Config evaluates compliance and can report noncompliance, but it does not itself delete expired EBS snapshots.`
  };
  why[`cost-65`] = {
    0: `S3 Inventory lists objects and metadata; it does not analyze access patterns or recommend transitions to cheaper classes.`,
    1: `Storage Lens aggregates usage and activity metrics; its insights do not specifically calculate when access frequency justifies transition.`,
    2: `S3 Object Lock prevents deletion or modification; it provides no access-pattern analysis for lifecycle planning.`
  };
  why[`cost-66`] = {
    1: `Cost Anomaly Detection alerts on abnormal spend, not storage usage and activity by bucket, prefix and class.`,
    2: `Amazon Macie discovers and classifies sensitive data; it does not provide a storage usage and activity dashboard.`,
    3: `AWS Backup manages backup policies and recovery points, not S3 storage usage analytics across buckets.`
  };
  why[`cost-67`] = {
    0: `EBS gp3 volumes cannot be mounted as a shared NFS file system for the research team.`,
    2: `Burst credits affect EFS throughput performance, not storage cost for rarely accessed files.`,
    3: `FSx for Lustre is a high-performance file system for compute workloads, not a lower-cost class for the existing EFS data.`
  };
  why[`cost-68`] = {
    0: `Provisioned IOPS EBS volumes add SSD storage charges for temporary data that needs no durability.`,
    1: `EFS Standard is a shared file system billed per GB and costs more than free instance-store scratch space.`,
    3: `S3 Standard-IA is object storage, not a mountable file system, and its minimum duration charge adds cost.`
  };
  why[`cost-69`] = {
    0: `S3 Standard-IA has a 30-day minimum billable duration, so deleting objects after 10 days still incurs charges.`,
    1: `S3 One Zone-IA also carries a 30-day minimum duration and costs for days the objects no longer exist.`,
    2: `Glacier Instant Retrieval has a longer minimum duration than 10 days, so short-lived objects incur extra charges.`
  };
  why[`cost-70`] = {
    0: `Stopped instances do not incur On-Demand compute charges, so this does not explain the disk charges.`,
    2: `Stopped instances do not automatically create nightly snapshots; that billing would not be shown for attached disks.`,
    3: `Elastic IP charges are separate from EBS storage and do not explain charges for attached instance disks.`
  };
  why[`cost-71`] = {
    1: `Persistent deployment keeps data durable across failures and costs more than needed when data is recreated from S3.`,
    2: `FSx for Windows File Server is an SMB file system for Windows workloads and does not provide Lustre scratch performance.`,
    3: `EFS Standard is a general-purpose NFS file system and lacks the temporary high-performance Lustre scratch design.`
  };
  why[`cost-72`] = {
    0: `EFS Standard stores data across multiple AZs at a higher cost than the tolerated single-AZ requirement permits.`,
    1: `Provisioned throughput adds throughput charges but does not lower the Standard class storage rate.`,
    3: `A lifecycle policy moves files to IA but the Standard class still stores the data across multiple AZs at higher cost.`
  };
  why[`cost-73`] = {
    0: `gp3 is SSD storage with a higher per-GB price than sc1 and is unnecessary for rarely read sequential logs.`,
    2: `st1 is also HDD but is optimized for frequently accessed throughput workloads and costs more than sc1.`,
    3: `io2 is provisioned IOPS SSD, far more expensive than sc1 and unnecessary for infrequent sequential reads.`
  };
  why[`cost-74`] = {
    1: `Transfer Acceleration speeds uploads and adds transfer charges without reducing log storage cost.`,
    2: `Replicating all objects to two additional Regions multiplies storage and transfer costs, contrary to the cost goal.`,
    4: `S3 One Zone-IA has a 30-day minimum and single-AZ durability, and it is unsuitable for seven-year audit retention.`
  };
  why[`cost-75`] = {
    0: `Hourly snapshots increase the number of snapshots and storage consumed, raising the bill instead of lowering it.`,
    2: `Converting snapshots to gp3 volumes leaves snapshot storage in place and adds provisioned volume charges.`,
    3: `EBS encryption has no effect on snapshot storage pricing and does not delete expired snapshots.`
  };
  why[`cost-76`] = {
    1: `On-demand capacity costs more per request for predictable traffic with a clear daily peak than provisioned capacity with scaling.`,
    2: `DAX is a read cache that adds cost; it does not optimize write capacity pricing for a predictable table.`,
    3: `Global Tables replicate the table to other Regions and add replication and capacity costs without lowering the local bill.`
  };
  why[`cost-77`] = {
    0: `Switching to on-demand removes eligibility for provisioned reserved capacity and costs more for steady throughput.`,
    1: `Point-in-time recovery adds backup storage charges and does not discount provisioned throughput.`,
    3: `A global secondary index increases storage and write capacity costs rather than reducing the table's cost.`
  };
  why[`cost-78`] = {
    0: `DAX improves read latency with an in-memory cache and adds cost, but it does not lower storage charges for historical records.`,
    1: `On-demand mode is for unpredictable traffic; it does not reduce storage cost and may increase throughput charges.`,
    2: `Global Tables add cross-Region replication and storage costs, contrary to the goal of lowering table cost.`
  };
  why[`cost-79`] = {
    0: `A provisioned cluster with a read replica runs continuously and cannot scale to zero during idle periods.`,
    2: `A larger provisioned instance class increases cost and cannot pause or scale to zero when the dev cluster is idle.`,
    3: `Redshift Serverless is a data warehouse, not a relational OLTP engine for the Aurora MySQL application.`
  };
  why[`cost-80`] = {
    1: `On-demand nodes charge the full hourly rate and provide no discount for a steady three-year node count.`,
    2: `Redshift Serverless is intended for variable demand and does not offer the reserved-node discount for constant provisioned clusters.`,
    3: `Spot nodes can be reclaimed and are not a reliable low-cost option for a continuously running production warehouse.`
  };
  why[`cost-81`] = {
    0: `Adding more nodes increases cluster capacity and cost while the workload is idle for most of the quarter.`,
    1: `Multi-AZ adds a standby cluster for availability and raises cost for an analytics workload that is not required then.`,
    3: `Concurrency scaling adds transient clusters to handle load spikes and increases cost rather than removing idle charges.`
  };
  why[`cost-82`] = {
    0: `The Multi-AZ standby is not accessible for read queries; it exists only for failover.`,
    2: `Performance Insights provides database performance monitoring and does not offload reporting queries from the primary.`,
    3: `Increasing the primary size raises cost and may ease load, but it does not isolate reporting queries as a readable endpoint.`
  };
  why[`cost-83`] = {
    0: `DynamoDB is NoSQL and would require application changes, not a cost reduction for the existing RDS PostgreSQL environment.`,
    1: `Enabling storage encryption is a security control and does not change the Multi-AZ standby cost.`,
    2: `Adding a read replica increases cost and does not remove the Multi-AZ standby that is unnecessary for development.`
  };
  why[`cost-84`] = {
    1: `ElastiCache Serverless is for variable or unpredictable traffic and does not provide the committed-term discount for steady usage.`,
    2: `A larger cache node increases hourly cost and does not discount the three-year steady workload.`,
    3: `Daily manual snapshots add snapshot storage charges and management effort without lowering node cost.`
  };
  why[`cost-85`] = {
    1: `Aurora Serverless v2 scales compute capacity; it does not change per-I/O pricing to make an I/O-heavy bill predictable.`,
    2: `Aurora Global Database adds cross-Region replication for DR and increases cost without addressing I/O pricing.`,
    3: `RDS Provisioned IOPS storage is not an Aurora storage option, so it cannot replace Aurora's I/O charges.`
  };
  why[`cost-86`] = {
    0: `io2 costs more than io1 and does not reduce storage cost for the required 3,000 IOPS, 500 GB workload.`,
    2: `st1 HDD is for throughput-oriented infrequent data and cannot deliver the required database IOPS performance.`,
    3: `gp2 is older SSD storage with lower baseline performance and costs more than gp3 for this capacity.`
  };
  why[`cost-87`] = {
    0: `Moving a DynamoDB table to S3 requires redesign and loses the database API; it is not a cost action.`,
    1: `A second Multi-AZ standby adds another billable replica without improving the steady MySQL workload's price.`,
    4: `On-demand mode costs more for predictable traffic and does not use the provisioned capacity discount.`
  };
  why[`cost-88`] = {
    0: `An S3 gateway endpoint routes S3 traffic only and cannot carry SQS API calls away from the NAT gateway.`,
    2: `An internet gateway requires public addressing and does not provide private access to the SQS endpoint.`,
    3: `An egress-only internet gateway applies only to IPv6 outbound internet traffic, not private SQS access.`
  };
  why[`cost-89`] = {
    0: `A NAT instance still processes the traffic and adds instance management cost, so it does not eliminate NAT charges.`,
    1: `Direct Connect provides private connectivity to on-premises, not an endpoint path to DynamoDB from the VPC.`,
    2: `An internet gateway does not provide the private route that avoids NAT processing for DynamoDB traffic.`
  };
  why[`cost-90`] = {
    1: `Adding a fourth NAT gateway increases hourly NAT charges and does not reduce the VPC's fixed network cost.`,
    2: `An internet gateway does not perform NAT for private subnets, so outbound internet access would break.`,
    3: `S3 Transfer Acceleration speeds S3 transfers and adds charges; it is unrelated to NAT gateway costs.`
  };
  why[`cost-91`] = {
    0: `Replicating to a third Region multiplies storage and transfer costs for data that is mostly not critical.`,
    1: `Transfer Acceleration speeds replication transfers and adds charges but does not reduce the amount of data replicated.`,
    3: `S3 One Zone-IA is not a permitted destination for replication and would not reduce replication transfer costs.`
  };
  why[`cost-92`] = {
    0: `Origin Access Control secures access to the S3 origin and does not affect CloudFront edge data-transfer pricing.`,
    2: `Field-level encryption protects specific form fields and adds processing; it cannot reduce CloudFront transfer cost.`,
    3: `Real-time logs add logging charges and do not change which edge locations serve users or the price class.`
  };
  why[`cost-93`] = {
    0: `Signed URLs control access to content and do not reduce the bytes transferred for JSON responses.`,
    1: `Lambda@Edge origin rewrites add edge compute charges and do not compress the response payload.`,
    3: `Real-time logs add logging cost and provide no reduction in data transfer for the JSON responses.`
  };
  why[`cost-94`] = {
    0: `Enabling Transfer Acceleration in more Regions increases the extra acceleration charges rather than removing them.`,
    1: `Requester Pays shifts request and transfer charges to the requester but does not stop the acceleration charge for same-Region uploads.`,
    2: `Larger multipart upload parts do not remove Transfer Acceleration charges for same-Region uploads.`
  };
  why[`cost-95`] = {
    1: `Creating a second Transit Gateway in each account doubles gateway charges and attachments instead of reducing them.`,
    2: `Internet gateways do not provide private routing between VPCs and on-premises for the 20 accounts.`,
    3: `S3 Transfer Acceleration is unrelated to Transit Gateway connectivity and adds S3 transfer charges.`
  };
  why[`cost-96`] = {
    0: `CloudWatch Logs ingestion and retention are the expensive costs the team wants to avoid for a year of flow logs.`,
    2: `CloudTrail records API activity, not VPC Flow Logs, and does not solve the log storage cost issue.`,
    3: `Amazon Inspector scans for vulnerabilities; it cannot store or query VPC Flow Logs.`
  };
  why[`cost-97`] = {
    0: `Shortening the cache TTL to 60 seconds causes more origin fetches and increases the charges the team wants to reduce.`,
    1: `Adding origin servers increases origin cost and does not reduce repeated origin fetches.`,
    3: `Field-level encryption protects form data and adds processing; it has no effect on cache hit ratio or origin fetches.`
  };
  why[`cost-98`] = {
    1: `A second NAT gateway in us-east-1b still exposes cross-AZ traffic from the us-east-1a instances and adds hourly cost.`,
    2: `An internet gateway does not NAT private subnet traffic and does not address the cross-AZ NAT charge.`,
    3: `S3 Transfer Acceleration applies to S3 transfers and has no effect on the NAT gateway's cross-AZ data processing.`
  };
  why[`cost-99`] = {
    0: `A second Transit Gateway adds another hourly gateway charge and still incurs per-GB processing for the VPC-to-VPC traffic.`,
    1: `Routing through a NAT gateway adds NAT processing and data transfer charges rather than removing Transit Gateway fees.`,
    3: `Direct Connect connects on-premises networks; it does not replace the Transit Gateway path between two VPCs in one Region.`
  };
  why[`cost-100`] = {
    1: `Assigning an additional Elastic IP to each instance doubles public IPv4 addresses and increases the hourly charge.`,
    2: `S3 Transfer Acceleration affects S3 transfers, not the public IPv4 charges for EC2 outbound calls.`,
    3: `Public DNS names do not eliminate public IPv4 addresses or their hourly charges, and they do not consolidate the allowlisted IP.`
  };
  why[`cost-101`] = {
    0: `Keeping endpoints in all six subnets preserves the per-AZ endpoint hourly charges while reducing NAT capacity is separate.`,
    2: `Gateway endpoints exist only for S3 and DynamoDB, so they cannot replace interface endpoints for all 10 services.`,
    3: `Removing all endpoints routes service traffic over NAT or the internet, likely increasing data-processing charges.`
  };
  why[`cost-102`] = {
    1: `Assigning more Elastic IPs creates more public IPv4 addresses, each carrying an hourly charge.`,
    2: `Placing a NAT gateway in every AZ adds hourly NAT charges and does not reduce public IPv4 charges.`,
    3: `S3 Transfer Acceleration adds transfer charges and has no effect on public IPv4 address billing.`
  };
  why[`cost-103`] = {
    0: `VPC peering has no per-GB data-processing fee; only data transfer charges apply, unlike a Transit Gateway.`,
    3: `Gateway VPC endpoints have no hourly charge per Availability Zone; only interface endpoints are billed hourly.`,
    4: `Data transferred out to the internet is billed per GB, so this assumption understates the design's cost.`
  };
  why[`cost-104`] = {
    0: `Adding a second NAT gateway in each AZ adds hourly NAT charges and leaves the service traffic still traversing NAT.`,
    1: `Transfer Acceleration speeds S3 transfers and adds charges without removing SQS, S3 or DynamoDB traffic from NAT.`,
    2: `Assigning public IPv4 addresses adds address charges and routes traffic through the internet instead of removing NAT charges.`
  };
  why[`cost-105`] = {
    0: `Total cost of ownership covers all costs of an asset over time, not the per-unit cost per streamed hour comparison.`,
    2: `Blended cost is a billing view averaging rates across usage; it is not a cost-per-unit efficiency metric.`,
    3: `Amortized cost spreads upfront commitments across the term; it reports spend timing, not cost per streamed hour.`
  };
  why[`cost-106`] = {
    0: `Cost Explorer analyzes actual spending and forecasts; it does not perform a structured architecture review.`,
    1: `AWS Pricing Calculator estimates costs for planned architectures but does not review best practices or prioritize improvements.`,
    2: `Trusted Advisor provides best-practice checks; it does not conduct a full Well-Architected workload review with improvement items.`
  };
  why[`cost-107`] = {
    1: `Increasing the size of every staging environment raises cost and leaves the long-lived idle capacity in place.`,
    2: `Buying one-year Reserved Instances for 25 environments locks in payment for capacity used only during sprints.`,
    3: `Detailed monitoring adds CloudWatch charges and does not reduce the idle time of 25 long-lived environments.`
  };
  why[`cost-108`] = {
    0: `Matching production sizes ignores that developers need only functional testing with small datasets, leaving over-provisioned cost.`,
    1: `Identical development stacks retain production Multi-AZ and instance size costs that the lower availability requirement does not justify.`,
    3: `Savings Plans discount eligible usage but do not address the over-sized, Multi-AZ development stack itself.`
  };
  why[`cost-109`] = {
    0: `A 24/7 Auto Scaling group with two minimum EC2 instances pays for idle compute every night.`,
    2: `A large EC2 instance runs continuously and pays for idle capacity between the few daily requests.`,
    3: `Two Multi-AZ instances behind an ALB carry always-on EC2 and load balancer charges despite negligible traffic.`
  };
  why[`cost-110`] = {
    0: `Committing to peak-sized capacity with three-year Reserved Instances locks in the cost of idle capacity outside noon.`,
    1: `Adding more instances raises cost and does not match capacity to the wide variation in ticket volume.`,
    2: `Dedicated Hosts add premium dedicated hardware cost while the fleet still stays sized for the noon peak.`
  };
  why[`cost-111`] = {
    1: `A lower invoice ignores the 20 hours of weekly patching and backup labor that the managed option removes.`,
    2: `Hourly instance rates omit operational labor, backup effort and risk, so the comparison would be incomplete.`,
    3: `Labor is a real cost of the self-managed database and must be included even though it is not on the AWS bill.`
  };
  why[`cost-112`] = {
    0: `One account with a single shared budget hides per-team spending and undermines accountability and workload isolation.`,
    1: `Moving workloads to the management account concentrates billing and operational activity where member accounts should isolate teams.`,
    3: `Organizing accounts by Region does not give each workload team its own cost and security boundary.`
  };
  why[`cost-113`] = {
    0: `Dedicated Hosts for sale capacity add premium cost year-round for capacity needed only during the sale.`,
    2: `Detailed monitoring adds charges and leaves the fleet sized for the sale running all year.`,
    3: `Three-year Reserved Instances for sale capacity commit to peak capacity that is unused most of the year.`
  };
  why[`cost-114`] = {
    1: `A larger EC2 instance and the ALB continue always-on compute and load balancer charges for a static site.`,
    2: `A second ALB adds load balancer cost and does not remove the EC2 instances serving static content.`,
    3: `Dedicated Hosts add expensive dedicated hardware for a low-traffic static site that needs no servers.`
  };
  why[`cost-115`] = {
    0: `A Compute Savings Plan discounts the instance's hourly rate but still pays for all the idle time between runs.`,
    1: `A larger EC2 instance costs more and remains idle for the ten-minute gap between 20-second jobs.`,
    2: `A Dedicated Host is even more expensive for this small scheduled job and still sits idle most of the time.`
  };
  why[`cost-116`] = {
    0: `Dedicated databases and clusters for hundreds of small customers would be expensive and leave capacity underutilized.`,
    2: `A single shared database with no tenant isolation could let customers access each other's data and harm large customers.`,
    3: `A separate account and dedicated cluster per customer multiplies overhead and cost for hundreds of small tenants.`
  };
  why[`cost-117`] = {
    1: `Keeping the EC2 instance running all day pays for idle time before and after the 20-minute report.`,
    2: `Three-year Dedicated Hosts commit substantial cost for a job that runs only nightly.`,
    3: `Detailed monitoring adds CloudWatch charges without reducing the always-on instance or warehouse cost.`
  };
  why[`cost-118`] = {
    0: `Centralizing costs in one opaque account and hiding data from engineers removes the visibility needed for accountability.`,
    1: `Requiring three-year commitments from every workload ignores usage patterns and can lock in wasteful spend.`,
    4: `An Organization has only one management account, so every team cannot have its own management account.`
  };
  why[`cost-119`] = {
    1: `A dedicated Direct Connect connection has port and cross-connect charges that are excessive for a few hours weekly.`,
    2: `A 10 Gbps hosted port is far more capacity and cost than the occasional low-volume office connection needs.`,
    3: `Global Accelerator improves application performance over the AWS network but does not provide the encrypted office-to-VPC connection.`
  };
  why[`cost-120`] = {
    0: `Direct Connect inbound transfer is not billed per GB, so charging both directions misstates the upload-heavy pattern.`,
    2: `Direct Connect inbound transfer is generally free; the charge applies to outbound transfer, not inbound.`,
    3: `Port hours and outbound data transfer are both charged; Direct Connect data transfer is not free.`
  };
  why[`cost-121`] = {
    0: `DataSync moves data between storage systems; it does not present S3 objects as low-latency local files.`,
    2: `Amazon EFS is a cloud file system in AWS; using it would not keep the files in S3 as required.`,
    3: `Snowball Edge is for bulk offline data transfer, not ongoing low-latency access to S3 files.`
  };
  why[`cost-122`] = {
    0: `DataSync transfers files to AWS but does not provide iSCSI block volumes or a local cache.`,
    1: `FSx for Windows File Server provides SMB file storage, not on-premises block volumes with snapshots in AWS.`,
    2: `S3 File Gateway presents object storage as files; it does not supply block volumes to on-premises applications.`
  };
  why[`cost-123`] = {
    1: `S3 File Gateway exposes files over SMB or NFS and does not provide a virtual tape library interface.`,
    2: `DataSync transfers files and does not emulate tape drives for existing backup software.`,
    3: `Volume Gateway provides block storage volumes, not virtual tapes stored in AWS for backup software.`
  };
  why[`cost-124`] = {
    0: `Snowball Edge is for offline bulk transfer, not scheduled nightly incremental synchronization over the network.`,
    1: `S3 File Gateway provides local file access to S3; it does not run scheduled verified file transfers.`,
    3: `Tape Gateway is for virtual tape backups, not incremental NFS-to-S3 file synchronization.`
  };
  why[`cost-125`] = {
    0: `At 200 Mbps, DataSync over the internet cannot move 80 TB within 10 days because the link is too slow.`,
    2: `S3 File Gateway provides local file access and does not accelerate bulk migration within the deadline.`,
    3: `A 200 Mbps hosted Direct Connect still cannot transfer 80 TB within 10 days and adds port cost.`
  };
  why[`cost-126`] = {
    0: `Amazon Data Lifecycle Manager automates EBS snapshots and AMIs, not RDS and DynamoDB backups in one policy.`,
    1: `S3 Lifecycle manages S3 object retention, not EBS, RDS and DynamoDB backups.`,
    2: `AWS Config evaluates configuration compliance; it is not a centralized backup and copy service.`
  };
  why[`cost-127`] = {
    1: `More frequent backups increase the number of stored recovery points and raise backup storage cost.`,
    2: `Daily cross-Region copies duplicate storage and add transfer charges for backups that are rarely restored.`,
    3: `Longer hot retention keeps backups in the more expensive storage tier instead of moving them to cold storage.`
  };
  why[`cost-128`] = {
    0: `A second Direct Connect connection at another location provides diversity but costs much more than a VPN backup.`,
    1: `A second Direct Connect connection in the same location adds port and cross-connect cost without the lowest incremental cost.`,
    3: `Global Accelerator optimizes application traffic but does not provide a private backup path to AWS for the data center.`
  };
  why[`cost-129`] = {
    0: `A dedicated 10 Gbps connection provides far more capacity than 200 Mbps and leaves expensive unused port capacity.`,
    2: `A dedicated 1 Gbps connection is still larger than needed and sharing it across 10 accounts does not avoid unused capacity cost.`,
    3: `AWS Client VPN connects remote users, not the company's site-to-site data center private connectivity.`
  };
  why[`cost-130`] = {
    0: `S3 File Gateway is for ongoing local file access, not the best one-time 100 TB bulk move.`,
    2: `Direct Connect provides a network link but does not automatically schedule the nightly incremental synchronization.`,
    4: `CloudFront is a content delivery network and cannot synchronize files from the data center.`
  };
})();
