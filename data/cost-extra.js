(function () {
  const q = window.SAA_DATA.questions;
  q.push(
    // ───────────────────────────── Cost visibility ─────────────────────────────
    {
      id: `cost-25`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `A company tags new EC2 instances and S3 buckets with 'Team' and 'Project', but the tags do not appear as dimensions in its monthly billing reports. What must be done first?`,
      options: [`Enable CloudTrail data events for the tagged resources`, `Activate the user-defined cost allocation tags in the Billing and Cost Management console`, `Add the tags to an S3 bucket policy`, `Create a Savings Plan and tag it with the same values`],
      correct: [1],
      explanation: `Cost allocation tags must be activated before they become available as cost dimensions in billing reports and Cost Explorer. CloudTrail and bucket policies do not change billing data.`
    },
    {
      id: `cost-26`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `A FinOps analyst in the management account needs to find which of 60 member accounts caused a 40% increase in S3 costs last month. Which view should the analyst use?`,
      options: [`AWS Trusted Advisor`, `An AWS Budgets report`, `Cost Explorer grouped by linked account at the management account`, `Amazon S3 Storage Lens`],
      correct: [2],
      explanation: `Cost Explorer in the management account can group and filter costs by linked account, which isolates the member account driving the increase. Storage Lens reports storage usage and activity, not linked-account billing.`
    },
    {
      id: `cost-27`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `The platform team pays for a shared NAT gateway, centralized logging and Enterprise Support. Finance wants these shared costs split across product teams using rules, without tagging every individual resource. Which feature should be used?`,
      options: [`AWS Cost Categories`, `AWS Budgets`, `AWS Cost Anomaly Detection`, `Amazon S3 Storage Lens`],
      correct: [0],
      explanation: `AWS Cost Categories provide rule-based groupings that can split shared costs across teams or cost centers. Budgets and anomaly detection alert on spend, and Storage Lens reports S3 usage.`
    },
    {
      id: `cost-28`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `A gaming company wants to be alerted within hours when daily spend on a service jumps far above its normal pattern, without defining a fixed budget threshold. Which feature fits?`,
      options: [`AWS Budgets`, `AWS Trusted Advisor`, `AWS Cost Explorer forecasting`, `AWS Cost Anomaly Detection`],
      correct: [3],
      explanation: `Cost Anomaly Detection uses machine learning to establish spend baselines and alerts on unusual patterns without a fixed threshold. A budget requires a threshold that the team does not want to define.`
    },
    {
      id: `cost-29`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `The CFO wants month-end reports to spread upfront Reserved Instance and Savings Plan fees evenly over the commitment period instead of showing the whole fee on the purchase date. Which cost view should be used?`,
      options: [`Unblended cost`, `Blended cost`, `Amortized cost`, `List cost`],
      correct: [2],
      explanation: `Amortized cost distributes upfront commitment fees across the term so each month reflects the effective cost. Unblended cost records the upfront charge when it occurs.`
    },
    {
      id: `cost-30`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `A development team's monthly spend is forecast to reach its $2,000 budget limit. The platform team wants EC2 instances tagged 'Environment=dev' stopped automatically when the forecast reaches 100%. What should be configured?`,
      options: [`An EC2 Auto Scaling scheduled action`, `An AWS Budgets action attached to a cost budget`, `An S3 Lifecycle rule`, `A Trusted Advisor alarm`],
      correct: [1],
      explanation: `AWS Budgets can run budget actions, such as stopping tagged EC2 instances, when an actual or forecast threshold is met. Auto Scaling schedules change capacity but are not driven by budget forecasts.`
    },
    {
      id: `cost-31`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `The FinOps team wants an alert when the share of eligible compute covered by Savings Plans falls below 65% so it can review the commitment. Which AWS Budgets budget type should be created?`,
      options: [`Cost budget`, `Usage budget`, `Reservation utilization budget`, `Savings Plans coverage budget`],
      correct: [3],
      explanation: `A Savings Plans coverage budget tracks the percentage of eligible usage covered by Savings Plans and alerts when coverage drops. A reservation utilization budget tracks RI usage instead.`
    },
    {
      id: `cost-32`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `A finance analyst who works for one product team needs to view that team's AWS costs in Cost Explorer, but must not see other member accounts' spending. The company uses AWS Organizations. What should be done?`,
      options: [`Grant her IAM permissions in the member account and keep linked-account Cost Explorer access disabled`, `Give her root user credentials for the management account`, `Add her to an IAM group in every member account`, `Attach AdministratorAccess to her user in the management account`],
      correct: [0],
      explanation: `IAM permissions in a member account can scope Cost Explorer access to that account, while the management account keeps linked-account access disabled. Granting broader access would expose other accounts' costs.`
    },
    {
      id: `cost-33`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `An organization wants to prevent member accounts from launching GPU instance types, except in one approved machine learning account. The control must deny only those instance types. What should be used?`,
      options: [`An IAM permissions boundary attached to every role in all accounts`, `A service control policy attached to the OUs of the non-approved accounts that denies those instance types`, `A security group rule that blocks the GPU ports`, `An AWS WAF rule that blocks GPU instance launches`],
      correct: [1],
      explanation: `A service control policy on the OUs of the non-approved accounts can deny launches of specific EC2 instance types while allowing everything else. Security groups and WAF do not control instance types.`
    },
    {
      id: `cost-34`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `A company wants a quick account-wide list of cost waste such as idle load balancers, unassociated Elastic IP addresses and underutilized RDS instances before its quarterly review. Which service should it check first?`,
      options: [`AWS Config`, `Amazon Inspector`, `AWS Artifact`, `AWS Trusted Advisor`],
      correct: [3],
      explanation: `AWS Trusted Advisor includes cost optimization checks for idle load balancers, unassociated Elastic IP addresses and underutilized databases. Config and Inspector focus on configuration and security findings.`
    },
    {
      id: `cost-35`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `Finance requires every RDS instance and EBS volume to carry a 'CostCenter' tag. The team wants noncompliant resources detected and automatically tagged with a default value. Which AWS service should be used?`,
      options: [`AWS Config with a required-tags managed rule and remediation`, `AWS CloudTrail with an event selector`, `Amazon GuardDuty with a suppression rule`, `AWS Artifact with a report`],
      correct: [0],
      explanation: `AWS Config can evaluate required tags and run remediation actions that apply the missing tag. CloudTrail only records API activity, and GuardDuty detects threats.`
    },
    {
      id: `cost-36`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `Before buying a commitment, a company wants AWS's estimate of how much it could save and what commitment to make based on its recent compute usage. Where should it look?`,
      options: [`AWS Cost Anomaly Detection`, `AWS Compute Optimizer rightsizing recommendations`, `Cost Explorer Savings Plans purchase recommendations`, `AWS Budgets forecast alerts`],
      correct: [2],
      explanation: `Cost Explorer provides Savings Plans purchase recommendations with estimated savings based on historical usage. Compute Optimizer recommends resource sizes, not commitment levels.`
    },
    {
      id: `cost-37`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `single`,
      stem: `A platform team runs multiple teams' pods on shared EKS node groups and wants pod-level cost data for chargeback. Which capability should be enabled?`,
      options: [`Amazon GuardDuty EKS audit logging`, `Split cost allocation data for EKS in the AWS Cost and Usage Report`, `EKS control plane logging to CloudWatch Logs`, `The Kubernetes Cluster Autoscaler`],
      correct: [1],
      explanation: `Split cost allocation data attributes shared EKS node costs to pods and is available through the AWS Cost and Usage Report. Control plane logging and GuardDuty do not produce pod-level billing data.`
    },
    {
      id: `cost-38`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `multi`,
      stem: `A cloud governance team wants costs attributable to business units and wants proactive alerts when spend deviates from normal patterns. Which two AWS capabilities should it use?`,
      options: [`Activate cost allocation tags and use them as cost dimensions`, `Amazon GuardDuty for billing anomalies`, `AWS Cost Anomaly Detection with alert subscriptions`, `AWS Compute Optimizer to detect billing anomalies`, `Amazon S3 Storage Lens for billing anomalies`],
      correct: [0, 2],
      explanation: `Cost allocation tags provide attribution, and Cost Anomaly Detection learns normal spend and alerts on deviations. GuardDuty, Compute Optimizer and Storage Lens do not provide billing anomaly alerts.`
    },
    {
      id: `cost-39`,
      domain: `cost`,
      topic: `cost-visibility`,
      type: `multi`,
      stem: `A company wants to enforce 'Environment' and 'Owner' tags on new EC2 instances and RDS databases, and allow a support team to correct missing tags after creation. Which two controls should be used together?`,
      options: [`Activating the tags as cost allocation tags`, `A service control policy with aws:RequestTag conditions that denies creation without the tags`, `An S3 bucket policy with a tag condition`, `AWS Config required-tags rules with remediation actions`, `AWS Trusted Advisor tag checks`],
      correct: [1, 3],
      explanation: `An SCP with RequestTag conditions can block creation without required tags, while AWS Config detects existing noncompliance and can remediate it. Activating tags only affects reporting.`
    },

    // ───────────────────────────── Cost compute ─────────────────────────────
    {
      id: `cost-40`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A web tier runs 20 instances continuously and scales to 60 during weekday peaks. The company wants to reduce cost without guessing the peak. How should it apply a Compute Savings Plan?`,
      options: [`Commit to the 60-instance peak for the term`, `Commit to nightly capacity only`, `Commit to the 20-instance steady baseline and cover the burst with On-Demand or Spot`, `Avoid Savings Plans and use Dedicated Hosts`],
      correct: [2],
      explanation: `Savings Plans discount a committed hourly spend, so committing to the steady minimum captures savings without overcommitting for burst capacity. Committing to the peak would pay for unused capacity.`
    },
    {
      id: `cost-41`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A stateless service runs on Spot Instances behind an Application Load Balancer. The team wants to reduce the chance that many instances are reclaimed at once. Which change is most effective?`,
      options: [`Use one large Spot instance type in one Availability Zone`, `Diversify across several instance types and Availability Zones in a mixed instances policy`, `Purchase zonal Reserved Instances for the Spot capacity`, `Disable load balancer health checks`],
      correct: [1],
      explanation: `Diversifying instance types and Availability Zones reduces correlated Spot interruptions. Reserved Instances do not cover Spot capacity, and health checks are still needed.`
    },
    {
      id: `cost-42`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A startup runs 15 EC2 development instances from 09:00 to 18:00 on weekdays, but they remain running overnight and on weekends. The team is considering a 1-year reservation. What should it do first?`,
      options: [`Schedule the instances to stop outside working hours and right-size them before purchasing commitments`, `Purchase 3-year All Upfront Reserved Instances for all 15 instances`, `Convert the instances to Dedicated Hosts`, `Enable detailed monitoring on all instances`],
      correct: [0],
      explanation: `Dev/test workloads that run only during business hours should be stopped when idle, and commitments should then be based on the remaining steady usage. A reservation would lock in the idle hours.`
    },
    {
      id: `cost-43`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A company bought several 3-year Standard Reserved Instances for a fleet that was migrated to containers last quarter. The RIs are no longer used. What can it do to recover some cost?`,
      options: [`Cancel the RIs and receive a full refund`, `Sell the unused Standard RIs on the Reserved Instance Marketplace`, `Convert them to Savings Plans automatically`, `Transfer them to another AWS account for free`],
      correct: [1],
      explanation: `Standard Reserved Instances can be sold on the Reserved Instance Marketplace to other AWS customers. RIs cannot simply be cancelled or converted into Savings Plans.`
    },
    {
      id: `cost-44`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A compliance report runs for 12 hours once a month and cannot be interrupted. The company wants the lowest-cost compute option for this job. What should it use?`,
      options: [`A 3-year Compute Savings Plan`, `A 1-year Standard Reserved Instance`, `Spot Instances with a checkpoint`, `On-Demand Instances for the run`],
      correct: [3],
      explanation: `A commitment or Spot is a poor fit for a 12-hour monthly job that cannot be interrupted. On-Demand matches the short, infrequent runtime without paying for unused capacity.`
    },
    {
      id: `cost-45`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `AWS Compute Optimizer recommends downsizing an EC2 instance, but the application is already using most of its memory. What is the most likely reason the recommendation is unreliable?`,
      options: [`Compute Optimizer does not analyze CPU utilization`, `The instance is running Windows rather than Linux`, `Memory metrics are not available unless the CloudWatch agent or another agent publishes them`, `Compute Optimizer only analyzes Spot Instances`],
      correct: [2],
      explanation: `Compute Optimizer relies on CloudWatch metrics, and memory utilization is not available by default. Without the CloudWatch agent, the recommendation may be based only on CPU, network and disk metrics.`
    },
    {
      id: `cost-46`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A team runs fault-tolerant ECS Fargate batch workers that can be interrupted and restarted. The workers are not latency sensitive. Which option can lower Fargate compute cost?`,
      options: [`Fargate Spot for interruption-tolerant tasks`, `Dedicated Hosts for Fargate`, `Converting tasks to EC2 with Dedicated Instances`, `Reserved Instances for Fargate`],
      correct: [0],
      explanation: `Fargate Spot offers discounted capacity for interruption-tolerant tasks. Fargate does not support Dedicated Hosts or Reserved Instances.`
    },
    {
      id: `cost-47`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A company wants machine-learning-based recommendations for over-provisioned EC2 instances, underutilized EBS volumes and Lambda functions across its accounts. Which service should it use?`,
      options: [`AWS Trusted Advisor`, `AWS Budgets`, `Amazon Inspector`, `AWS Compute Optimizer`],
      correct: [3],
      explanation: `Compute Optimizer analyzes utilization metrics and provides rightsizing and idle-resource recommendations across services including EC2, EBS and Lambda. Trusted Advisor checks a smaller set of best practices.`
    },
    {
      id: `cost-48`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A steady workload runs in an Auto Scaling group across three Availability Zones. Finance wants a commitment discount but expects the application to shift capacity between AZs as load changes. Which Reserved Instance scoping provides the needed flexibility?`,
      options: [`Zonal Reserved Instances`, `Regional Reserved Instances`, `Dedicated Host reservations`, `Convertible Reserved Instances limited to one AZ`],
      correct: [1],
      explanation: `Regional Reserved Instances provide AZ flexibility and apply the discount across the Region. Zonal RIs reserve capacity in a specific AZ and are less flexible.`
    },
    {
      id: `cost-49`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A company expects to keep a steady EC2 workload for three years but may move from a general-purpose instance family to a memory-optimized family next year. It wants a commitment discount with exchange flexibility. Which option fits?`,
      options: [`Convertible Reserved Instances`, `Standard Reserved Instances`, `Spot Instances`, `Dedicated Hosts`],
      correct: [0],
      explanation: `Convertible Reserved Instances can be exchanged for other instance families, operating systems or tenancy with a change in commitment. Standard RIs and Savings Plans do not offer family exchange.`
    },
    {
      id: `cost-50`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A company has cash available and wants the largest discount on a 3-year EC2 commitment. It can pay the full amount upfront. Which Savings Plan payment option typically offers the biggest discount?`,
      options: [`No Upfront`, `Partial Upfront`, `All Upfront`, `Monthly On-Demand`],
      correct: [2],
      explanation: `All Upfront gives the lowest hourly rate and largest discount, while No Upfront has the smallest. Monthly On-Demand is not a Savings Plan payment option.`
    },
    {
      id: `cost-51`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A steady Linux web service is built on EC2 and can be rebuilt for ARM64. The company wants to reduce compute cost without changing its availability or scaling design. Which change is most likely to help?`,
      options: [`Increase the instance size to improve CPU efficiency`, `Move the service to Dedicated Hosts`, `Enable detailed CloudWatch monitoring`, `Migrate to Graviton-based instances`],
      correct: [3],
      explanation: `Graviton instances generally offer better price-performance than comparable x86 instances for Linux workloads that can be recompiled for ARM64. Dedicated Hosts and larger instances do not reduce cost.`
    },
    {
      id: `cost-52`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A research team submits dozens of independent simulation jobs each evening through AWS Batch. Jobs can be restarted and have no deadline. What should the compute environment use to reduce cost?`,
      options: [`Spot Instances with retries for interrupted jobs`, `Dedicated Hosts`, `On-Demand Instances with a 3-year reservation`, `A single large instance running 24/7`],
      correct: [0],
      explanation: `AWS Batch can use Spot for interruption-tolerant jobs, and job retries handle interruptions at a steep discount. Reserved or always-on capacity would pay for idle hours.`
    },
    {
      id: `cost-53`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A team buys a three-year Compute Savings Plan and assumes it guarantees that a particular EC2 instance type will be available in its preferred Availability Zone for an unplanned launch. Which statement is correct?`,
      options: [`The plan guarantees capacity in every Availability Zone for the named instance type.`, `The plan is a billing discount; it does not reserve capacity.`, `The plan applies only to Fargate tasks and not to EC2.`, `The plan automatically creates a Dedicated Host reservation.`],
      correct: [1],
      explanation: `Compute Savings Plans provide a discounted rate for eligible compute usage; they do not reserve capacity. On-Demand Capacity Reservations are the dedicated capacity-reservation mechanism.`
    },
    {
      id: `cost-54`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A company's EC2 usage has a predictable weekly pattern but varies seasonally, and finance wants to commit to a Savings Plan. What should the commitment be based on?`,
      options: [`The highest usage hour of the year`, `The minimum steady-state usage the company is confident it will run for the whole term`, `The average usage during the busiest quarter only`, `The cost of all On-Demand instances regardless of usage`],
      correct: [1],
      explanation: `Savings Plans apply to hourly usage up to the commitment, and unused commitment is still charged. Sizing to a conservative steady-state baseline avoids paying for unused capacity.`
    },
    {
      id: `cost-55`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `single`,
      stem: `A company has 12 accounts in one AWS Organization with consolidated billing. It wants one Compute Savings Plan purchase to discount EC2 and Lambda usage in all 12 accounts. Is this possible?`,
      options: [`No; Savings Plans apply only to the purchasing account`, `No; each account must buy its own Savings Plan`, `Yes, but only if every account moves to a single Region`, `Yes; a Savings Plan applies across accounts in the Organization's consolidated billing family`],
      correct: [3],
      explanation: `Savings Plans are shared across accounts in the same consolidated billing family, so one purchase can cover eligible usage in all 12 accounts. Region consolidation is not required.`
    },
    {
      id: `cost-56`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `multi`,
      stem: `A startup runs a stateless API on a fixed fleet of On-Demand instances. Traffic is low at night, and the instances are much larger than needed. Which two changes reduce compute cost while keeping the API available?`,
      options: [`Right-size the instances based on observed CPU, memory and network utilization`, `Use scheduled scaling to reduce capacity outside peak hours`, `Enable detailed monitoring on every instance`, `Increase the instance size to reduce the number of instances`, `Move the fleet to Dedicated Hosts`],
      correct: [0, 1],
      explanation: `Rightsizing removes over-provisioning, and scheduled scaling aligns capacity with the daily demand curve. Detailed monitoring and Dedicated Hosts add cost.`
    },
    {
      id: `cost-57`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `multi`,
      stem: `A media company plans to run its nightly transcoding batch on Spot Instances to cut costs. Which two design practices make the workload resilient to Spot interruptions?`,
      options: [`Run the only copy of a stateful database on Spot`, `Assume Spot instances will never be reclaimed once running`, `Checkpoint in-progress work to durable storage so jobs can resume`, `Use a single instance type in a single Availability Zone`, `Diversify the fleet across instance types and Availability Zones`],
      correct: [2, 4],
      explanation: `Checkpointing allows interrupted work to resume, and diversification reduces correlated capacity reclaims. Spot is not suited to a single stateful database with no replicas.`
    },
    {
      id: `cost-58`,
      domain: `cost`,
      topic: `cost-compute`,
      type: `multi`,
      stem: `A company runs steady Lambda traffic and fault-tolerant Fargate batch tasks. It wants to lower the bill without changing application behavior. Which two options should it use?`,
      options: [`Purchase EC2 Instance Savings Plans for Lambda`, `Purchase a Compute Savings Plan for the steady Lambda and Fargate usage`, `Use Fargate Spot for the fault-tolerant batch tasks`, `Use Reserved Instances for Lambda`, `Use Dedicated Hosts for Lambda`],
      correct: [1, 2],
      explanation: `Compute Savings Plans cover steady Lambda and Fargate usage, and Fargate Spot discounts interruption-tolerant tasks. Lambda and Fargate do not support Reserved Instances or Dedicated Hosts.`
    },

    // ───────────────────────────── Cost storage ─────────────────────────────
    {
      id: `cost-59`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A company generates thumbnail images that can be regenerated from the original photos. The thumbnails are accessed a few times a quarter and must be available in milliseconds, but the team can accept the loss of a single Availability Zone. Which storage class is most cost-effective?`,
      options: [`S3 Standard`, `S3 One Zone-IA`, `S3 Glacier Flexible Retrieval`, `S3 Glacier Deep Archive`],
      correct: [1],
      explanation: `One Zone-IA stores data in a single AZ at lower cost than Standard-IA and supports immediate access, which fits regenerable data with AZ-loss tolerance. Glacier classes do not provide millisecond access.`
    },
    {
      id: `cost-60`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `Compliance archives are accessed about four times a year, and auditors require retrieval in milliseconds when requested. The company wants the lowest storage cost that supports immediate retrieval. Which S3 class fits?`,
      options: [`S3 Standard`, `S3 Standard-IA`, `S3 Glacier Instant Retrieval`, `S3 Glacier Deep Archive`],
      correct: [2],
      explanation: `Glacier Instant Retrieval is designed for long-lived archives accessed about once a quarter that still need millisecond access. Deep Archive cannot retrieve instantly.`
    },
    {
      id: `cost-61`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `An S3 bucket's storage bill is higher than expected. The team finds many incomplete multipart uploads from failed uploads. Which lifecycle action should they add?`,
      options: [`Abort incomplete multipart uploads after a set number of days`, `Transition noncurrent versions to Glacier`, `Expire current object versions after one day`, `Enable S3 Transfer Acceleration`],
      correct: [0],
      explanation: `Lifecycle rules can abort incomplete multipart uploads after a specified number of days, removing the stored parts that are billed. Transitioning noncurrent versions does not address those parts.`
    },
    {
      id: `cost-62`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A versioned S3 bucket holds compliance documents. Older versions are rarely needed, but they are accumulating and increasing the bill. Which lifecycle action should be configured?`,
      options: [`Disable versioning on the bucket`, `Add a bucket policy that denies PutObject`, `Enable S3 Cross-Region Replication`, `Expire noncurrent object versions after a defined period`],
      correct: [3],
      explanation: `Expiring noncurrent versions lets the lifecycle rule remove old versions while preserving the required current objects. Disabling versioning does not delete versions that already exist.`
    },
    {
      id: `cost-63`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A company keeps EBS snapshots for audit purposes for one year. Restores are needed only in an emergency and can take up to 48 hours. The company wants the lowest snapshot storage cost. Which option fits?`,
      options: [`Keep all snapshots in the standard snapshot tier`, `Move snapshots to the EBS Snapshots Archive tier`, `Copy snapshots to instance store`, `Convert snapshots to EBS io2 volumes`],
      correct: [1],
      explanation: `The EBS Snapshots Archive tier is for rarely restored snapshots retained for long periods and offers lower cost with a longer restore time. Standard snapshots are billed at the higher standard rate.`
    },
    {
      id: `cost-64`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A team manually deletes old EBS snapshots each month, but has missed some, and storage costs have grown. The team wants an automated retention policy for snapshots. Which service should it use?`,
      options: [`AWS Backup Vault Lock`, `Amazon S3 Lifecycle`, `Amazon Data Lifecycle Manager`, `AWS Config`],
      correct: [2],
      explanation: `Amazon Data Lifecycle Manager automates the creation, retention and deletion of EBS snapshots and AMIs. S3 Lifecycle applies only to S3 objects.`
    },
    {
      id: `cost-65`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A company wants to know whether older S3 objects are rarely accessed enough to move from Standard to a cheaper class before it creates lifecycle rules. Which feature should it use?`,
      options: [`S3 Inventory`, `S3 Storage Lens`, `S3 Object Lock`, `S3 Storage Class Analysis`],
      correct: [3],
      explanation: `S3 Storage Class Analysis observes access patterns and recommends when to transition objects. Inventory reports object metadata, and Object Lock prevents deletion.`
    },
    {
      id: `cost-66`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A company with hundreds of S3 buckets wants an account-wide dashboard showing storage usage and activity by bucket, prefix and storage class so it can prioritize cost cleanup. Which service should it use?`,
      options: [`Amazon S3 Storage Lens`, `AWS Cost Anomaly Detection`, `Amazon Macie`, `AWS Backup`],
      correct: [0],
      explanation: `S3 Storage Lens aggregates storage and activity metrics across the organization and provides insights and recommendations. Macie classifies sensitive data, and Cost Anomaly Detection alerts on spend.`
    },
    {
      id: `cost-67`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A shared NFS file system for a research team holds 20 TB of data, but most files are accessed only a few times a quarter. The team wants to lower storage cost while keeping the data in EFS. What should it do?`,
      options: [`Move the data to EBS gp3 volumes`, `Use the EFS Infrequent Access storage class with a lifecycle policy`, `Enable EFS burst credits`, `Convert the file system to FSx for Lustre persistent`],
      correct: [1],
      explanation: `EFS lifecycle management can move files that have not been accessed for a set period to the Infrequent Access class, reducing storage cost. EBS volumes are not a shared NFS file system.`
    },
    {
      id: `cost-68`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A batch worker processes temporary data that is copied to S3 at the end of each job. Losing the local scratch data would only require reprocessing. Which storage is most cost-effective for the scratch data?`,
      options: [`Provisioned IOPS EBS volume`, `EFS Standard`, `Instance store`, `S3 Standard-IA mounted as a file system`],
      correct: [2],
      explanation: `Instance store comes with the instance at no additional volume cost and is suitable for temporary, reproducible scratch data. EBS and EFS are billed separately.`
    },
    {
      id: `cost-69`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A pipeline writes temporary objects to S3 and deletes them after 10 days. The objects must be immediately available while they exist. Which storage class avoids minimum-duration charges for this short-lived data?`,
      options: [`S3 Standard-IA`, `S3 One Zone-IA`, `S3 Glacier Instant Retrieval`, `S3 Standard`],
      correct: [3],
      explanation: `Standard-IA and One Zone-IA have a 30-day minimum billable duration, and Glacier classes have longer minimums. S3 Standard has no minimum duration.`
    },
    {
      id: `cost-70`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A development team stops its EC2 instances every night to save money, but the monthly bill still shows charges for those instances' disks. Why?`,
      options: [`Stopped instances continue to incur full On-Demand compute charges`, `Attached EBS volumes continue to be billed while the instances are stopped`, `Stopped instances automatically create new snapshots every night`, `Elastic IP addresses are billed as EBS storage`],
      correct: [1],
      explanation: `Stopping an instance stops compute billing, but its EBS volumes remain provisioned and billable. Unused volumes and snapshots should be cleaned up separately.`
    },
    {
      id: `cost-71`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `An HPC job needs a high-performance temporary file system for one week. The data is recreated from S3 at the start of each run and does not need to survive a failure. Which FSx for Lustre deployment is most cost-effective?`,
      options: [`Scratch deployment`, `Persistent deployment`, `FSx for Windows File Server on SSD`, `EFS Standard`],
      correct: [0],
      explanation: `FSx for Lustre scratch is designed for temporary, high-performance storage and costs less than a persistent deployment when data can be recreated. Persistent deployment is for data that must survive failures.`
    },
    {
      id: `cost-72`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A company stores rarely accessed, recreatable application artifacts in EFS. The workload runs in one Availability Zone and can tolerate loss of that zone. Which EFS choice minimizes storage cost?`,
      options: [`EFS Standard`, `EFS Standard with provisioned throughput`, `EFS One Zone-IA`, `EFS Standard with a 7-day lifecycle policy`],
      correct: [2],
      explanation: `EFS One Zone-IA stores data in one AZ at lower cost and is appropriate for recreatable data that does not require multi-AZ durability. Provisioned throughput adds cost.`
    },
    {
      id: `cost-73`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `single`,
      stem: `A 4 TB archive volume stores sequential log files that are read only a few times per quarter. Throughput of 80 MB/s is sufficient, and the team wants the lowest EBS storage cost. Which volume type should it use?`,
      options: [`General Purpose SSD (gp3)`, `Cold HDD (sc1)`, `Throughput Optimized HDD (st1)`, `Provisioned IOPS SSD (io2)`],
      correct: [1],
      explanation: `sc1 is the lowest-cost HDD-based EBS type and is intended for infrequently accessed, throughput-oriented data. gp3 and io2 are SSD volumes with higher storage costs.`
    },
    {
      id: `cost-74`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `multi`,
      stem: `A company stores application logs in S3. Logs are read occasionally during the first 30 days and only for audits after that, but must be retained for seven years. Which two lifecycle actions should be configured to reduce cost?`,
      options: [`Transition current versions to S3 Standard-IA after 30 days and to a Glacier class after 90 days`, `Enable S3 Transfer Acceleration`, `Replicate all objects synchronously to two additional Regions`, `Expire noncurrent versions and abort incomplete multipart uploads according to policy`, `Store all logs in S3 One Zone-IA for the full seven years`],
      correct: [0, 3],
      explanation: `Transitioning to cheaper classes lowers storage cost, and removing noncurrent versions and incomplete uploads deletes data that is still billed. Extra replication and Transfer Acceleration add cost.`
    },
    {
      id: `cost-75`,
      domain: `cost`,
      topic: `cost-storage`,
      type: `multi`,
      stem: `A company's EBS snapshot bill has grown because snapshots are never deleted. Most snapshots are kept for compliance and are rarely restored. Which two actions reduce snapshot cost?`,
      options: [`Take snapshots every hour instead of daily`, `Use Data Lifecycle Manager or AWS Backup to expire snapshots beyond the retention period`, `Convert snapshots to gp3 volumes held in the account`, `Enable EBS encryption on all snapshots`, `Move long-retained, rarely restored snapshots to the EBS Snapshots Archive tier`],
      correct: [1, 4],
      explanation: `Retention automation removes expired snapshots, and the archive tier lowers the cost of snapshots that are rarely restored. More frequent snapshots and encryption do not reduce storage charges.`
    },

    // ───────────────────────────── Cost database ─────────────────────────────
    {
      id: `cost-76`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A DynamoDB table has predictable, steady read and write traffic throughout the day and a clear daily peak. The team wants the lowest cost and can plan capacity. What should it use?`,
      options: [`Provisioned capacity with Application Auto Scaling`, `On-demand capacity`, `DynamoDB Accelerator (DAX) only`, `Global Tables`],
      correct: [0],
      explanation: `Provisioned mode is typically cheaper for predictable workloads, and Application Auto Scaling adjusts capacity to the traffic pattern. On-demand is for unpredictable traffic.`
    },
    {
      id: `cost-77`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A company expects a DynamoDB table's provisioned throughput to stay constant for the next three years. Which option can reduce the table's cost?`,
      options: [`Switch to on-demand mode`, `Enable point-in-time recovery`, `Purchase DynamoDB reserved capacity`, `Add a global secondary index`],
      correct: [2],
      explanation: `DynamoDB reserved capacity provides a discount for a committed amount of provisioned read and write capacity over one or three years. On-demand mode would remove the ability to use provisioned reserved capacity.`
    },
    {
      id: `cost-78`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A DynamoDB table stores historical customer records. Reads are infrequent, while storage is the dominant cost. The team wants to reduce the table's cost without changing its API. What should it use?`,
      options: [`DynamoDB Accelerator (DAX)`, `On-demand capacity mode`, `Global Tables`, `The DynamoDB Standard-Infrequent Access table class`],
      correct: [3],
      explanation: `The Standard-IA table class lowers storage cost for data that is accessed infrequently, trading higher throughput costs. It is transparent to the application.`
    },
    {
      id: `cost-79`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A development Aurora MySQL cluster is used only a few hours a week. The team wants capacity to scale down to zero when idle but needs relational semantics. Which option fits?`,
      options: [`A provisioned Aurora cluster with a read replica`, `Aurora Serverless v2 with minimum capacity set to 0 ACUs`, `Aurora provisioned with a larger instance class`, `Redshift Serverless`],
      correct: [1],
      explanation: `Aurora Serverless v2 scales capacity with demand and can be configured to scale to 0 ACUs when idle, which suits sporadic development workloads. Redshift Serverless is a data warehouse, not a relational OLTP database.`
    },
    {
      id: `cost-80`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A company runs a Redshift provisioned cluster continuously and expects the same node type and count for three years. Which purchase option is most cost-effective?`,
      options: [`Reserved nodes`, `On-demand nodes`, `Redshift Serverless`, `Spot nodes`],
      correct: [0],
      explanation: `Reserved nodes offer a significant discount for steady Redshift clusters committed for one or three years. Redshift Serverless is designed for variable demand.`
    },
    {
      id: `cost-81`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `An analytics team uses a provisioned Redshift cluster for two weeks at the end of each quarter and does not need it in between. What is the most direct way to reduce cost?`,
      options: [`Add more nodes to the cluster`, `Convert it to a Multi-AZ cluster`, `Pause the cluster when it is not needed and resume it for the quarter-end work`, `Enable concurrency scaling`],
      correct: [2],
      explanation: `Provisioned Redshift clusters can be paused during idle periods and resumed later, avoiding compute charges while paused. Storage charges continue while the cluster is paused.`
    },
    {
      id: `cost-82`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A company has an RDS for MySQL Multi-AZ instance and wants to offload reporting read queries to reduce load on the primary. Finance wants the lowest incremental cost. What should the company do?`,
      options: [`Query the Multi-AZ standby instance directly`, `Add a read replica and direct reporting queries to it`, `Enable Performance Insights`, `Increase the primary instance size`],
      correct: [1],
      explanation: `The Multi-AZ standby is not directly accessible for read traffic. A read replica provides a readable endpoint, though it adds cost.`
    },
    {
      id: `cost-83`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A development RDS PostgreSQL environment currently uses a Multi-AZ deployment even though downtime during AZ failure is acceptable. The team wants to reduce cost. Which change is appropriate?`,
      options: [`Replace it with DynamoDB`, `Enable storage encryption`, `Add a read replica`, `Convert it to a Single-AZ deployment`],
      correct: [3],
      explanation: `Multi-AZ maintains a standby replica for failover and costs more. Single-AZ is appropriate for development environments that can tolerate an AZ failure.`
    },
    {
      id: `cost-84`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A company runs a steady Redis cache on ElastiCache for three years with no expected change in node type. Which option reduces the cache cost?`,
      options: [`ElastiCache reserved nodes`, `ElastiCache Serverless`, `A larger cache node`, `Daily manual snapshots`],
      correct: [0],
      explanation: `ElastiCache reserved nodes provide a discount for steady cache workloads with a committed term. Serverless is designed for variable or less predictable traffic.`
    },
    {
      id: `cost-85`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `An I/O-intensive Aurora MySQL workload has highly variable read and write I/O and the team wants a more predictable database bill without moving off Aurora. Which option should it evaluate?`,
      options: [`Aurora I/O-Optimized`, `Aurora Serverless v2`, `Aurora Global Database`, `RDS Provisioned IOPS storage`],
      correct: [0],
      explanation: `Aurora I/O-Optimized replaces per-I/O charges with a more predictable pricing model for I/O-heavy workloads. Serverless scales compute, Global Database adds cross-Region replication, and RDS io storage is not an Aurora pricing option.`
    },
    {
      id: `cost-86`,
      domain: `cost`,
      topic: `cost-database`,
      type: `single`,
      stem: `A company's RDS for MySQL instance needs about 3,000 IOPS and 500 GB of storage. It currently uses io1 and wants to reduce storage cost without reducing performance. Which storage type is most cost-effective?`,
      options: [`Provisioned IOPS SSD (io2)`, `gp3`, `Throughput Optimized HDD (st1)`, `General Purpose SSD (gp2)`],
      correct: [1],
      explanation: `gp3 provides a baseline of 3,000 IOPS and 125 MB/s at a lower price than io1 or io2, with the option to provision more. st1 is for throughput-oriented, infrequently accessed data.`
    },
    {
      id: `cost-87`,
      domain: `cost`,
      topic: `cost-database`,
      type: `multi`,
      stem: `A company has a DynamoDB table with predictable traffic and an RDS for MySQL instance that runs constantly. Which two actions reduce database cost while keeping the same capacity and availability?`,
      options: [`Move the DynamoDB table to S3`, `Add a second Multi-AZ standby to the RDS instance`, `Use provisioned DynamoDB capacity with Application Auto Scaling`, `Purchase a Reserved DB Instance for the steady RDS workload`, `Switch DynamoDB to on-demand mode for the predictable traffic`],
      correct: [2, 3],
      explanation: `Provisioned DynamoDB capacity is cheaper for predictable traffic, and RDS Reserved Instances discount steady database compute. On-demand mode and an extra standby cost more.`
    },

    // ───────────────────────────── Cost network ─────────────────────────────
    {
      id: `cost-88`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A company's private-subnet workers poll an SQS queue through a NAT gateway. Data-processing charges are high because of the polling traffic. What should the company add to avoid the NAT gateway for this traffic?`,
      options: [`An S3 gateway VPC endpoint`, `An interface VPC endpoint for SQS`, `An internet gateway`, `An egress-only internet gateway`],
      correct: [1],
      explanation: `SQS is accessed through an interface VPC endpoint (PrivateLink), which keeps traffic off the NAT gateway. S3 gateway endpoints apply only to S3.`
    },
    {
      id: `cost-89`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `EC2 instances in a private subnet read and write a DynamoDB table in the same Region. The traffic currently goes through a NAT gateway. Which change removes NAT gateway processing charges for this traffic?`,
      options: [`Use a NAT instance instead of a NAT gateway`, `AWS Direct Connect`, `An internet gateway`, `A gateway VPC endpoint for DynamoDB`],
      correct: [3],
      explanation: `DynamoDB supports a gateway VPC endpoint, which is a route-table target with no additional hourly or data-processing charge. It avoids the NAT gateway for DynamoDB traffic.`
    },
    {
      id: `cost-90`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A development VPC spans three Availability Zones and has one NAT gateway in each AZ to support private subnets. The team accepts that an AZ failure may interrupt development and wants to reduce fixed network cost. What change should it make?`,
      options: [`Keep a single NAT gateway in one AZ and route all private subnets through it`, `Add a fourth NAT gateway`, `Replace NAT gateways with an internet gateway`, `Enable S3 Transfer Acceleration`],
      correct: [0],
      explanation: `Each NAT gateway has an hourly charge, so consolidating to one AZ for a non-production VPC reduces cost when AZ-level failure is acceptable. An internet gateway does not provide outbound NAT for private subnets.`
    },
    {
      id: `cost-91`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A company replicates a large S3 bucket to another Region for DR. Cross-Region replication and transfer costs are high, and only 20% of the data is critical. What should it do?`,
      options: [`Replicate the bucket to a third Region as well`, `Enable S3 Transfer Acceleration on both buckets`, `Use replication rules with prefix or tag filters to replicate only the critical data`, `Move the destination bucket to S3 One Zone-IA`],
      correct: [2],
      explanation: `S3 Replication supports prefix and tag filters, so only the critical subset needs to be transferred and stored in the DR Region. Replicating more Regions or accelerating transfers increases cost.`
    },
    {
      id: `cost-92`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A company serves video to users only in the United States, Canada and Europe. It wants to reduce CloudFront data-transfer cost without affecting those users. Which CloudFront setting should it use?`,
      options: [`Origin Access Control`, `A price class that includes only the edge locations needed for North America and Europe`, `Field-level encryption`, `Real-time logs`],
      correct: [1],
      explanation: `CloudFront price classes let you limit the edge locations used. A price class covering only North America and Europe costs less and still serves those users.`
    },
    {
      id: `cost-93`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A web application serves large JSON responses through CloudFront. The team wants to reduce data transfer out without changing the response format or adding edge compute. What should it enable?`,
      options: [`CloudFront signed URLs`, `Lambda@Edge origin rewrites`, `CloudFront automatic compression`, `Real-time logs`],
      correct: [2],
      explanation: `CloudFront automatic compression reduces the bytes transferred for text-based responses, lowering egress charges. Signed URLs and logs do not reduce payload size.`
    },
    {
      id: `cost-94`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A team enabled S3 Transfer Acceleration for uploads from EC2 instances in the same Region as the bucket and noticed additional charges. What should it do?`,
      options: [`Enable Transfer Acceleration in more Regions`, `Use Requester Pays on the bucket`, `Increase the multipart upload part size`, `Disable Transfer Acceleration because same-Region transfers do not need it`],
      correct: [3],
      explanation: `Transfer Acceleration uses the AWS edge network for long-distance transfers and adds cost. Uploads from the same Region should avoid it.`
    },
    {
      id: `cost-95`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A company has 20 AWS accounts, and each account created its own Transit Gateway to connect to on-premises. The network team wants to reduce cost. What should it do?`,
      options: [`Share one Transit Gateway across accounts using AWS Resource Access Manager`, `Create a second Transit Gateway in each account`, `Replace each Transit Gateway with an internet gateway`, `Enable S3 Transfer Acceleration`],
      correct: [0],
      explanation: `A Transit Gateway can be shared across accounts in an Organization with AWS RAM, avoiding duplicate gateway and attachment costs. Internet gateways do not provide private routing between VPCs.`
    },
    {
      id: `cost-96`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A security team needs VPC Flow Logs retained for one year and queried occasionally with Athena. CloudWatch Logs ingestion is expensive. Where should the logs be delivered?`,
      options: [`CloudWatch Logs with a longer retention period`, `S3, then query with Athena`, `AWS CloudTrail`, `Amazon Inspector`],
      correct: [1],
      explanation: `Delivering VPC Flow Logs to S3 is generally more cost-effective for long retention, and Athena can query them. CloudWatch Logs is better for near-real-time monitoring.`
    },
    {
      id: `cost-97`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A news site's origin is serving many repeated requests for the same article images even though CloudFront is in front of it. The team wants to reduce origin egress and CloudFront origin-fetch charges. What should it do?`,
      options: [`Lower the cache TTL to 60 seconds`, `Add more origin servers`, `Set a longer cache TTL with a cache policy for the images`, `Enable field-level encryption`],
      correct: [2],
      explanation: `Longer cache TTLs increase the cache-hit ratio, so fewer origin fetches and less origin egress occur. Shortening the TTL would increase origin traffic.`
    },
    {
      id: `cost-98`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A company's private EC2 instances run in us-east-1a, but their only NAT gateway is in us-east-1b. Network charges include unexpected cross-AZ data transfer. The workload is single-AZ and accepts that risk. What should the team do?`,
      options: [`Place a NAT gateway in us-east-1a`, `Add a second NAT gateway in us-east-1b`, `Use an internet gateway instead`, `Enable S3 Transfer Acceleration`],
      correct: [0],
      explanation: `Traffic from instances in one AZ to a NAT gateway in another AZ incurs cross-AZ charges. Placing the NAT gateway in the same AZ avoids that charge for a single-AZ workload.`
    },
    {
      id: `cost-99`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `Two production VPCs in the same Region exchange about 50 TB per month. They currently connect through a shared Transit Gateway and the per-GB data-processing charge is significant. The VPCs only need to talk to each other. What is the most cost-effective change?`,
      options: [`Add a second Transit Gateway`, `Route the traffic through a NAT gateway`, `Replace the Transit Gateway connection with a VPC peering connection`, `Enable AWS Direct Connect`],
      correct: [2],
      explanation: `VPC peering between the two VPCs avoids Transit Gateway per-GB data-processing charges. Cross-AZ charges still apply, so this works best when traffic stays within AZs or cross-AZ cost is acceptable.`
    },
    {
      id: `cost-100`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A partner requires all outbound calls to come from one allowlisted IP address. Ten EC2 instances currently each have their own Elastic IP address and make low-volume outbound calls. The company wants to reduce public IPv4 charges. What should it do?`,
      options: [`Move the instances to a private subnet and use one NAT gateway with one Elastic IP for outbound access`, `Assign an additional Elastic IP to each instance`, `Enable S3 Transfer Acceleration`, `Replace the Elastic IPs with public DNS names`],
      correct: [0],
      explanation: `Public IPv4 addresses have an hourly charge. Consolidating behind one NAT gateway with one Elastic IP reduces the number of public IPv4 addresses while providing a single allowlisted source IP.`
    },
    {
      id: `cost-101`,
      domain: `cost`,
      topic: `cost-network`,
      type: `single`,
      stem: `A company created interface VPC endpoints for 10 AWS services in all six subnets of a VPC to save NAT data-processing charges. Only workloads in two Availability Zones use these services, and endpoint hourly charges are high. What should the team do?`,
      options: [`Keep the endpoints in all six subnets but reduce the NAT gateway count`, `Recreate the endpoints only in the subnets in the two AZs where clients run`, `Replace the interface endpoints with gateway endpoints for every service`, `Remove all VPC endpoints and route traffic through the internet`],
      correct: [1],
      explanation: `Interface endpoints are billed per endpoint per AZ, so they should be deployed only in AZs with clients. Gateway endpoints are available only for S3 and DynamoDB, not every service.`
    },
    {
      id: `cost-102`,
      domain: `cost`,
      topic: `cost-network`,
      type: `multi`,
      stem: `A company wants to reduce the charges associated with public IPv4 addresses across many accounts. Which two actions help?`,
      options: [`Release Elastic IP addresses that are not associated with resources`, `Assign more Elastic IP addresses to instances for redundancy`, `Place a NAT gateway in every Availability Zone`, `Enable S3 Transfer Acceleration`, `Use IPv6 with an egress-only internet gateway for outbound-only workloads instead of public IPv4 addresses`],
      correct: [0, 4],
      explanation: `Unassociated Elastic IPs and public IPv4 addresses are billed hourly, and IPv6 can avoid public IPv4 use for outbound-only services through an egress-only internet gateway. More Elastic IPs and extra NAT gateways add cost.`
    },
    {
      id: `cost-103`,
      domain: `cost`,
      topic: `cost-network`,
      type: `multi`,
      stem: `An architect is estimating the network cost of a new Multi-AZ design. Which two cost assumptions are correct?`,
      options: [`VPC peering has a per-GB data-processing fee equivalent to a Transit Gateway`, `Data transferred between Availability Zones in the same Region is charged`, `Data transferred into AWS from the internet is generally not charged`, `Gateway VPC endpoints incur an hourly charge per Availability Zone`, `Data transferred out to the internet is free`],
      correct: [1, 2],
      explanation: `Cross-AZ traffic is billed, while inbound internet transfer is generally free. VPC peering has no per-GB data-processing fee, gateway endpoints have no hourly charge, and outbound internet transfer is billed.`
    },
    {
      id: `cost-104`,
      domain: `cost`,
      topic: `cost-network`,
      type: `multi`,
      stem: `A company runs an application in private subnets that calls SQS, S3 and DynamoDB in the same Region. NAT gateway data-processing charges are high. Which two changes reduce those charges?`,
      options: [`Add a second NAT gateway in each Availability Zone`, `Enable S3 Transfer Acceleration`, `Assign public IPv4 addresses to the instances`, `Add an interface VPC endpoint for SQS`, `Add gateway VPC endpoints for S3 and DynamoDB`],
      correct: [3, 4],
      explanation: `An interface endpoint keeps SQS traffic private and off NAT, while gateway endpoints for S3 and DynamoDB are free route targets. More NAT capacity and Transfer Acceleration add cost.`
    },

    // ───────────────────────────── Cost-aware architecture ─────────────────────────────
    {
      id: `cost-105`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A media company wants to compare two proposed streaming architectures. The CFO asks which one delivers the lowest cost per streamed hour rather than the lowest monthly bill. What is this metric an example of?`,
      options: [`Total cost of ownership`, `Unit economics`, `Blended cost`, `Amortized cost`],
      correct: [1],
      explanation: `Cost per business unit, such as per streamed hour or order processed, is unit economics and lets teams compare efficiency as usage grows. Blended and amortized cost are billing views.`
    },
    {
      id: `cost-106`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `Before launching a new analytics platform, a team wants a structured review of its architecture against AWS cost optimization best practices, with a prioritized list of improvement items. Which tool should it use?`,
      options: [`AWS Cost Explorer`, `AWS Pricing Calculator`, `AWS Trusted Advisor`, `AWS Well-Architected Tool`],
      correct: [3],
      explanation: `The Well-Architected Tool guides a workload review against the six pillars and produces improvement items, including cost optimization. Cost Explorer and Pricing Calculator do not perform architectural reviews.`
    },
    {
      id: `cost-107`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A company maintains 25 long-lived staging environments, each a near-copy of production, because feature teams need them. The environments are used only during two-week sprints. Which change would most reduce cost?`,
      options: [`Treat environments as code and create them on demand for each sprint, then delete them afterwards`, `Increase the size of every staging environment`, `Buy 1-year Reserved Instances for all 25 environments`, `Enable detailed monitoring on all staging resources`],
      correct: [0],
      explanation: `Ephemeral environments that exist only while needed remove idle cost. Committing to long-lived staging environments with RIs locks in the waste.`
    },
    {
      id: `cost-108`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A startup clones its production stack into a development environment, including Multi-AZ databases and the same instance sizes. Developers only need functional testing with small datasets. What should the architect do?`,
      options: [`Keep the same sizes to avoid configuration drift`, `Keep the development stack identical because configuration drift is riskier than cost`, `Size the development environment for its needs, using smaller instances and single-AZ components where acceptable`, `Purchase Savings Plans for the development environment`],
      correct: [2],
      explanation: `Non-production environments should be sized for their actual needs rather than copied from production. Smaller instance classes and Single-AZ components reduce cost when availability requirements are lower.`
    },
    {
      id: `cost-109`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A rarely used internal tool has an API that receives a few requests per day and no traffic at night. The company wants to minimize idle cost. Which architecture is most cost-effective?`,
      options: [`A 24/7 Auto Scaling group with a minimum of two EC2 instances`, `API Gateway with Lambda and an on-demand DynamoDB table, which scale to zero when idle`, `A large EC2 instance running a Node.js API`, `Two Multi-AZ EC2 instances behind an Application Load Balancer`],
      correct: [1],
      explanation: `A serverless API using API Gateway, Lambda and on-demand DynamoDB has no idle compute cost and scales to zero. Always-on EC2 capacity is paid for around the clock.`
    },
    {
      id: `cost-110`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A ticket-processing application runs on EC2 and is sized for its noon peak. At other times the fleet is less than 20% utilized. The team wants to reduce cost while handling the peak. Which architecture is most cost-effective?`,
      options: [`Keep the fleet sized for the peak but purchase 3-year Reserved Instances`, `Add more instances to reduce response time`, `Move the entire fleet to Dedicated Hosts`, `Put incoming tickets in an SQS queue and scale workers based on queue depth`],
      correct: [3],
      explanation: `Queueing smooths bursts so compute capacity can follow average processing demand rather than the peak. Committing to peak capacity locks in idle spend.`
    },
    {
      id: `cost-111`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `An operations team spends about 20 hours a week patching and backing up a self-managed database on EC2. A managed database option costs more per month on the invoice. What should the architect consider when comparing the options?`,
      options: [`Include operational labor and risk in a total cost of ownership comparison, not just the invoice`, `Choose the self-managed option because its invoice is always lower`, `Compare only the instance hourly rates`, `Ignore labor because it is not an AWS cost`],
      correct: [0],
      explanation: `The cost optimization pillar considers total cost of ownership, including operational effort. A higher invoice for a managed service can be lower overall once staff time and risk are counted.`
    },
    {
      id: `cost-112`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A growing company wants each product team to be accountable for its own AWS costs and wants clearer isolation between workloads. Which organizational approach best supports cost ownership?`,
      options: [`Put all workloads in one account and use a single shared budget`, `Move every workload into the management account`, `Give each workload team its own member account under an Organization with consolidated billing`, `Use one account per AWS Region`],
      correct: [2],
      explanation: `Separate member accounts create clear cost and security boundaries, while consolidated billing still shares volume discounts. A single shared account makes ownership harder.`
    },
    {
      id: `cost-113`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `An e-commerce platform's traffic is steady for most of the year but grows fivefold during a two-week holiday sale. The current fleet is sized for the sale and runs all year. What is the most cost-effective change?`,
      options: [`Purchase Dedicated Hosts for the sale capacity`, `Use Auto Scaling to add capacity for the sale and scale back after it ends`, `Keep the current fleet but enable detailed monitoring`, `Buy 3-year Reserved Instances for the sale capacity`],
      correct: [1],
      explanation: `Elastic scaling adds capacity only when demand requires it, avoiding the cost of paying for peak capacity year-round. Long commitments for temporary peak capacity are wasteful.`
    },
    {
      id: `cost-114`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A company hosts a low-traffic static marketing site on two EC2 instances behind an Application Load Balancer. The site has no server-side logic. Which architecture reduces cost the most?`,
      options: [`Host the site in S3 with CloudFront, removing the EC2 instances and load balancer`, `Increase the EC2 instance size and keep the ALB`, `Add a second ALB for availability`, `Move the EC2 instances to Dedicated Hosts`],
      correct: [0],
      explanation: `Static content can be served from S3 and cached by CloudFront without always-on compute or a load balancer, so cost follows usage.`
    },
    {
      id: `cost-115`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A team runs a small scheduled job every 10 minutes on a dedicated EC2 instance that otherwise sits idle. The job takes about 20 seconds. Which change is most cost-effective?`,
      options: [`Purchase a Compute Savings Plan for the instance`, `Move the job to a larger EC2 instance`, `Run the job on a Dedicated Host`, `Replace the instance with an EventBridge schedule invoking Lambda`],
      correct: [3],
      explanation: `A scheduled serverless invocation pays only for the 20 seconds of execution and has no idle capacity. A commitment or larger instance still pays for idle time.`
    },
    {
      id: `cost-116`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `single`,
      stem: `A SaaS provider has hundreds of small customers and a few large customers. Dedicated infrastructure for every customer is expensive. Which architecture is most cost-effective while protecting large customers' performance?`,
      options: [`Give every customer a dedicated database and cluster`, `Pool small customers on shared, logically isolated resources and give large customers dedicated resources where needed`, `Move all customers to a single shared database with no tenant isolation`, `Run a separate AWS account and dedicated cluster for every customer`],
      correct: [1],
      explanation: `Pooling the long tail improves utilization, while reserving dedicated resources for large tenants protects their performance. Isolation choices should be based on tenant needs and cost.`
    },
    {
      id: `cost-117`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `multi`,
      stem: `A company is migrating a nightly reporting job from a large EC2 instance that runs 24/7, and it keeps a data warehouse running to answer the report's queries. The report takes about 20 minutes and is read only during the next day. Which two architectural changes reduce cost?`,
      options: [`Replace the always-on instance with a scheduled serverless or batch job that runs only during the window`, `Keep the EC2 instance running for faster startup`, `Purchase 3-year Dedicated Hosts for the job`, `Enable detailed monitoring on the instance`, `Move the report data to S3 and query it with Athena instead of keeping the warehouse running for this report`],
      correct: [0, 4],
      explanation: `Running compute only for the scheduled window removes idle cost, and storing infrequently read results in S3 and querying with Athena avoids paying for an always-on database.`
    },
    {
      id: `cost-118`,
      domain: `cost`,
      topic: `cost-architecture`,
      type: `multi`,
      stem: `A company wants product teams to be accountable for AWS cost while sharing a central platform team's services. Which two actions align with the cost optimization pillar?`,
      options: [`Centralize all costs in one opaque account and stop sharing cost data with engineers`, `Require every new workload to buy 3-year commitments`, `Define a documented chargeback model that allocates shared platform costs to teams`, `Give teams visibility into their tagged costs and budgets so they can act`, `Move every team into its own management account`],
      correct: [2, 3],
      explanation: `Accountability requires transparent cost allocation and team-level visibility. Hiding costs or imposing commitments without usage data does not improve cost behavior, and an Organization has one management account.`
    },

    // ───────────────────────────── Cost hybrid ─────────────────────────────
    {
      id: `cost-119`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A small company needs an encrypted connection from its office to one VPC for a few hours each week. It has a standard internet connection and wants the lowest-cost option. What should it use?`,
      options: [`AWS Site-to-Site VPN`, `AWS Direct Connect dedicated connection`, `AWS Direct Connect hosted connection with a 10 Gbps port`, `AWS Global Accelerator`],
      correct: [0],
      explanation: `Site-to-Site VPN runs over the existing internet connection and has no dedicated port or cross-connect fees, which suits occasional low-volume use. Direct Connect is better for sustained high-volume connectivity.`
    },
    {
      id: `cost-120`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A company uploads about 600 TB each month from its data center into AWS over a Direct Connect connection and downloads only about 5 TB. How is Direct Connect data transfer charged?`,
      options: [`Both inbound and outbound data transfer are charged per GB`, `Inbound data transfer is generally not charged; outbound data transfer is charged per GB, and port hours apply`, `Only inbound data transfer is charged per GB`, `Direct Connect data transfer is free; only port hours are charged`],
      correct: [1],
      explanation: `Direct Connect data transfer in is not charged, while data transfer out is billed per GB in addition to port-hour charges. The company's upload-heavy pattern keeps transfer charges low, but port hours still apply.`
    },
    {
      id: `cost-121`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `An on-premises application needs to access files that are stored in S3, but the office's internet link is slow and the application requires low-latency local access. The company wants to keep the files in S3. Which service should it use?`,
      options: [`AWS DataSync`, `Amazon S3 File Gateway`, `Amazon EFS`, `AWS Snowball Edge`],
      correct: [1],
      explanation: `S3 File Gateway presents S3 objects as files over NFS or SMB and caches frequently accessed data locally, so on-premises applications get low-latency access while data remains in S3.`
    },
    {
      id: `cost-122`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `An on-premises application requires block storage volumes and the company wants to take point-in-time snapshots stored in AWS, with a local cache for active data. Which hybrid service fits?`,
      options: [`AWS DataSync`, `Amazon FSx for Windows File Server`, `S3 File Gateway`, `Amazon Volume Gateway in cached mode`],
      correct: [3],
      explanation: `Volume Gateway provides iSCSI block volumes to on-premises applications backed by S3 with snapshots in AWS. Cached mode keeps frequently accessed data locally.`
    },
    {
      id: `cost-123`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A data center wants to retire its physical tape library but keep using its existing tape backup software. It wants virtual tapes stored in AWS. Which service should it use?`,
      options: [`Amazon Tape Gateway`, `Amazon S3 File Gateway`, `AWS DataSync`, `Amazon Volume Gateway`],
      correct: [0],
      explanation: `Tape Gateway provides a virtual tape library interface for existing backup software and stores virtual tapes in S3 and Glacier storage classes.`
    },
    {
      id: `cost-124`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A company needs a scheduled nightly copy of 2 TB of files from an on-premises NFS server to Amazon S3. Transfers must be incremental and verified. Which service should it use?`,
      options: [`AWS Snowball Edge`, `Amazon S3 File Gateway`, `AWS DataSync`, `AWS Storage Gateway Tape Gateway`],
      correct: [2],
      explanation: `DataSync automates scheduled, incremental file transfers over the network with verification and integrity checks. Snow is for bulk offline migration, and File Gateway is for local file access.`
    },
    {
      id: `cost-125`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A company must migrate 80 TB from a data center to AWS within 10 days. Its internet connection is 200 Mbps, and the data cannot be compressed further. Which service fits best?`,
      options: [`AWS DataSync over the 200 Mbps link`, `AWS Snowball Edge`, `Amazon S3 File Gateway`, `AWS Direct Connect hosted connection at 200 Mbps`],
      correct: [1],
      explanation: `At 200 Mbps, transferring 80 TB over the network would take far longer than 10 days. Snowball Edge is designed for large one-time transfers when bandwidth is limited.`
    },
    {
      id: `cost-126`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A company needs one centralized backup policy for EBS volumes, RDS databases and DynamoDB tables, with retention and cross-Region copies. Which service should it use?`,
      options: [`Amazon Data Lifecycle Manager`, `S3 Lifecycle`, `AWS Config`, `AWS Backup`],
      correct: [3],
      explanation: `AWS Backup provides a centralized, policy-based way to back up multiple services with retention and cross-Region copy rules. DLM handles EBS snapshots, and S3 Lifecycle handles S3 objects.`
    },
    {
      id: `cost-127`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `Backups managed by AWS Backup must be kept for seven years. They are almost never restored, and the company wants to minimize backup storage cost. What should it configure?`,
      options: [`A backup plan lifecycle rule that moves backups to cold storage after a set period`, `More frequent backups`, `Backups to a second Region every day`, `A longer retention period for hot backups`],
      correct: [0],
      explanation: `AWS Backup lifecycle rules can transition backups to cold storage for long-term retention at lower cost. Extra copies and longer hot retention increase cost.`
    },
    {
      id: `cost-128`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A company needs resilient private connectivity between its data center and AWS. It already has one Direct Connect connection and wants a backup path with the lowest incremental cost. What should it add?`,
      options: [`A second Direct Connect connection at another location`, `A second Direct Connect connection in the same location`, `A Site-to-Site VPN over the internet as a backup path`, `AWS Global Accelerator`],
      correct: [2],
      explanation: `A Site-to-Site VPN can serve as a lower-cost backup path for Direct Connect, though it uses the internet. A second Direct Connect provides better diversity but costs more.`
    },
    {
      id: `cost-129`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `single`,
      stem: `A company needs about 200 Mbps of private connectivity to AWS and does not need a full 1 Gbps dedicated port. It wants to avoid the cost of unused port capacity. Which Direct Connect option fits?`,
      options: [`A dedicated 10 Gbps Direct Connect connection`, `A Direct Connect hosted connection from an AWS Direct Connect Partner`, `A dedicated 1 Gbps connection shared across 10 accounts`, `AWS Client VPN`],
      correct: [1],
      explanation: `Direct Connect Partners can offer hosted connections at sub-1 Gbps speeds, so the company pays for the capacity it needs rather than a full dedicated port. Client VPN is for remote users, not site-to-site connectivity.`
    },
    {
      id: `cost-130`,
      domain: `cost`,
      topic: `cost-hybrid`,
      type: `multi`,
      stem: `A company must move 100 TB of archived files from its data center to AWS once, and then synchronize new files nightly on an ongoing basis. Which two services should it use?`,
      options: [`Amazon S3 File Gateway for the one-time 100 TB move`, `AWS Snowball Edge for the one-time 100 TB move`, `AWS Direct Connect for the nightly synchronization automatically`, `AWS DataSync for the nightly synchronization`, `Amazon CloudFront for the nightly synchronization`],
      correct: [1, 3],
      explanation: `Snowball Edge is designed for large one-time transfers when network bandwidth is constrained, and DataSync handles scheduled incremental synchronization. Direct Connect provides the link but not the scheduled transfer service.`
    }
  );
})();
