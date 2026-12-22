(function () {
  const q = window.SAA_DATA.questions;
  q.push(
    {
      id: `perf-27`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `A financial services company runs a self-managed NoSQL database on one EC2 instance and needs the highest IOPS and lowest latency that Amazon EBS can provide from a single volume. Which volume type should it use?`,
      options: [`General Purpose SSD (gp3) with 16,000 IOPS`, `Provisioned IOPS SSD (io2) Block Express`, `Throughput Optimized HDD (st1)`, `Cold HDD (sc1)`],
      correct: [1],
      explanation: `io2 Block Express is designed for the highest IOPS and sub-millisecond latency workloads, delivering up to 256,000 IOPS per volume. gp3 tops out at 16,000 IOPS, and st1 and sc1 are HDD types for sequential, lower-cost workloads.`
    },
    {
      id: `perf-28`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `A nightly batch job reads 2 TB of log files sequentially, needs high sequential throughput, and then deletes the files. The team wants the lowest storage cost for this non-boot workload. Which EBS volume type should it use?`,
      options: [`General Purpose SSD (gp3)`, `Cold HDD (sc1)`, `Provisioned IOPS SSD (io2)`, `Throughput Optimized HDD (st1)`],
      correct: [3],
      explanation: `st1 is a low-cost HDD volume optimized for large, sequential, throughput-intensive workloads and can be used only as a non-boot data volume. sc1 is cheaper per GB but is designed for infrequently accessed data.`
    },
    {
      id: `perf-29`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `Two Nitro-based EC2 instances in the same Availability Zone run a cluster-aware file system that requires shared block storage. Which storage option should the team use?`,
      options: [`One io2 volume attached with EBS Multi-Attach`, `An Amazon EFS file system mounted on both instances`, `An EC2 instance store volume shared by both instances`, `An S3 bucket mounted as a block device`],
      correct: [0],
      explanation: `EBS Multi-Attach lets a single io1 or io2 volume attach to multiple Nitro instances in the same Availability Zone, which is how cluster-aware file systems share block storage. EFS provides a shared file system rather than block storage, and instance store volumes cannot be attached to multiple instances.`
    },
    {
      id: `perf-30`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `A genomics pipeline will run on hundreds of EC2 instances that concurrently read from a new EFS file system. The team needs the highest aggregate throughput and can accept slightly higher per-operation latency. Which EFS configuration should it choose?`,
      options: [`General Purpose performance mode`, `EFS One Zone storage class`, `Max I/O performance mode`, `EFS Intelligent-Tiering`],
      correct: [2],
      explanation: `The Max I/O performance mode is designed for highly parallel workloads that need the highest aggregate throughput and IOPS, at the cost of slightly higher latency. One Zone is a storage-class choice and Intelligent-Tiering changes storage cost, not the performance mode.`
    },
    {
      id: `perf-31`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `A research team will stage S3 datasets on Amazon FSx for Lustre for a two-week training run. The temporary data can be rebuilt, and the team wants the lowest-cost deployment type. Which option should it use?`,
      options: [`Persistent deployment type`, `Scratch deployment type`, `Single-AZ 2 deployment type`, `EFS One Zone storage class`],
      correct: [1],
      explanation: `The Scratch deployment type is designed for temporary, high-performance storage and does not replicate data, so it costs less. Persistent is for longer-lived data that needs replication within the Availability Zone.`
    },
    {
      id: `perf-32`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `A company needs one managed file system that supports both SMB and NFS clients, snapshots and cloning, and automatic tiering to lower-cost storage. Which service should it use?`,
      options: [`Amazon EFS`, `Amazon FSx for Windows File Server`, `Amazon FSx for NetApp ONTAP`, `Amazon FSx for OpenZFS`],
      correct: [2],
      explanation: `Amazon FSx for NetApp ONTAP supports multi-protocol access, snapshots, cloning, and storage tiering. FSx for Windows File Server is SMB-only and EFS is NFS-only.`
    },
    {
      id: `perf-33`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `An ML team downloads a single 30 GB model file from S3 to an EC2 instance, but one long single-stream GET request achieves only a fraction of the available bandwidth. What should the team do to improve download throughput?`,
      options: [`Copy the object to an EBS volume with a single GET and then read it from the volume`, `Enable S3 Versioning on the bucket`, `Issue multiple ranged GET requests in parallel for different byte ranges`, `Use S3 Select to project only the needed columns`],
      correct: [2],
      explanation: `Large objects can be downloaded faster by issuing parallel ranged GET requests for different byte ranges, which uses more of the available network bandwidth. S3 Versioning and S3 Select address other use cases and do not parallelize the transfer.`
    },
    {
      id: `perf-34`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `A self-managed database on one EC2 instance needs about 100,000 IOPS, and the team has been approved to use multiple EBS volumes. How should the team configure them?`,
      options: [`Create a RAID 1 mirror of two io2 volumes`, `Enable EBS Multi-Attach on the existing gp3 volume`, `Use one sc1 volume sized at 16 TB`, `Stripe multiple io2 volumes in RAID 0`],
      correct: [3],
      explanation: `Striping multiple io2 volumes in RAID 0 aggregates their IOPS and throughput for the instance. RAID 1 mirrors data and provides no write performance gain, Multi-Attach shares a volume across instances rather than adding single-instance throughput, and sc1 is a low-cost HDD type.`
    },
    {
      id: `perf-35`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `Factory applications on NFS clients need low-latency local file access to a 20 TB working set, while the objects must be durably stored in Amazon S3. Which service should the company use?`,
      options: [`Amazon S3 File Gateway`, `Amazon FSx File Gateway`, `AWS Storage Gateway Tape Gateway`, `Amazon EFS mounted over AWS Direct Connect`],
      correct: [0],
      explanation: `Amazon S3 File Gateway presents NFS and SMB file shares with local caching while storing the objects in S3. FSx File Gateway caches Windows file data backed by FSx, and Tape Gateway is for virtual tape backups.`
    },
    {
      id: `perf-36`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `An on-premises iSCSI application needs low-latency access to its active data while the primary copy stays in AWS. The company also needs asynchronous snapshots stored in S3. Which AWS Storage Gateway configuration fits?`,
      options: [`Stored Volume Gateway`, `Cached Volume Gateway`, `Tape Gateway`, `Amazon S3 File Gateway`],
      correct: [1],
      explanation: `Cached Volume Gateway keeps the frequently accessed working set locally and stores the primary data in S3, with snapshots written asynchronously. Stored Volume Gateway keeps the primary data on premises.`
    },
    {
      id: `perf-37`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `single`,
      stem: `A telemetry service uploads hundreds of thousands of small objects per minute and occasionally receives HTTP 503 SlowDown responses from S3. What should the team change to handle the request rate?`,
      options: [`Increase the size of each object to reduce the request rate`, `Switch the bucket to S3 Standard-IA`, `Retry with exponential backoff and spread writes across multiple key prefixes`, `Enable S3 Transfer Acceleration and keep the same sequential key pattern`],
      correct: [2],
      explanation: `S3 can scale to high request rates, but clients should retry throttling responses with exponential backoff and distribute writes across multiple prefixes instead of relying on one sequential prefix. Transfer Acceleration and storage class changes do not solve request-rate throttling.`
    },
    {
      id: `perf-38`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `multi`,
      stem: `A single EC2 instance runs an I/O-bound application. Which two changes can increase the I/O performance available to the instance?`,
      options: [`Move the instance to a type with higher EBS-optimized bandwidth`, `Stripe multiple Provisioned IOPS SSD volumes in RAID 0`, `Enable EBS Multi-Attach on the existing volume`, `Change the volumes to st1`, `Enable S3 Transfer Acceleration`],
      correct: [0, 1],
      explanation: `EBS bandwidth depends partly on the instance type, and striping multiple Provisioned IOPS volumes in RAID 0 aggregates their IOPS and throughput. Multi-Attach shares a volume across instances, st1 is a lower-performance HDD type, and Transfer Acceleration only affects S3 transfers.`
    },
    {
      id: `perf-39`,
      domain: `performance`,
      topic: `perf-storage`,
      type: `multi`,
      stem: `A team is choosing an Amazon EFS configuration for a parallel genomics pipeline with hundreds of EC2 clients. Which two choices increase aggregate throughput for the workload?`,
      options: [`Max I/O performance mode`, `Provisioned Throughput`, `EFS One Zone storage class`, `EFS Replication to another Region`, `An instance store volume`],
      correct: [0, 1],
      explanation: `Max I/O is built for highly parallel workloads, and Provisioned Throughput provides throughput beyond the Bursting baseline. One Zone and Replication address cost and disaster recovery, and an instance store volume cannot be shared by the clients.`
    },
    {
      id: `perf-40`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A CAD simulation runs on EC2 and is limited by CPU performance, and the software license is priced per core. Which instance family class should the company select?`,
      options: [`Memory optimized`, `Compute optimized`, `Storage optimized`, `Burstable performance`],
      correct: [1],
      explanation: `Compute optimized families provide a high ratio of vCPU to memory and are intended for compute-bound workloads such as batch processing and simulations. Memory, storage, and burstable families are optimized for other bottlenecks.`
    },
    {
      id: `perf-41`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A real-time analytics application needs a single EC2 instance with more than 1.5 TiB of RAM. Which instance family class should be used?`,
      options: [`Memory optimized`, `Compute optimized`, `Storage optimized`, `Accelerated computing`],
      correct: [0],
      explanation: `Memory optimized instances provide the largest memory-to-vCPU ratios for in-memory databases and analytics. Compute optimized instances prioritize CPU over large RAM, and accelerated computing instances are for GPU workloads.`
    },
    {
      id: `perf-42`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A team must train a deep learning model across multiple EC2 instances and needs GPU accelerators attached to each instance. Which instance family class should it choose?`,
      options: [`Storage optimized`, `Burstable performance`, `Accelerated computing`, `Memory optimized`],
      correct: [2],
      explanation: `Accelerated computing instances include GPUs or custom accelerators for machine learning and graphics workloads. Memory optimized instances offer large RAM but do not include GPU accelerators by default.`
    },
    {
      id: `perf-43`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `An EC2 Auto Scaling group serves traffic with a repeating daily and weekly pattern. The team wants capacity to be provisioned ahead of the predicted peaks without maintaining manual schedules. Which scaling option should it use?`,
      options: [`Predictive scaling`, `Target tracking scaling`, `Step scaling`, `Scheduled scaling`],
      correct: [0],
      explanation: `Predictive scaling analyzes historical load patterns and provisions capacity ahead of forecasted demand. Scheduled scaling requires you to define the times manually, and target tracking reacts after load changes.`
    },
    {
      id: `perf-44`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A media editing company wants EC2 and EBS resources close to users in a specific metropolitan area without building a full AWS Region. It does not require carrier-network integration. Which AWS infrastructure option fits?`,
      options: [`AWS Wavelength`, `AWS Outposts`, `AWS Local Zones`, `VMware Cloud on AWS`],
      correct: [2],
      explanation: `AWS Local Zones place compute, storage, and networking closer to users in a metro area without requiring a new Region. Wavelength is tied to carrier 5G networks, and Outposts is installed in the customer's own facility.`
    },
    {
      id: `perf-45`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A web service runs on T3 instances that regularly sustain CPU at their baseline level, causing the application to be throttled. The team wants to keep the burstable instance family. Which action addresses the throttling?`,
      options: [`Purchase a Compute Savings Plan for the instances`, `Increase the size of the EBS volumes`, `Move the instances to a spread placement group`, `Enable Unlimited mode for the T3 instances`],
      correct: [3],
      explanation: `T3 Unlimited mode lets instances burst above their baseline using surplus credits. Savings Plans, EBS volume size, and placement groups do not change CPU bursting behavior.`
    },
    {
      id: `perf-46`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A molecular dynamics simulation uses MPI across many EC2 instances and needs OS-bypass networking with the lowest possible latency. Which network interface should the team use?`,
      options: [`Elastic Fabric Adapter`, `Enhanced networking without EFA`, `A Network Load Balancer in front of the cluster`, `AWS Site-to-Site VPN`],
      correct: [0],
      explanation: `Elastic Fabric Adapter provides OS-bypass capabilities for tightly coupled HPC and ML workloads. Enhanced networking without EFA improves throughput but does not provide OS-bypass, and a load balancer or VPN adds latency.`
    },
    {
      id: `perf-47`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A startup wants to deploy a Java web application with a load balancer and Auto Scaling using a managed platform, while retaining access to the underlying EC2 instances. Which service fits?`,
      options: [`AWS Lambda`, `Amazon ECS on Fargate`, `AWS Elastic Beanstalk`, `Amazon EKS on Fargate`],
      correct: [2],
      explanation: `AWS Elastic Beanstalk provisions and manages the load balancer, Auto Scaling, and platform while giving you access to the EC2 instances. Fargate and Lambda abstract away the servers and are not the simplest fit for this managed-platform requirement.`
    },
    {
      id: `perf-48`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A hospital must run a latency-sensitive imaging application in its own data center using AWS APIs, and data must remain on site. Which AWS infrastructure option satisfies this requirement?`,
      options: [`AWS Wavelength`, `AWS Local Zones`, `VMware Cloud on AWS`, `AWS Outposts`],
      correct: [3],
      explanation: `AWS Outposts installs AWS compute and storage in the customer's facility for low-latency, data-residency workloads. Local Zones and Wavelength are in AWS or carrier locations, not the hospital's data center.`
    },
    {
      id: `perf-49`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `An augmented reality application needs single-digit-millisecond latency on a 5G carrier network. Which AWS infrastructure option should the company use?`,
      options: [`AWS Wavelength`, `AWS Outposts`, `AWS Local Zones`, `AWS Global Accelerator`],
      correct: [0],
      explanation: `AWS Wavelength embeds AWS compute and storage in 5G carrier networks so mobile traffic can reach the application with very low latency. Outposts and Local Zones are not located in carrier 5G network infrastructure.`
    },
    {
      id: `perf-50`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `single`,
      stem: `A company wants to move a VMware vSphere workload to the cloud without re-architecting it, while continuing to use native AWS services. Which service fits?`,
      options: [`Amazon ECS Anywhere`, `VMware Cloud on AWS`, `AWS Outposts`, `Amazon WorkSpaces`],
      correct: [1],
      explanation: `VMware Cloud on AWS runs a VMware software-defined data center on AWS and integrates with native AWS services. ECS Anywhere runs containers, and Outposts places AWS infrastructure on premises.`
    },
    {
      id: `perf-51`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `multi`,
      stem: `A web tier behind an Application Load Balancer scales on average CPU. During short traffic spikes, instances take several minutes to launch and the service scales too late. Which two changes improve scaling responsiveness?`,
      options: [`Scale on ALB request count per target instead of average CPU`, `Configure a warm pool of pre-initialized instances`, `Replace the ALB with a Network Load Balancer`, `Increase the scale-in cooldown`, `Increase the instance size and stop scaling`],
      correct: [0, 1],
      explanation: `Scaling on a leading metric such as ALB request count per target reacts earlier than CPU, and a warm pool keeps pre-initialized instances ready for rapid scale-out. Longer cooldowns and larger instances slow or reduce scaling rather than improve it.`
    },
    {
      id: `perf-52`,
      domain: `performance`,
      topic: `perf-compute`,
      type: `multi`,
      stem: `A media rendering company runs interruption-tolerant jobs on Spot Instances and wants to maximize throughput. Which two practices should it apply?`,
      options: [`Use the capacity-optimized allocation strategy`, `Design jobs to checkpoint and tolerate interruption`, `Use a single instance type in one Availability Zone`, `Disable Spot interruption notices`, `Run all jobs on Dedicated Hosts`],
      correct: [0, 1],
      explanation: `Capacity-optimized allocation selects pools with the most available capacity, reducing interruptions, and checkpointing lets jobs resume after an interruption. Concentrating on one instance type and AZ reduces available capacity, and disabling interruption notices makes graceful handling impossible.`
    },
    {
      id: `perf-53`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `An Aurora MySQL cluster has a steady read-heavy workload that varies during the day. The team wants Aurora to add or remove read replicas automatically in response to CloudWatch metrics. Which feature should it use?`,
      options: [`Aurora Auto Scaling`, `Aurora Global Database`, `Amazon RDS Proxy`, `DynamoDB Auto Scaling`],
      correct: [0],
      explanation: `Aurora Auto Scaling adjusts the number of Aurora read replicas in a cluster based on metrics. Global Database adds cross-Region replication, RDS Proxy pools connections, and DynamoDB Auto Scaling is for tables.`
    },
    {
      id: `perf-54`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `Users in Asia must read data from an Aurora MySQL application with low latency, while the primary cluster remains in us-east-1. The company wants managed cross-Region replication. Which feature should it use?`,
      options: [`DynamoDB global tables`, `An RDS for MySQL cross-Region read replica`, `Aurora Global Database`, `S3 Cross-Region Replication`],
      correct: [2],
      explanation: `Aurora Global Database replicates an Aurora cluster to secondary Regions for low-latency reads and disaster recovery. RDS read replicas do not apply to Aurora, and the other options are not Aurora replication features.`
    },
    {
      id: `perf-55`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `An application retrieves orders by customer for a date range, but it currently performs full table scans and is slow at scale. How should the table key and access pattern be changed?`,
      options: [`Scan the table with a larger page size`, `Use customerID as the partition key and orderDate as the sort key, and query the item collection`, `Enable DynamoDB Streams on the table`, `Increase the table's read capacity`],
      correct: [1],
      explanation: `A composite key with customerID as the partition key and orderDate as the sort key lets the application query the item collection for a date range efficiently. Full scans read the whole table, and Streams, capacity increases, or larger pages do not fix the access pattern.`
    },
    {
      id: `perf-56`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `A retail application uses a provisioned DynamoDB table that is throttled during unpredictable flash-sale traffic. The team does not want to forecast capacity. What should it do?`,
      options: [`Enable DynamoDB Accelerator (DAX)`, `Use a larger partition key value`, `Add a global secondary index`, `Switch the table to on-demand capacity mode`],
      correct: [3],
      explanation: `On-demand capacity mode automatically serves unpredictable traffic without provisioning read and write capacity. DAX accelerates reads, and a GSI or larger key does not remove the need to plan capacity.`
    },
    {
      id: `perf-57`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `A Redis cache stores a dataset that fits in memory, but a single node's CPU cannot handle the write throughput during peak hours. Reads are already acceptable. What should the team do?`,
      options: [`Add read replicas to the existing node`, `Migrate to a larger node instance`, `Enable cluster mode with multiple shards`, `Switch the cache to Memcached`],
      correct: [2],
      explanation: `Enabling cluster mode partitions the key space across multiple shards, so writes scale across nodes. Read replicas only scale reads, a single larger node still has a ceiling, and changing engines does not solve horizontal scaling.`
    },
    {
      id: `perf-58`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `A team uses Redshift SQL for dashboards, but the provisioned cluster sits idle for most of the day and query demand is intermittent. The team wants the same Redshift engine without managing clusters. Which option fits?`,
      options: [`A provisioned Redshift RA3 cluster`, `Amazon Redshift Serverless`, `Amazon Athena`, `Amazon RDS for PostgreSQL`],
      correct: [1],
      explanation: `Amazon Redshift Serverless automatically scales and charges for the compute used, which suits intermittent warehouse workloads. A provisioned cluster stays provisioned, and Athena or RDS do not provide the Redshift engine.`
    },
    {
      id: `perf-59`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `An e-commerce site needs relevance-ranked full-text product search with facets and filtering across millions of items. Which service should it use?`,
      options: [`Amazon RDS for MySQL with LIKE queries`, `Amazon Neptune`, `Amazon OpenSearch Service`, `Amazon DynamoDB with a global secondary index`],
      correct: [2],
      explanation: `Amazon OpenSearch Service provides full-text search, relevance ranking, and faceting. Relational LIKE queries do not scale well for this, Neptune is a graph database, and a DynamoDB GSI is not a search engine.`
    },
    {
      id: `perf-60`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `A social networking application needs to answer friend-of-a-friend and shortest-path queries with millisecond latency. Which database service fits?`,
      options: [`Amazon DynamoDB`, `Amazon Redshift`, `Amazon DocumentDB`, `Amazon Neptune`],
      correct: [3],
      explanation: `Amazon Neptune is a managed graph database designed for highly connected data and graph traversal queries. The other options are key-value, warehouse, or document databases rather than graph engines.`
    },
    {
      id: `perf-61`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `An RDS for PostgreSQL instance uses 2 TiB of gp2 storage and needs 16,000 IOPS. The team wants to keep storage at 2 TiB and minimize cost. What should it do?`,
      options: [`Convert to io2 volumes with Multi-Attach`, `Change to gp3 and provision 16,000 IOPS`, `Increase the gp2 storage to 6 TiB to raise IOPS`, `Add a read replica`],
      correct: [1],
      explanation: `RDS supports gp3, which lets you provision IOPS independently of storage size at lower cost than io2. RDS does not support EBS Multi-Attach, and increasing gp2 size just to gain IOPS over-provisions storage.`
    },
    {
      id: `perf-62`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `A Redshift warehouse needs to query historical datasets stored in S3 without loading them into cluster storage. Which Redshift feature should be used?`,
      options: [`Amazon Redshift Spectrum`, `Redshift concurrency scaling`, `Aurora Global Database`, `Amazon EMR`],
      correct: [0],
      explanation: `Redshift Spectrum queries external tables in S3 directly from the warehouse. Concurrency scaling adds query capacity, while Aurora and EMR are separate services.`
    },
    {
      id: `perf-63`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `An application writes an item to DynamoDB and immediately reads it back, but it sometimes receives an older value. The read must return the latest committed value. What should the application change?`,
      options: [`Enable DAX for the table`, `Add a global secondary index`, `Use a global table`, `Use a strongly consistent read for the item`],
      correct: [3],
      explanation: `Strongly consistent reads return the latest committed value rather than a possibly stale replica. DAX, a GSI, and global tables do not make an eventually consistent read strongly consistent.`
    },
    {
      id: `perf-64`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `An Aurora MySQL application sends read-only reporting queries to the cluster writer endpoint, and write latency increases during reports. What should the team change?`,
      options: [`Route read-only traffic to the cluster writer endpoint`, `Route read-only traffic to the cluster reader endpoint`, `Enable Aurora Global Database`, `Put RDS Proxy in front of the writer`],
      correct: [1],
      explanation: `The Aurora reader endpoint distributes read-only connections across the reader instances rather than sending them to the writer. RDS Proxy pools connections but does not route reads away from the writer.`
    },
    {
      id: `perf-65`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `A write-heavy RDS for PostgreSQL primary is CPU-bound during peak hours. Read traffic has already been moved to replicas. What is the most direct way to improve write performance?`,
      options: [`Add more read replicas`, `Enable Multi-AZ`, `Scale the DB instance to a larger class`, `Cache all write operations in ElastiCache`],
      correct: [2],
      explanation: `All writes go to the primary, so scaling the instance class increases the primary's CPU and memory capacity. Read replicas and Multi-AZ do not add write capacity, and caching writes does not work for a write-heavy transactional workload.`
    },
    {
      id: `perf-66`,
      domain: `performance`,
      topic: `perf-database`,
      type: `single`,
      stem: `A gaming company serves players in North America and Europe who need low-latency reads and writes of the same DynamoDB items. Which feature should it use?`,
      options: [`DynamoDB global tables`, `DynamoDB Accelerator (DAX)`, `A cross-Region read replica`, `S3 Cross-Region Replication`],
      correct: [0],
      explanation: `DynamoDB global tables provide multi-Region, active-active replication so users can read and write locally in each Region. DAX accelerates reads within a Region, and read replicas and S3 replication are not DynamoDB features.`
    },
    {
      id: `perf-67`,
      domain: `performance`,
      topic: `perf-database`,
      type: `multi`,
      stem: `A company is moving two workloads to managed AWS databases: a JSON document application that uses the MongoDB API, and a time-series store that uses the Apache Cassandra CQL API. It wants to keep the existing drivers and APIs. Which two services should it use?`,
      options: [`Amazon Neptune`, `Amazon DocumentDB (with MongoDB compatibility)`, `Amazon Keyspaces (for Apache Cassandra)`, `Amazon RDS for MySQL`, `Amazon OpenSearch Service`],
      correct: [1, 2],
      explanation: `Amazon DocumentDB is compatible with MongoDB, and Amazon Keyspaces is compatible with Apache Cassandra, so both preserve existing drivers. Neptune is a graph database, RDS for MySQL uses SQL, and OpenSearch is a search engine.`
    },
    {
      id: `perf-68`,
      domain: `performance`,
      topic: `perf-database`,
      type: `multi`,
      stem: `A Redshift provisioned cluster runs nightly ETL and then receives a burst of concurrent morning BI queries that queue and time out. Which two Redshift features should be used?`,
      options: [`Concurrency scaling`, `Workload management queues that separate ETL and BI workloads`, `Cross-Region snapshot copy`, `Redshift Spectrum external tables`, `Enhanced VPC routing`],
      correct: [0, 1],
      explanation: `Concurrency scaling adds transient clusters for queued queries, and WLM queues isolate and prioritize ETL versus BI workloads. Snapshot copy and enhanced VPC routing address disaster recovery and networking, and Spectrum is for external S3 data.`
    },
    {
      id: `perf-69`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A security team must transparently inspect all traffic to a fleet with third-party firewall and intrusion detection appliances. The appliances must see packets without the application changing its endpoint. Which load balancer should be used?`,
      options: [`AWS Gateway Load Balancer`, `Application Load Balancer`, `Network Load Balancer`, `Amazon CloudFront`],
      correct: [0],
      explanation: `Gateway Load Balancer operates at Layer 3 and uses the GENEVE protocol to send traffic transparently to security appliances and return responses to the original path. ALB and NLB do not provide this transparent appliance insertion, and CloudFront is a content delivery service.`
    },
    {
      id: `perf-70`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A stateless application runs in us-east-1 and eu-west-1 behind Regional load balancers. The company wants each user routed to the Region that provides the lowest network latency. Which Route 53 routing policy should be used?`,
      options: [`Weighted routing`, `Latency-based routing`, `Geolocation routing`, `Failover routing`],
      correct: [1],
      explanation: `Latency-based routing sends users to the Region with the lowest measured latency. Weighted routing distributes by configured proportions, geolocation routes by user location, and failover routing is for primary and standby endpoints.`
    },
    {
      id: `perf-71`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A company replicates 20 TB nightly from its data center to AWS. The internet link is saturated, and the company needs consistent private bandwidth. Which connectivity option should it use?`,
      options: [`AWS Site-to-Site VPN`, `An internet gateway`, `AWS Direct Connect`, `S3 Transfer Acceleration`],
      correct: [2],
      explanation: `AWS Direct Connect provides a dedicated private network connection with consistent bandwidth between the data center and AWS. A Site-to-Site VPN uses the internet, an internet gateway does not connect an on-premises network, and Transfer Acceleration is for S3 uploads over the internet.`
    },
    {
      id: `perf-72`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A company has 30 VPCs and an on-premises network. Managing a full mesh of VPC peering connections has become complex, and the company wants a hub-and-spoke topology. Which service should it use?`,
      options: [`VPC peering between every pair of VPCs`, `AWS PrivateLink endpoints`, `A Network Load Balancer in each VPC`, `AWS Transit Gateway`],
      correct: [3],
      explanation: `AWS Transit Gateway acts as a central hub that connects many VPCs and on-premises networks without a full peering mesh. PrivateLink exposes services rather than connecting networks, and a load balancer in each VPC does not provide a hub-and-spoke topology.`
    },
    {
      id: `perf-73`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `Private EC2 instances download large datasets from S3 through a NAT gateway, and NAT data processing is the bottleneck. The team must remove S3 traffic from the NAT gateway using a route-table target, without creating elastic network interfaces. What should it add?`,
      options: [`A NAT gateway in each Availability Zone`, `An S3 gateway VPC endpoint`, `An interface VPC endpoint with a security group`, `AWS Direct Connect`],
      correct: [1],
      explanation: `An S3 gateway VPC endpoint is a route-table target, so S3 traffic stays on the AWS network without NAT processing and without endpoint network interfaces. Interface endpoints use elastic network interfaces, and adding NAT gateways or Direct Connect does not meet the route-table-target requirement.`
    },
    {
      id: `perf-74`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A CloudFront distribution with a single S3 origin receives many repeated requests from edge locations worldwide, and the origin is under load. The team wants to reduce origin requests without changing the cacheable content. Which CloudFront feature should it enable?`,
      options: [`CloudFront signed URLs`, `CloudFront field-level encryption`, `CloudFront Origin Shield`, `S3 Transfer Acceleration`],
      correct: [2],
      explanation: `Origin Shield adds a centralized caching layer between the edge locations and the origin, reducing origin requests. Signed URLs control access, field-level encryption protects sensitive fields, and Transfer Acceleration accelerates S3 uploads.`
    },
    {
      id: `perf-75`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A SaaS provider must give 100 customer VPCs private access to its service without exposing it to the internet, creating a peering mesh, or managing customer-side networks. Which service should the provider use?`,
      options: [`AWS PrivateLink`, `VPC peering`, `AWS Transit Gateway`, `AWS Site-to-Site VPN`],
      correct: [0],
      explanation: `AWS PrivateLink exposes a service through interface VPC endpoints so each customer connects privately without peering. A peering mesh, Transit Gateway attachments, and VPNs all require more network management and per-customer connectivity.`
    },
    {
      id: `perf-76`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A company wants to connect SD-WAN appliances in its branches to AWS using GRE tunnels and BGP, without running VPN appliances in each VPC. Which AWS feature should it use?`,
      options: [`AWS Direct Connect gateway`, `VPC peering`, `AWS Client VPN`, `AWS Transit Gateway Connect`],
      correct: [3],
      explanation: `Transit Gateway Connect attaches SD-WAN appliances to a Transit Gateway using GRE tunnels and BGP. A Direct Connect gateway links Direct Connect connections to VPCs, peering connects VPCs, and Client VPN serves remote users.`
    },
    {
      id: `perf-77`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A web application serves static assets and dynamic API responses from the same domain through CloudFront. The team wants long caching for the assets and no caching for the API paths. What should it configure?`,
      options: [`Create two CloudFront distributions and use separate domains`, `Use AWS Global Accelerator for the API and CloudFront for the assets`, `Configure CloudFront cache behaviors for the asset and API paths`, `Put the API behind API Gateway caching`],
      correct: [2],
      explanation: `CloudFront cache behaviors apply different cache and origin settings to different path patterns on the same distribution. Separate distributions add domains and complexity, Global Accelerator does not cache, and API Gateway caching does not control CloudFront edge caching for the API paths.`
    },
    {
      id: `perf-78`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `A company has endpoints in two Regions and wants to route users based on geographic distance, with the ability to bias traffic toward one Region during a migration. Which Route 53 routing policy should it use?`,
      options: [`Latency-based routing`, `Weighted routing`, `Geoproximity routing`, `Failover routing`],
      correct: [2],
      explanation: `Geoproximity routing routes by geographic distance and supports a configurable bias to shift more traffic toward or away from a Region. Weighted routing uses configured proportions, latency uses measured network latency, and failover is primary/secondary.`
    },
    {
      id: `perf-79`,
      domain: `performance`,
      topic: `perf-network`,
      type: `single`,
      stem: `Private subnets in three Availability Zones send high volumes of outbound internet traffic through a single NAT gateway, which is a performance bottleneck. What should the team do?`,
      options: [`Deploy a single NAT gateway in one Availability Zone`, `Attach an internet gateway directly to each private subnet`, `Create an S3 gateway endpoint`, `Deploy one NAT gateway in each Availability Zone`],
      correct: [3],
      explanation: `Deploying a NAT gateway in each Availability Zone distributes traffic and increases aggregate NAT capacity. An internet gateway cannot be attached to a private subnet, and an S3 gateway endpoint only offloads S3 traffic.`
    },
    {
      id: `perf-80`,
      domain: `performance`,
      topic: `perf-network`,
      type: `multi`,
      stem: `A company runs an HTTP API and a UDP-based telemetry ingestion service in a single Region. The API needs host-based routing and TLS termination, and the telemetry service needs a static IP address. Which two load balancers should it use?`,
      options: [`Application Load Balancer`, `Network Load Balancer`, `Gateway Load Balancer`, `Amazon CloudFront`, `AWS PrivateLink`],
      correct: [0, 1],
      explanation: `Application Load Balancer handles HTTP host-based routing and TLS termination, while Network Load Balancer supports UDP and provides a static IP address per Availability Zone. Gateway Load Balancer inserts inspection appliances, CloudFront is a CDN, and PrivateLink exposes services privately rather than providing static-IP load balancing.`
    },
    {
      id: `perf-81`,
      domain: `performance`,
      topic: `perf-network`,
      type: `multi`,
      stem: `A stateless web application is currently served from a single Region to users on five continents. The database is available globally. Which two architectural changes reduce user latency?`,
      options: [`Cache the static images at CloudFront edge locations`, `Run the stateless application tier in multiple Regions and use Route 53 latency-based routing`, `Increase the size of the application instances in the original Region`, `Enable S3 Cross-Region Replication for the image bucket`, `Place a Network Load Balancer in front of the application in the original Region`],
      correct: [0, 1],
      explanation: `CloudFront moves cacheable images closer to users, and a multi-Region stateless tier with latency-based routing reduces the distance to dynamic compute. Larger instances do not reduce geographic latency, Cross-Region replication copies objects but does not route users, and an NLB in one Region cannot shorten global paths.`
    },
    {
      id: `perf-82`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `Athena queries over a three-year data lake in S3 usually filter to the last seven days and a few columns, but they scan terabytes. What should the team change first?`,
      options: [`Set a higher query concurrency limit for the workgroup`, `Partition the S3 data by date and filter on the partition columns`, `Increase the retention period for query results`, `Query only a random sample of the data`],
      correct: [1],
      explanation: `Partitioning by date lets Athena skip unrelated partitions, which reduces data scanned and query time. Workgroup concurrency and result retention do not reduce the data read, and sampling changes the result rather than the storage layout.`
    },
    {
      id: `perf-83`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `Five independent applications consume the same Kinesis data stream, and their GetRecords calls are throttled as each reads every shard. The team needs each application to receive all records with dedicated read throughput. What should it do?`,
      options: [`Increase the stream retention period`, `Reduce the number of consumer applications`, `Enable enhanced fan-out for the consumers`, `Disable server-side encryption on the stream`],
      correct: [2],
      explanation: `Enhanced fan-out gives each registered consumer its own dedicated read throughput per shard through SubscribeToShard. Retention and encryption settings do not change consumer read capacity, and removing consumers conflicts with the requirement that all five receive the data.`
    },
    {
      id: `perf-84`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `An Amazon Data Firehose delivery stream sends data to S3, but a near-real-time dashboard sees five-minute delays. The team wants more frequent delivery. What should it change?`,
      options: [`Decrease the delivery buffer interval and buffer size`, `Increase the delivery buffer interval`, `Enable S3 Versioning on the destination bucket`, `Increase the stream retention period`],
      correct: [0],
      explanation: `Firehose delivers when the buffer interval or buffer size is reached, so reducing both makes delivery more frequent. Increasing the interval adds delay, S3 Versioning does not affect delivery timing, and Firehose has no stream retention period to increase.`
    },
    {
      id: `perf-85`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A company has producers and consumers that use the Apache Kafka API and wants a managed Kafka-compatible event bus. Which service should it use?`,
      options: [`Amazon SQS FIFO`, `Amazon Data Firehose`, `Amazon EventBridge`, `Amazon MSK`],
      correct: [3],
      explanation: `Amazon MSK provides managed Apache Kafka clusters that work with existing Kafka producers and consumers. SQS, Firehose, and EventBridge do not offer a Kafka-compatible API.`
    },
    {
      id: `perf-86`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `Analysts query a shared S3 data lake through Athena, and they must see only rows for their region and must not see a sensitive column. Which approach provides this fine-grained access control?`,
      options: [`Define row and column filters in AWS Lake Formation`, `Use S3 bucket policies for each analyst IAM user`, `Enable S3 Versioning`, `Create a separate S3 bucket for each row`],
      correct: [0],
      explanation: `AWS Lake Formation grants row- and column-level permissions on catalog tables used by Athena. S3 bucket policies control object access but cannot enforce row or column filters, and versioning or per-row buckets do not address the requirement.`
    },
    {
      id: `perf-87`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A team must copy a DynamoDB table to S3 every night with dependent steps and automatic retries, without managing servers. Which service is designed for recurring data-driven workflows?`,
      options: [`AWS Glue Data Catalog`, `Amazon Athena`, `AWS Data Pipeline`, `Amazon AppFlow`],
      correct: [2],
      explanation: `AWS Data Pipeline schedules and orchestrates recurring data movement and transformation workflows with dependencies and retries. The Glue Data Catalog stores metadata, Athena runs queries, and AppFlow integrates SaaS applications.`
    },
    {
      id: `perf-88`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A sales operations team needs nightly Salesforce CRM data copied into an S3 bucket with field mapping, using a managed no-code integration. Which service should it use?`,
      options: [`AWS DataSync`, `Amazon AppFlow`, `AWS Data Exchange`, `Amazon Data Firehose`],
      correct: [1],
      explanation: `Amazon AppFlow provides managed, no-code integrations between SaaS applications such as Salesforce and AWS destinations such as S3. DataSync moves files, Data Exchange distributes third-party datasets, and Firehose is for streaming data delivery.`
    },
    {
      id: `perf-89`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A research company wants to subscribe to third-party market datasets and access them directly with AWS services without building its own ingestion pipeline. Which service should it use?`,
      options: [`AWS DataSync`, `Amazon AppFlow`, `AWS Data Exchange`, `Amazon EMR`],
      correct: [2],
      explanation: `AWS Data Exchange is a catalog where customers subscribe to third-party datasets and access them through AWS services. DataSync transfers files, AppFlow integrates SaaS applications, and EMR processes data rather than distributing third-party datasets.`
    },
    {
      id: `perf-90`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A team needs to run Apache Spark jobs without provisioning or managing clusters, with the service handling worker capacity automatically. Which option fits?`,
      options: [`Amazon Athena with federated queries`, `AWS Glue Data Catalog`, `Amazon EMR Serverless`, `Amazon Redshift Spectrum`],
      correct: [2],
      explanation: `Amazon EMR Serverless runs Spark and other frameworks without cluster management and scales workers automatically. Athena is for SQL queries, the Glue Data Catalog is a metadata store, and Redshift Spectrum queries S3 from a warehouse.`
    },
    {
      id: `perf-91`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `Analysts need to join data in S3 with tables in RDS for PostgreSQL without copying the RDS data into the data lake. Which Athena capability should they use?`,
      options: [`Athena federated query with a data source connector for RDS`, `AWS DMS run nightly to copy the RDS data into S3`, `Redshift Spectrum`, `AWS Glue job bookmarks`],
      correct: [0],
      explanation: `Athena federated query uses data source connectors to query RDS and other sources directly, so the data does not need to be copied. DMS copying is the ETL approach the team wants to avoid, Spectrum queries S3 and other sources from Redshift, and Glue bookmarks track processed data.`
    },
    {
      id: `perf-92`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A nightly AWS Glue job reprocesses all previously loaded data even though the team only needs new records. What should the team enable to process only new data?`,
      options: [`AWS Glue job bookmarks`, `A larger number of DPUs and a full rerun`, `A shorter Glue job timeout`, `Disable the AWS Glue Data Catalog`],
      correct: [0],
      explanation: `Glue job bookmarks track what a job has already processed so subsequent runs read only new data. More DPUs speed up processing but still reprocess everything, and a timeout or disabling the catalog does not provide incremental processing.`
    },
    {
      id: `perf-93`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A business intelligence team uses Amazon Quick dashboards over a large Redshift dataset. Interactive filtering is slow because each change queries the warehouse. What should the team do?`,
      options: [`Increase the Redshift cluster size`, `Refresh the dashboard more often`, `Increase the Quick query timeout`, `Import the dataset into SPICE in Amazon Quick`],
      correct: [3],
      explanation: `Importing the dataset into SPICE uses Amazon Quick's in-memory engine, so interactive filtering does not hit Redshift on every change. A larger cluster, more frequent refresh, or a longer timeout does not remove the per-interaction warehouse query.`
    },
    {
      id: `perf-94`,
      domain: `performance`,
      topic: `perf-data`,
      type: `single`,
      stem: `A telemetry stream experiences unpredictable spikes, and the team does not want to manage shard capacity. Which Kinesis Data Streams option should it use?`,
      options: [`Add shards and manage them with a scaling utility`, `Enable on-demand capacity mode for the data stream`, `Use a single partition key for all records`, `Increase the retention period`],
      correct: [1],
      explanation: `On-demand mode automatically manages stream capacity as throughput changes, which suits unpredictable traffic. Manual shard management requires planning, a single partition key creates a hot shard, and retention does not affect capacity.`
    },
    {
      id: `perf-95`,
      domain: `performance`,
      topic: `perf-data`,
      type: `multi`,
      stem: `Analysts query a data lake in S3 with Athena. Most queries filter on a few dates and a few columns, but scan terabytes. Which two changes reduce the amount of data scanned and improve query time?`,
      options: [`Partition the S3 data by date`, `Store the data in a columnar format such as Parquet`, `Encrypt the S3 bucket with SSE-KMS`, `Disable S3 Versioning`, `Move the data to S3 Standard-IA`],
      correct: [0, 1],
      explanation: `Partitioning by date lets Athena skip unrelated files, and columnar formats let it read only the referenced columns. Encryption, versioning, and storage class change security or cost, not the amount of data a query scans.`
    },
    {
      id: `perf-96`,
      domain: `performance`,
      topic: `perf-data`,
      type: `multi`,
      stem: `A telemetry application writes small records to a Kinesis data stream. Producers receive throttling errors, and one shard is much busier than the others. Which two changes increase ingestion throughput?`,
      options: [`Increase the stream retention period from 24 hours to 7 days`, `Add shards with UpdateShardCount to increase stream capacity`, `Distribute partition keys more evenly across records`, `Enable server-side encryption on the stream`, `Decrease the consumer polling interval`],
      correct: [1, 2],
      explanation: `Adding shards increases the stream's write capacity, and a more even partition-key distribution prevents one shard from becoming a hot spot. Retention, encryption, and consumer polling do not increase producer write throughput.`
    },
    {
      id: `perf-97`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `A company runs 200 image-processing jobs every night. Each job is packaged as a container, runs for up to 45 minutes, and must not require the team to patch or manage servers. Which compute option fits?`,
      options: [`Amazon ECS on EC2`, `AWS Fargate`, `Amazon EKS managed node groups`, `AWS Lambda`],
      correct: [1],
      explanation: `Fargate runs containers without requiring you to provision or manage EC2 instances, and tasks can run well beyond the 15-minute Lambda limit. ECS on EC2 and EKS managed node groups leave servers to manage, and Lambda cannot run a 45-minute job.`
    },
    {
      id: `perf-98`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `A platform team needs a managed Kubernetes control plane that supports standard Kubernetes APIs and existing Helm charts. Which service should it use?`,
      options: [`Amazon ECS`, `AWS Fargate`, `Amazon EKS`, `Amazon ECR`],
      correct: [2],
      explanation: `Amazon EKS provides a managed Kubernetes control plane that works with standard Kubernetes tools such as Helm. ECS is a proprietary orchestrator, Fargate is a compute option, and ECR is a registry.`
    },
    {
      id: `perf-99`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `Developers need a fully managed private OCI image registry that integrates with IAM and can be used by ECS and EKS clusters. Which service should they use?`,
      options: [`Amazon ECR`, `Amazon S3`, `AWS CodeArtifact`, `Amazon ECS`],
      correct: [0],
      explanation: `Amazon ECR is a managed container image registry that integrates with IAM and ECS and EKS. S3 is object storage, CodeArtifact stores software packages, and ECS is a container orchestrator.`
    },
    {
      id: `perf-100`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `ECS services must discover each other by DNS name without an Application Load Balancer in front of every service. Which service should the team use?`,
      options: [`Amazon Route 53 public DNS`, `Application Load Balancer`, `Amazon CloudFront`, `AWS Cloud Map`],
      correct: [3],
      explanation: `AWS Cloud Map provides service discovery so ECS tasks can register and find each other by DNS name. Public Route 53 DNS, an ALB per service, and CloudFront do not provide private service discovery for tasks.`
    },
    {
      id: `perf-101`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `An ECS cluster on EC2 has idle capacity, and demand is unpredictable. The team wants dynamic scaling and a mix of On-Demand and Spot capacity without writing custom scripts. What should it use?`,
      options: [`EC2 Auto Scaling groups only`, `AWS Fargate`, `Amazon ECS capacity providers with managed scaling`, `Amazon EKS managed node groups`],
      correct: [2],
      explanation: `ECS capacity providers can use managed scaling and a mixed strategy that combines On-Demand and Spot capacity. Auto Scaling groups alone need custom integration, Fargate does not give the team control over EC2 capacity, and EKS node groups are for Kubernetes.`
    },
    {
      id: `perf-102`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `An ML inference team runs containers on Amazon ECS and needs GPU accelerators in each task. Which deployment option should it use?`,
      options: [`Amazon ECS on EC2 with GPU instances`, `AWS Fargate`, `Amazon EKS on Fargate`, `AWS Lambda`],
      correct: [0],
      explanation: `Fargate does not support GPU instances, so ECS tasks that need GPUs must run on EC2 GPU instances. Lambda and Fargate do not provide GPU-backed task placement for this use case.`
    },
    {
      id: `perf-103`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `An EKS team wants to run pods without provisioning or managing worker nodes. Which option should it use?`,
      options: [`EKS managed node groups`, `EC2 Auto Scaling groups`, `ECS capacity providers`, `EKS Fargate profiles`],
      correct: [3],
      explanation: `EKS Fargate profiles run pods on Fargate so the team does not manage EC2 worker nodes. Managed node groups, Auto Scaling groups, and capacity providers all involve EC2 capacity that the team must manage or configure.`
    },
    {
      id: `perf-104`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `A company wants to build its own Kubernetes distribution for on-premises use with the same open-source components as EKS and no dependency on an AWS account. What should it use?`,
      options: [`EKS on AWS Outposts`, `Amazon EKS Distro`, `Amazon ECS Anywhere`, `AWS Fargate`],
      correct: [1],
      explanation: `Amazon EKS Distro is an open-source Kubernetes distribution built from the components used by EKS and can run without an AWS account. EKS on Outposts requires AWS-managed hardware, ECS Anywhere is not Kubernetes, and Fargate is a managed compute service.`
    },
    {
      id: `perf-105`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `A nightly rendering service runs on Fargate, can tolerate interruption, and wants to reduce compute cost. Which option should it use?`,
      options: [`Fargate On-Demand tasks`, `Fargate tasks covered by a Savings Plan`, `Fargate Spot tasks`, `EC2 Spot Instances with the ECS agent`],
      correct: [2],
      explanation: `Fargate Spot uses spare Fargate capacity at a discount for interruption-tolerant workloads. Savings Plans reduce cost but do not target the interruption-tolerant batch pattern, and EC2 Spot instances require managing the EC2 capacity layer.`
    },
    {
      id: `perf-106`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `single`,
      stem: `A company pulls public container images from Docker Hub, and developers hit rate limits and slow pulls. The company wants ECR to cache these images for its clusters. What should it configure?`,
      options: [`An ECR pull-through cache rule`, `An ECR lifecycle policy`, `ECR cross-Region replication`, `An S3 static website`],
      correct: [0],
      explanation: `An ECR pull-through cache rule lets ECR retrieve and cache images from public registries so clusters pull them from ECR. Lifecycle policies expire images, replication copies private images between Regions, and S3 cannot act as an OCI registry for Docker clients.`
    },
    {
      id: `perf-107`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `multi`,
      stem: `An organization stores images in Amazon ECR. Security requires automatic detection of vulnerabilities in both operating system and language packages, and clusters in Europe must pull images locally to reduce latency. Which two ECR features should be used?`,
      options: [`ECR enhanced scanning powered by Amazon Inspector`, `ECR cross-Region replication`, `ECR lifecycle policies`, `The ECR public gallery`, `ECR image signing`],
      correct: [0, 1],
      explanation: `Enhanced scanning integrates with Amazon Inspector to find vulnerabilities in OS and programming-language packages, and cross-Region replication places images in the European Region. Lifecycle policies and image signing do not address scanning or latency, and the public gallery is a public registry.`
    },
    {
      id: `perf-108`,
      domain: `performance`,
      topic: `perf-containers`,
      type: `multi`,
      stem: `Two teams must run containers on servers in their own data centers. One team wants to use ECS task definitions and APIs; the other wants a Kubernetes API. Which two AWS services support these requirements?`,
      options: [`Amazon ECS Anywhere`, `Amazon EKS Anywhere`, `AWS Fargate`, `AWS Outposts`, `Amazon ECR`],
      correct: [0, 1],
      explanation: `ECS Anywhere extends ECS orchestration to customer-managed servers, and EKS Anywhere provides Kubernetes on customer infrastructure. Fargate is AWS-managed compute, Outposts is AWS hardware installed on site, and ECR is a registry.`
    },
    {
      id: `perf-109`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A Java Lambda function behind API Gateway has occasional two-second cold starts after idle periods, and the team wants predictable low latency for a product launch. What should it configure?`,
      options: [`Reserved concurrency`, `A larger memory allocation`, `Provisioned concurrency`, `A dead-letter queue`],
      correct: [2],
      explanation: `Provisioned concurrency keeps initialized execution environments ready, so requests bypass cold starts. Reserved concurrency caps concurrency, larger memory may reduce cold-start time but does not guarantee warmed capacity, and a dead-letter queue only handles failures.`
    },
    {
      id: `perf-110`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `An API Gateway REST API calls Lambda for product catalog reads, and the catalog changes only once per hour. The team wants to reduce repeated backend calls and response latency. Which feature should it enable?`,
      options: [`Caching for the GET method on the API Gateway stage`, `X-Ray tracing on the stage`, `A longer Lambda timeout`, `S3 Transfer Acceleration`],
      correct: [0],
      explanation: `API Gateway caching stores GET responses for a configured TTL and serves repeated requests without invoking Lambda. Tracing observes requests, a longer timeout does not cache responses, and Transfer Acceleration only affects S3 uploads.`
    },
    {
      id: `perf-111`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A media processing workflow runs in one Lambda function for more than 15 minutes and must be split into steps with retries. What should the team do?`,
      options: [`Increase the Lambda timeout to 60 minutes`, `Merge all steps into one larger Lambda function`, `Orchestrate the steps with Step Functions and smaller Lambda functions`, `Enable provisioned concurrency`],
      correct: [2],
      explanation: `Lambda has a 15-minute timeout, so the workflow should be broken into shorter Lambda steps orchestrated by Step Functions with retries. Provisioned concurrency does not extend the timeout limit.`
    },
    {
      id: `perf-112`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A Lambda function consumes an SQS queue and processes messages one at a time. The queue has a large backlog, but the function finishes each batch quickly and invocation overhead limits throughput. What should the team change?`,
      options: [`Reduce the SQS visibility timeout`, `Increase the Lambda batch size`, `Disable SQS encryption`, `Switch to an SQS FIFO queue`],
      correct: [1],
      explanation: `Increasing the batch size lets each invocation process more messages and reduces invocation overhead. The visibility timeout, queue encryption, and switching to FIFO do not increase messages processed per invocation.`
    },
    {
      id: `perf-113`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A Java Lambda function is invoked infrequently and has long cold starts. Traffic is too unpredictable to keep provisioned capacity, and the team wants to reduce cold-start duration. What should it enable?`,
      options: [`Reserved concurrency`, `Provisioned concurrency`, `A longer function timeout`, `Lambda SnapStart`],
      correct: [3],
      explanation: `Lambda SnapStart snapshots an initialized execution environment for supported runtimes and restores from it to reduce cold-start duration without paying for always-ready capacity. Reserved concurrency limits concurrency, provisioned concurrency keeps capacity ready, and a longer timeout does not reduce startup time.`
    },
    {
      id: `perf-114`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A CPU-bound Node.js image processing Lambda function is timing out. The team cannot change the code and wants the function to run faster. What should it do?`,
      options: [`Increase the function timeout only`, `Increase the function memory size`, `Reduce the function's ephemeral storage`, `Enable SnapStart`],
      correct: [1],
      explanation: `Lambda allocates CPU in proportion to memory, so increasing the memory size also increases CPU and can reduce execution time. Increasing only the timeout gives the same slow execution more time, and ephemeral storage and SnapStart do not add CPU.`
    },
    {
      id: `perf-115`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A chat application needs persistent bidirectional connections between browsers and a Lambda backend. Which service should the team use?`,
      options: [`A REST API with long polling`, `A Network Load Balancer`, `An API Gateway WebSocket API`, `An SQS FIFO queue`],
      correct: [2],
      explanation: `An API Gateway WebSocket API maintains persistent bidirectional connections and routes messages to Lambda. REST APIs with long polling are request-response, NLB does not provide this application pattern, and SQS is a message queue rather than a bidirectional client channel.`
    },
    {
      id: `perf-116`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A team needs a simple Lambda proxy API with JWT authorization and wants the lowest latency and lowest per-request cost among API Gateway options. Which should it use?`,
      options: [`An API Gateway HTTP API`, `An API Gateway REST API`, `An Application Load Balancer`, `Amazon CloudFront Functions`],
      correct: [0],
      explanation: `API Gateway HTTP APIs support JWT authorizers and have lower latency and lower price than REST APIs for this use case. REST APIs offer more features but cost more and have higher overhead, while ALB and CloudFront Functions are not API Gateway options for this pattern.`
    },
    {
      id: `perf-117`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `A team wants to route records of successful and failed asynchronous Lambda invocations to different downstream targets without adding handler code. Which Lambda feature should it use?`,
      options: [`Lambda Destinations`, `A provisioned concurrency configuration`, `An SQS event source mapping`, `API Gateway response caching`],
      correct: [0],
      explanation: `Lambda Destinations sends asynchronous invocation records to targets such as SQS, SNS, EventBridge, or another Lambda function on success or failure. Provisioned concurrency reduces cold starts, SQS event source mappings trigger functions, and API Gateway caching serves responses.`
    },
    {
      id: `perf-118`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `single`,
      stem: `During a launch, an API Gateway REST API returns HTTP 429 responses even though the Lambda functions have available concurrency. The team expects sustained traffic above the default account-level throttle. What should it do?`,
      options: [`Reserved concurrency`, `Request a service quota increase for API Gateway throttling`, `Increase the Lambda memory size`, `Enable API Gateway caching`],
      correct: [1],
      explanation: `API Gateway enforces account-level and per-API throttle limits that can return 429 responses, so the team should request a quota increase before the launch. Reserved concurrency limits Lambda, more memory does not raise the API Gateway limit, and caching only helps repeated responses.`
    },
    {
      id: `perf-119`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `multi`,
      stem: `A Lambda function processes asynchronous events. The team must prevent the function from overwhelming a downstream database and must retain failed invocations for later analysis. Which two Lambda features should it use?`,
      options: [`Reserved concurrency`, `Provisioned concurrency`, `A dead-letter queue for failed asynchronous invocations`, `A Lambda layer`, `API Gateway caching`],
      correct: [0, 2],
      explanation: `Reserved concurrency caps the function's concurrency so downstream systems are protected, and a dead-letter queue captures failed asynchronous events. Provisioned concurrency pre-warms capacity, layers package dependencies, and API Gateway caching does not apply to async event sources.`
    },
    {
      id: `perf-120`,
      domain: `performance`,
      topic: `perf-serverless`,
      type: `multi`,
      stem: `A platform team wants application teams to discover and deploy prebuilt serverless applications without writing the initial application code, while still provisioning resources such as Lambda functions and API Gateway APIs. Which two statements describe the AWS Serverless Application Repository?`,
      options: [`It provides a managed repository for discovering and deploying serverless applications.`, `Applications can be deployed from AWS SAM templates that provision resources such as Lambda functions and API Gateway APIs.`, `It provides a managed Apache Kafka cluster for event streams.`, `It is a container registry for storing and scanning OCI images.`, `It replaces IAM for authorizing API requests.`],
      correct: [0, 1],
      explanation: `The Serverless Application Repository is a managed repository for discovering and deploying serverless applications, often packaged as AWS SAM templates. It does not provide Kafka, container image storage, or IAM authorization.`
    },
    {
      id: `perf-121`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `single`,
      stem: `A microservices application uses API Gateway, Lambda, and DynamoDB, and the team must trace a request's path and identify which segment adds latency. Which service should be used?`,
      options: [`CloudWatch Logs Insights`, `AWS X-Ray`, `AWS Compute Optimizer`, `Amazon Managed Grafana`],
      correct: [1],
      explanation: `AWS X-Ray traces requests across distributed services and builds a service map that reveals latency by segment. Logs Insights searches log text, Compute Optimizer right-sizes resources, and Grafana displays dashboards.`
    },
    {
      id: `perf-122`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `single`,
      stem: `A custom application on EC2 and on-premises servers must publish business metrics and alarm when p99 latency exceeds a threshold. Which service should it use?`,
      options: [`AWS Config`, `AWS CloudTrail`, `Amazon CloudWatch`, `AWS Health Dashboard`],
      correct: [2],
      explanation: `CloudWatch stores custom metrics, supports metric math for percentiles, and triggers alarms; the CloudWatch agent can publish from EC2 and on-premises servers. Config tracks resource configuration, CloudTrail records API activity, and Health reports service events.`
    },
    {
      id: `perf-123`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `single`,
      stem: `A team needs to count specific HTTP 500 responses in JSON application logs and alarm when the count crosses a threshold. Which CloudWatch feature should it use?`,
      options: [`A CloudWatch Synthetics canary`, `A CloudWatch metric filter`, `An X-Ray sampling rule`, `A CloudWatch Logs Insights saved query`],
      correct: [1],
      explanation: `A CloudWatch metric filter turns matching log events into a custom metric that can drive an alarm. Logs Insights queries and Synthetics canaries are for investigation and synthetic checks, not numeric alarm metrics.`
    },
    {
      id: `perf-124`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `single`,
      stem: `A company wants to be alerted about scheduled maintenance and service events that affect its AWS account and resources. Which service should it use?`,
      options: [`AWS CloudTrail`, `AWS Config`, `AWS Artifact`, `AWS Health Dashboard`],
      correct: [3],
      explanation: `The AWS Health Dashboard provides account-specific service events and scheduled maintenance notifications, which can be sent through EventBridge. CloudTrail records API calls, Config tracks configuration changes, and Artifact provides compliance reports.`
    },
    {
      id: `perf-125`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `single`,
      stem: `An operations team must search many CloudWatch log groups for error patterns during a two-hour incident. Which tool should it use?`,
      options: [`AWS CloudTrail Event History`, `CloudWatch Logs Insights`, `AWS X-Ray Analytics`, `AWS Cost Explorer`],
      correct: [1],
      explanation: `CloudWatch Logs Insights queries and aggregates log data across multiple log groups for a time range. CloudTrail is for API activity, X-Ray analyzes traces, and Cost Explorer analyzes spending.`
    },
    {
      id: `perf-126`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `single`,
      stem: `A team needs CPU, memory, and network metrics for its Amazon ECS and EKS containers and tasks. Which feature should it use?`,
      options: [`AWS X-Ray`, `Amazon CloudWatch Synthetics`, `Amazon CloudWatch Container Insights`, `AWS Compute Optimizer`],
      correct: [2],
      explanation: `CloudWatch Container Insights collects and aggregates container metrics and logs for ECS and EKS. X-Ray traces requests, Synthetics runs canaries, and Compute Optimizer provides rightsizing recommendations.`
    },
    {
      id: `perf-127`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `single`,
      stem: `A company must monitor a login flow's availability and latency every minute from several Regions using a scripted browser. Which feature should it use?`,
      options: [`CloudWatch Synthetics canaries`, `CloudWatch alarms on CPU utilization`, `AWS Health Dashboard`, `AWS CloudTrail`],
      correct: [0],
      explanation: `CloudWatch Synthetics canaries run scripted browser tests on a schedule and report availability and latency. CPU alarms, Health events, and CloudTrail do not simulate user flows.`
    },
    {
      id: `perf-128`,
      domain: `performance`,
      topic: `perf-observability`,
      type: `multi`,
      stem: `A company runs Amazon EKS and on-premises applications that expose Prometheus metrics. It wants PromQL queries and Grafana dashboards without operating monitoring servers. Which two AWS services should it use?`,
      options: [`Amazon Managed Service for Prometheus`, `Amazon CloudWatch Logs`, `Amazon Managed Grafana`, `AWS CloudTrail`, `AWS Compute Optimizer`],
      correct: [0, 2],
      explanation: `Amazon Managed Service for Prometheus provides managed PromQL-compatible metric storage, and Amazon Managed Grafana provides managed dashboards. CloudWatch Logs, CloudTrail, and Compute Optimizer do not provide Prometheus and Grafana services.`
    },
    {
      id: `perf-129`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A media company wants to automatically detect unsafe content and identify objects in images uploaded by users. Which service should it use?`,
      options: [`Amazon Textract`, `Amazon Rekognition`, `Amazon Comprehend`, `Amazon Kinesis Video Streams`],
      correct: [1],
      explanation: `Amazon Rekognition provides image and video analysis, including content moderation and label detection. Textract extracts document text, Comprehend analyzes text, and Kinesis Video Streams ingests video rather than analyzing images.`
    },
    {
      id: `perf-130`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A bank receives scanned loan applications with tables and forms and must extract the text and field values. Which service should it use?`,
      options: [`Amazon Comprehend`, `Amazon Rekognition`, `Amazon Textract`, `Amazon Transcribe`],
      correct: [2],
      explanation: `Amazon Textract can extract text, forms, and tables from scanned documents. Comprehend analyzes text sentiment and entities, Rekognition analyzes images, and Transcribe converts speech to text.`
    },
    {
      id: `perf-131`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A support team wants to identify the sentiment and key entities in thousands of text tickets. Which service should it use?`,
      options: [`Amazon Comprehend`, `Amazon Lex`, `Amazon Translate`, `Amazon Transcribe`],
      correct: [0],
      explanation: `Amazon Comprehend uses natural language processing to detect sentiment, entities, and key phrases in text. Lex builds conversational bots, Translate translates languages, and Transcribe converts speech to text.`
    },
    {
      id: `perf-132`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A call center must convert recorded customer calls into searchable text. Which service should it use?`,
      options: [`Amazon Polly`, `Amazon Translate`, `Amazon Lex`, `Amazon Transcribe`],
      correct: [3],
      explanation: `Amazon Transcribe converts audio recordings to text. Polly performs text-to-speech, Translate translates text between languages, and Lex builds conversational interfaces.`
    },
    {
      id: `perf-133`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A global retailer wants customer reviews written in several languages translated into English. Which service should it use?`,
      options: [`Amazon Comprehend`, `Amazon Transcribe`, `Amazon Translate`, `Amazon Polly`],
      correct: [2],
      explanation: `Amazon Translate performs machine translation between languages. Comprehend analyzes text, Transcribe converts speech, and Polly generates speech from text.`
    },
    {
      id: `perf-134`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A company wants to generate MP3 voice prompts from written scripts. Which service should it use?`,
      options: [`Amazon Transcribe`, `Amazon Polly`, `Amazon Lex`, `Amazon Comprehend`],
      correct: [1],
      explanation: `Amazon Polly converts text into lifelike speech in audio formats such as MP3. Transcribe works in the opposite direction, Lex handles conversational intents, and Comprehend analyzes text.`
    },
    {
      id: `perf-135`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A bank wants a conversational chatbot that recognizes intents and collects slot values from customers. Which service should it use?`,
      options: [`Amazon Lex`, `Amazon Polly`, `Amazon Comprehend`, `Amazon Rekognition`],
      correct: [0],
      explanation: `Amazon Lex provides automatic speech recognition and natural language understanding for conversational bots with intents and slots. Polly generates speech, Comprehend analyzes text, and Rekognition analyzes images.`
    },
    {
      id: `perf-136`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A company wants to train a custom churn prediction model on its own data and deploy it as a managed HTTPS endpoint. Which service should it use?`,
      options: [`Amazon Comprehend`, `Amazon Rekognition`, `Amazon Kinesis Video Streams`, `Amazon SageMaker AI`],
      correct: [3],
      explanation: `Amazon SageMaker AI provides managed model training and hosting, including HTTPS endpoints for real-time inference. The other services provide prebuilt text, image, or video processing rather than custom model training.`
    },
    {
      id: `perf-137`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A company must ingest live video from thousands of cameras for storage, playback, and analytics. Which service should it use?`,
      options: [`Amazon Rekognition`, `Amazon Transcribe`, `Amazon Kinesis Video Streams`, `Amazon Polly`],
      correct: [2],
      explanation: `Amazon Kinesis Video Streams ingests and stores live video from many devices and integrates with analytics services. Rekognition analyzes images and video, Transcribe converts speech, and Polly generates speech.`
    },
    {
      id: `perf-138`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A startup wants to host a React front end, add user authentication, and connect to GraphQL and REST APIs with minimal backend operations. Which service should it use?`,
      options: [`Amazon ECS`, `AWS Amplify`, `AWS Device Farm`, `AWS Proton`],
      correct: [1],
      explanation: `AWS Amplify provides hosting, authentication, and API integration for web and mobile front ends. ECS hosts containers, Device Farm tests mobile devices, and Proton provisions platform services.`
    },
    {
      id: `perf-139`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A mobile team must test its app on hundreds of real devices and operating-system versions. Which service should it use?`,
      options: [`AWS Device Farm`, `AWS Amplify`, `AWS Proton`, `AWS License Manager`],
      correct: [0],
      explanation: `AWS Device Farm tests apps on real hosted devices and supports automated and manual testing. Amplify builds and hosts front ends, Proton deploys platform services, and License Manager tracks licenses.`
    },
    {
      id: `perf-140`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A platform team wants developers to deploy standardized container services from templates that include CI/CD pipelines and environment parameters. Which service should it use?`,
      options: [`AWS Elastic Beanstalk`, `AWS Amplify`, `AWS License Manager`, `AWS Proton`],
      correct: [3],
      explanation: `AWS Proton lets platform teams define standardized service templates with pipeline and environment settings for self-service deployment. Beanstalk deploys applications, Amplify targets front ends, and License Manager tracks licenses.`
    },
    {
      id: `perf-141`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A company must track Oracle and SQL Server licenses across EC2 and on-premises servers and enforce license limits. Which service should it use?`,
      options: [`AWS Config`, `AWS Artifact`, `AWS License Manager`, `AWS Well-Architected Tool`],
      correct: [2],
      explanation: `AWS License Manager tracks software licenses from vendors and helps enforce license limits across AWS and on-premises resources. Config records resource configuration, Artifact provides compliance reports, and Well-Architected reviews architecture.`
    },
    {
      id: `perf-142`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `single`,
      stem: `A company wants a structured review of a new workload against the six pillars and wants to track identified risks over time. Which service should it use?`,
      options: [`AWS Compute Optimizer`, `AWS Well-Architected Tool`, `AWS Trusted Advisor`, `AWS Health Dashboard`],
      correct: [1],
      explanation: `AWS Well-Architected Tool guides a structured review against the six pillars and tracks risks and improvement items over time. Compute Optimizer right-sizes resources, Trusted Advisor runs automated checks, and Health reports service events.`
    },
    {
      id: `perf-143`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `multi`,
      stem: `A media company records interviews in several languages. It must produce searchable text and Spanish captions for each recording. Which two AWS services should it use?`,
      options: [`Amazon Polly`, `Amazon Transcribe`, `Amazon Lex`, `Amazon Translate`, `Amazon Rekognition`],
      correct: [1, 3],
      explanation: `Amazon Transcribe converts speech to text, and Amazon Translate translates that text into Spanish for captions. Polly generates speech, Lex builds bots, and Rekognition analyzes images and video.`
    },
    {
      id: `perf-144`,
      domain: `performance`,
      topic: `perf-specialty`,
      type: `multi`,
      stem: `A bank must extract customer and amount fields from scanned loan forms and identify negative sentiment in the accompanying free-text notes. Which two AWS services should it use?`,
      options: [`Amazon Rekognition`, `Amazon Transcribe`, `Amazon Textract`, `Amazon Polly`, `Amazon Comprehend`],
      correct: [2, 4],
      explanation: `Amazon Textract extracts fields and tables from scanned forms, and Amazon Comprehend detects sentiment in the notes. Rekognition analyzes images without form extraction, Transcribe handles speech, and Polly generates speech.`
    },
    {
      id: `perf-145`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `Before a migration, a company needs an inventory of its on-premises servers, their CPU and memory utilization, and the network connections between them. Which service should it use?`,
      options: [`AWS Application Migration Service`, `AWS Application Discovery Service`, `AWS DataSync`, `AWS Database Migration Service`],
      correct: [1],
      explanation: `AWS Application Discovery Service collects server inventory, utilization, and network dependency data to help plan a migration. Application Migration Service rehosts servers, DataSync moves file data, and DMS migrates databases.`
    },
    {
      id: `perf-146`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A company cannot install agents on its guest operating systems but needs to discover servers managed by VMware vCenter. Which option should it use?`,
      options: [`An AWS DataSync agent`, `AWS Application Migration Service`, `AWS Transfer Family`, `AWS Application Discovery Service Agentless Collector`],
      correct: [3],
      explanation: `The Application Discovery Service Agentless Collector discovers servers through VMware vCenter without installing agents on each guest. DataSync transfers files, Application Migration Service replicates servers, and Transfer Family provides managed file transfer.`
    },
    {
      id: `perf-147`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A company must rehost 40 VMware virtual machines to EC2 with minimal cutover downtime. Which service should it use?`,
      options: [`AWS Application Discovery Service`, `AWS DataSync`, `AWS Application Migration Service`, `AWS Database Migration Service`],
      correct: [2],
      explanation: `AWS Application Migration Service continuously replicates source servers to AWS and launches them as EC2 instances, enabling a short cutover. Discovery plans migrations, DataSync moves file data, and DMS migrates databases.`
    },
    {
      id: `perf-148`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A big-data team must move 80 TB from an on-premises Hadoop HDFS cluster to Amazon S3, with scheduled incremental transfers and data integrity checks. Which service should it use?`,
      options: [`AWS DataSync`, `AWS Database Migration Service`, `AWS Transfer Family`, `AWS Application Migration Service`],
      correct: [0],
      explanation: `AWS DataSync supports HDFS, NFS and SMB sources and can copy data to services such as Amazon S3 with scheduled incremental runs and integrity verification. DMS is for databases, Transfer Family serves file-transfer protocols such as SFTP, and Application Migration Service rehosts servers.`
    },
    {
      id: `perf-149`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A company is moving a SQL Server database to PostgreSQL and must convert the schema, stored procedures, and views. Which tool should it use?`,
      options: [`AWS Database Migration Service`, `AWS DMS Schema Conversion`, `AWS Application Migration Service`, `AWS DataSync`],
      correct: [1],
      explanation: `AWS DMS Schema Conversion converts database schemas and code objects between different database engines. DMS moves data, Application Migration Service rehosts servers, and DataSync moves files.`
    },
    {
      id: `perf-150`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A company must move a 20 TB NFS file share to Amazon EFS over a 1 Gbps connection, with incremental transfers. Which service should it use?`,
      options: [`AWS Database Migration Service`, `AWS Transfer Family`, `AWS DataSync`, `AWS Snowball Edge`],
      correct: [2],
      explanation: `AWS DataSync moves file data from NFS or SMB sources to AWS storage services and performs incremental transfers. DMS migrates databases, Transfer Family provides managed SFTP-style access, and Snowball Edge is for offline transfer.`
    },
    {
      id: `perf-151`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A remote site must transfer 80 TB of data to S3, and its internet connection is only 10 Mbps. The transfer should be completed without increasing the connection. Which option should it use?`,
      options: [`AWS Snowball Edge Storage Optimized`, `AWS DataSync`, `AWS Transfer Family`, `AWS Snowcone`],
      correct: [0],
      explanation: `AWS Snowball Edge Storage Optimized is designed for large offline data transfers and can hold tens of terabytes. DataSync over a 10 Mbps link would take months, Snowcone is smaller, and Transfer Family needs a working network connection.`
    },
    {
      id: `perf-152`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `External partners must upload files to S3 using SFTP with managed infrastructure and IAM-based access. Which service should the company use?`,
      options: [`AWS DataSync`, `AWS Snowball Edge`, `AWS Application Migration Service`, `AWS Transfer Family`],
      correct: [3],
      explanation: `AWS Transfer Family provides managed SFTP, FTPS, and FTP endpoints that deliver files into S3. DataSync moves file systems, Snowball Edge is for offline transfer, and Application Migration Service rehosts servers.`
    },
    {
      id: `perf-153`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A company must migrate a 15 TB Windows SMB file server to Amazon FSx for Windows File Server. Which service should it use?`,
      options: [`AWS Database Migration Service`, `AWS DataSync`, `AWS Transfer Family`, `AWS Snowball Edge`],
      correct: [1],
      explanation: `AWS DataSync supports SMB sources and can transfer file data into Amazon FSx for Windows File Server. DMS migrates databases, Transfer Family is an endpoint for file transfers, and Snowball Edge is for offline bulk transfer.`
    },
    {
      id: `perf-154`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `A remote clinic has intermittent connectivity and must capture 8 TB of data locally while running edge compute, then ship the data to AWS. Which option fits?`,
      options: [`AWS Snowball Edge Storage Optimized`, `AWS Transfer Family`, `AWS Snowcone`, `AWS DataSync`],
      correct: [2],
      explanation: `AWS Snowcone is a small, rugged device for local data capture and edge compute at locations with limited connectivity. Snowball Edge Storage Optimized is larger, Transfer Family needs network access, and DataSync is an online transfer service.`
    },
    {
      id: `perf-155`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `single`,
      stem: `An oil rig must run significant compute locally to analyze 40 TB of data at the edge before shipping results to AWS, with intermittent connectivity. Which option should it use?`,
      options: [`AWS Snowball Edge Compute Optimized`, `AWS Snowcone`, `AWS DataSync`, `AWS Application Migration Service`],
      correct: [0],
      explanation: `Snowball Edge Compute Optimized provides substantial local compute and storage for edge processing of large datasets. Snowcone is smaller, DataSync requires network connectivity, and Application Migration Service is for rehosting servers.`
    },
    {
      id: `perf-156`,
      domain: `performance`,
      topic: `perf-migration`,
      type: `multi`,
      stem: `A company must rehost 40 physical servers and migrate an Oracle database to Amazon RDS for Oracle with minimal downtime. Which two AWS services should it use?`,
      options: [`AWS Application Migration Service`, `AWS DataSync`, `AWS Database Migration Service`, `AWS Transfer Family`, `AWS Snowball Edge`],
      correct: [0, 2],
      explanation: `Application Migration Service rehosts the physical servers to EC2, and Database Migration Service migrates the Oracle database while capturing ongoing changes. DataSync, Transfer Family, and Snowball Edge move files rather than rehost servers or replicate a database.`
    }
  );
})();
