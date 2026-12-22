(function () {
  const why = (window.SAA_DATA.whyNot = window.SAA_DATA.whyNot || {});
  why[`perf-27`] = {
    0: `gp3 caps at 16,000 IOPS per volume, far below the highest IOPS requirement and without io2 Block Express sub-millisecond latency.`,
    2: `st1 is a throughput-optimized HDD meant for sequential data, so it cannot deliver the high random IOPS or sub-millisecond latency a NoSQL database needs.`,
    3: `sc1 is the coldest, lowest-cost HDD volume for infrequent sequential access, unsuitable for a latency-sensitive database needing the highest IOPS.`
  };
  why[`perf-28`] = {
    0: `gp3 is a general-purpose SSD priced higher than HDD for this temporary sequential batch load, so it misses the lowest-cost requirement.`,
    1: `sc1 is cheaper per gigabyte but is designed for infrequently accessed data, not a nightly job that sequentially streams the entire 2 TB.`,
    2: `io2 is provisioned-IOPS SSD built for sustained random performance, making it unnecessarily expensive for a short sequential throughput job.`
  };
  why[`perf-29`] = {
    1: `EFS is a shared file system, not shared block storage, so a cluster-aware file system that requires raw block devices cannot use it.`,
    2: `Instance store volumes are physically attached to one host and cannot be shared between the two instances, so the cluster has no shared device.`,
    3: `S3 is object storage and cannot be mounted as a block device with Multi-Attach semantics for a cluster-aware file system.`
  };
  why[`perf-30`] = {
    0: `General Purpose mode is aimed at lower-latency workloads with modest parallelism, not hundreds of clients needing maximum aggregate throughput.`,
    1: `One Zone is a storage class that changes durability and cost, not an EFS performance mode, so it cannot increase aggregate throughput for the pipeline.`,
    3: `Intelligent-Tiering changes storage pricing and lifecycle behavior, not the throughput or performance mode available to hundreds of concurrent clients.`
  };
  why[`perf-31`] = {
    0: `Persistent deployment replicates data within the AZ and costs more, which is unnecessary for temporary, rebuildable scratch datasets and a two-week run.`,
    2: `Single-AZ 2 is an FSx for Windows File Server deployment type, not a Lustre deployment option, and does not fit this S3-based Lustre scenario.`,
    3: `EFS One Zone is a different file service and storage class; it is not an FSx for Lustre deployment type and does not stage S3 datasets for Lustre.`
  };
  why[`perf-32`] = {
    0: `EFS is NFS-only and does not support SMB clients, so it cannot serve both protocol families from one file system in this scenario.`,
    1: `FSx for Windows File Server is SMB-only and lacks native NFS access, so it fails the mixed-protocol requirement.`,
    3: `FSx for OpenZFS supports NFS and provides snapshots and cloning, but it does not offer native SMB multi-protocol access.`
  };
  why[`perf-33`] = {
    0: `Copying with one GET still uses a single stream, so it does not parallelize the transfer and adds an unnecessary EBS copy step.`,
    1: `Versioning keeps object versions for recovery purposes and has no effect on the bandwidth of a single large download.`,
    3: `S3 Select projects columns from structured objects; it cannot split a 30 GB model file or parallelize the byte-range download.`
  };
  why[`perf-34`] = {
    0: `RAID 1 mirrors the volumes, so it adds redundancy but no extra write throughput or read capacity toward the 100,000 IOPS target.`,
    1: `EBS Multi-Attach lets the same volume attach to several Nitro instances; it does not add capacity or IOPS to a single database instance.`,
    2: `sc1 is a cold HDD for infrequent sequential data and tops out at far lower IOPS, so a 16 TB sc1 volume cannot approach 100,000 IOPS.`
  };
  why[`perf-35`] = {
    1: `FSx File Gateway caches Windows file data backed by Amazon FSx, not S3 objects, so it does not satisfy the S3 durability requirement.`,
    2: `Tape Gateway presents virtual tape libraries for backup and archival, not low-latency NFS file shares for active factory applications.`,
    3: `EFS over Direct Connect gives NFS access but stores data in EFS rather than S3 and adds network latency, not local caching for on-premises clients.`
  };
  why[`perf-36`] = {
    0: `Stored Volume Gateway keeps the primary data on premises and uploads snapshots asynchronously, so the primary copy would not stay in AWS.`,
    2: `Tape Gateway provides virtual tape backup, not a low-latency iSCSI block volume for an active on-premises application.`,
    3: `S3 File Gateway serves file protocols, not iSCSI block storage, so the on-premises iSCSI application cannot use it.`
  };
  why[`perf-37`] = {
    0: `Making each object larger would not reduce the request rate for the same telemetry volume and could worsen the hot-prefix throttling on S3.`,
    1: `Changing to S3 Standard-IA affects storage cost and retrieval, not request-rate throttling, and does not distribute writes across prefixes.`,
    3: `Transfer Acceleration speeds transfers to edges but does not fix request-rate throttling and keeps the same sequential key pattern that causes it.`
  };
  why[`perf-38`] = {
    2: `Multi-Attach shares one volume across multiple Nitro instances; it does not increase the I/O capacity available to this single EC2 instance.`,
    3: `st1 is a throughput-oriented HDD, so replacing the current volumes would reduce random IOPS and latency rather than increase I/O performance.`,
    4: `S3 Transfer Acceleration only improves S3 uploads and downloads and has no effect on EBS volume throughput for the instance.`
  };
  why[`perf-39`] = {
    2: `EFS One Zone changes durability and cost by keeping data in one AZ; it does not increase aggregate throughput for hundreds of parallel clients.`,
    3: `EFS Replication copies data to another Region for disaster recovery and does not raise the throughput available to clients on the source file system.`,
    4: `An instance store volume is local to one instance and cannot be shared by the hundreds of EC2 clients reading the parallel pipeline.`
  };
  why[`perf-40`] = {
    0: `Memory optimized instances prioritize large RAM over CPU per core, which wastes capacity for a CPU-bound CAD simulation with per-core licensing.`,
    2: `Storage optimized instances favor high disk throughput and capacity rather than the compute performance this CPU-limited simulation needs.`,
    3: `Burstable instances provide variable CPU with credits and are unsuitable for sustained simulation loads that may exceed their baseline.`
  };
  why[`perf-41`] = {
    1: `Compute optimized instances emphasize CPU density over memory and cannot provide more than 1.5 TiB of RAM in a single instance.`,
    2: `Storage optimized families target high disk throughput and generally cap memory well below the more than 1.5 TiB this in-memory analytics needs.`,
    3: `Accelerated computing instances prioritize GPUs or custom accelerators rather than the huge RAM footprint required by this analytics workload.`
  };
  why[`perf-42`] = {
    0: `Storage optimized instances focus on high disk throughput and do not include GPU accelerators for deep learning training.`,
    1: `Burstable instances offer variable CPU and no GPU attachment, so they cannot meet the training requirement.`,
    3: `Memory optimized instances provide large RAM but generally lack GPU accelerators, so they do not fit this training requirement.`
  };
  why[`perf-43`] = {
    1: `Target tracking responds reactively to a metric such as CPU, so capacity still arrives after load rises rather than ahead of the predicted peak.`,
    2: `Step scaling adjusts capacity in tiers after a CloudWatch alarm fires; it does not forecast recurring daily and weekly traffic patterns.`,
    3: `Scheduled scaling requires manually defined times and capacities, which the team explicitly wants to avoid for predictable peaks.`
  };
  why[`perf-44`] = {
    0: `Wavelength is tied to 5G carrier networks and is intended for ultra-low-latency mobile edge compute, not general metro presence for media editors.`,
    1: `Outposts installs AWS hardware in the customer's own facility, which is different from AWS-proximate metro capacity without carrier integration.`,
    3: `VMware Cloud on AWS runs VMware workloads on AWS infrastructure and does not provide the local metro extension this requirement describes.`
  };
  why[`perf-45`] = {
    0: `A Compute Savings Plan changes billing, not CPU behavior, so it does not stop T3 throttling when the workload sustains its baseline CPU.`,
    1: `Larger EBS volumes add storage capacity and maybe IOPS, but they do not change how T3 burstable CPU credits are consumed.`,
    2: `A spread placement group changes physical instance placement for availability; it has no effect on T3 CPU bursting or credit exhaustion.`
  };
  why[`perf-46`] = {
    1: `Enhanced networking improves packet throughput but does not provide the OS-bypass capability MPI needs for the lowest-latency fabric communication.`,
    2: `Putting a Network Load Balancer in front of the cluster adds a hop and cannot provide OS-bypass networking between the MPI nodes.`,
    3: `A Site-to-Site VPN encrypts traffic over the internet and adds latency, which is the opposite of the lowest-latency OS-bypass networking required.`
  };
  why[`perf-47`] = {
    0: `Lambda is an event-driven serverless function service and does not provide a managed platform with load balancer, Auto Scaling, and access to EC2 instances.`,
    1: `ECS on Fargate abstracts the servers away, so the team would not retain access to the underlying EC2 instances it requires.`,
    3: `EKS on Fargate manages pods without exposing EC2 instances and adds Kubernetes complexity, unlike the managed Java platform needed here.`
  };
  why[`perf-48`] = {
    0: `Wavelength runs in 5G carrier locations rather than the hospital's own data center, so it does not satisfy the on-site data-residency requirement.`,
    1: `Local Zones place AWS infrastructure in a metro area, not inside the hospital, so data would leave the hospital's site.`,
    2: `VMware Cloud on AWS runs in AWS data centers and integrates with AWS services, but it is not deployed in the hospital's own facility.`
  };
  why[`perf-49`] = {
    1: `Outposts runs in a customer facility and is not embedded in a 5G carrier network, so it cannot deliver single-digit-millisecond mobile latency.`,
    2: `Local Zones extend AWS to a metro location but are not inside carrier 5G networks, so they lack the required mobile edge placement.`,
    3: `Global Accelerator optimizes routing over the AWS global network and does not place compute inside the 5G carrier network for this latency target.`
  };
  why[`perf-50`] = {
    0: `ECS Anywhere orchestrates containers on customer servers and does not run existing VMware vSphere VMs with native AWS service integration.`,
    2: `Outposts places AWS infrastructure in the company's own site rather than providing a cloud-hosted VMware vSphere environment alongside native AWS services.`,
    3: `WorkSpaces delivers virtual desktops to users and is not a platform for migrating a VMware vSphere workload to AWS.`
  };
  why[`perf-51`] = {
    2: `Replacing the ALB with a Network Load Balancer removes layer-7 routing and does not make instance launch or scale-out faster.`,
    3: `A longer scale-in cooldown delays removing instances and does nothing to bring new capacity online sooner during spikes.`,
    4: `Larger fixed instances reduce elasticity and still launch slowly, while stopping scaling leaves the web tier unable to handle spikes.`
  };
  why[`perf-52`] = {
    2: `Using one instance type in a single Availability Zone narrows the Spot capacity pool and increases interruption risk rather than maximizing throughput.`,
    3: `Disabling Spot interruption notices prevents the jobs from learning about termination and checkpointing before capacity is reclaimed.`,
    4: `Dedicated Hosts provide dedicated physical servers at a premium and do not offer Spot's interruption-tolerant capacity for batch rendering.`
  };
  why[`perf-53`] = {
    1: `Aurora Global Database replicates to other Regions for disaster recovery and low-latency reads; it does not auto-scale read replicas based on metrics.`,
    2: `RDS Proxy pools and shares database connections, so it can reduce connection overhead but does not add or remove Aurora readers automatically.`,
    3: `DynamoDB Auto Scaling adjusts table capacity for NoSQL tables and does not manage Aurora read replicas.`
  };
  why[`perf-54`] = {
    0: `DynamoDB global tables replicate NoSQL tables across Regions and cannot provide low-latency reads of an Aurora MySQL cluster.`,
    1: `An RDS for MySQL cross-Region read replica belongs to RDS MySQL and does not apply to the Aurora MySQL cluster described.`,
    3: `S3 Cross-Region Replication copies objects between buckets and has no relationship to Aurora database replication.`
  };
  why[`perf-55`] = {
    0: `Increasing the scan page size only reads the same full table in bigger chunks and does not avoid scanning for the requested customer and date range.`,
    2: `DynamoDB Streams captures item changes for downstream processing; it does not improve how the table is queried by customer and date.`,
    3: `Adding read capacity raises the throughput ceiling but leaves the full table scan access pattern and its inefficiency unchanged.`
  };
  why[`perf-56`] = {
    0: `DAX caches read results in front of DynamoDB; it does not remove the need to forecast provisioned write capacity for flash-sale traffic.`,
    1: `A different partition key value does not change the table's provisioned capacity model or stop throttling during unpredictable flash sales.`,
    2: `A global secondary index adds another access path and more write load, not automatic capacity adjustment for unpredictable traffic.`
  };
  why[`perf-57`] = {
    0: `Read replicas offload read traffic but do not increase the primary node's write throughput, which is the stated bottleneck.`,
    1: `A single larger node raises the ceiling temporarily but remains a single shard, so it does not scale writes horizontally.`,
    3: `Switching to Memcached changes engines and loses Redis features without partitioning the existing dataset across multiple shards.`
  };
  why[`perf-58`] = {
    0: `A provisioned RA3 cluster remains allocated and billed when idle, so it does not fit intermittent query demand without cluster management.`,
    2: `Athena is a query service over S3 and does not provide the Redshift SQL engine or its warehouse semantics the team uses.`,
    3: `RDS for PostgreSQL is a relational database, not Redshift, so it cannot run the existing Redshift SQL and dashboard workload as-is.`
  };
  why[`perf-59`] = {
    0: `LIKE queries on RDS for MySQL cannot scale relevance ranking, facets, and filtering across millions of items the way a search engine does.`,
    1: `Neptune is a graph database for connected data and traversals, not a full-text search engine with relevance and facets.`,
    3: `A DynamoDB secondary index supports key lookups, not relevance-ranked full-text search or faceting over millions of products.`
  };
  why[`perf-60`] = {
    0: `DynamoDB is a key-value and document store and does not natively perform graph traversal such as friend-of-a-friend shortest paths.`,
    1: `Redshift is a columnar data warehouse for analytics and is not designed for millisecond graph queries over social connections.`,
    2: `DocumentDB is a MongoDB-compatible document store, not a graph engine, so it cannot natively answer shortest-path queries.`
  };
  why[`perf-61`] = {
    0: `RDS does not support EBS Multi-Attach, and io2 would cost more than gp3 while the requirement is to keep 2 TiB and minimize cost.`,
    2: `Enlarging gp2 to 6 TiB raises IOPS only by over-provisioning storage, which contradicts keeping storage at 2 TiB and minimizing cost.`,
    3: `A read replica adds read scaling, not provisioned IOPS for the primary storage, and does not address the gp2 IOPS limit.`
  };
  why[`perf-62`] = {
    1: `Concurrency scaling adds transient clusters for queued queries but does not let Redshift query S3 data without loading it.`,
    2: `Aurora Global Database replicates Aurora clusters across Regions and has nothing to do with querying external datasets stored in S3.`,
    3: `EMR is a separate big-data processing service; it is not a Redshift feature for querying S3 external tables from the warehouse.`
  };
  why[`perf-63`] = {
    0: `DAX caches reads in front of DynamoDB and can serve cached values, so it does not guarantee the latest committed item after a write.`,
    1: `A global secondary index is maintained asynchronously and only provides another eventually consistent access path, not the required strongly consistent read.`,
    2: `A global table replicates across Regions and does not make a local eventually consistent read return the newest committed value.`
  };
  why[`perf-64`] = {
    0: `The cluster writer endpoint is already receiving these reporting queries, so continuing to route reads there keeps the write-latency contention.`,
    2: `Aurora Global Database provides cross-Region replication and does not separate read-only reporting traffic from the writer endpoint within this cluster.`,
    3: `RDS Proxy pools connections rather than routing queries to readers, so it would not divert reporting reads from the writer.`
  };
  why[`perf-65`] = {
    0: `Additional read replicas can absorb more read traffic but do not add CPU capacity to the primary that handles all writes.`,
    1: `Enabling Multi-AZ adds a standby and failover capability but does not increase write capacity on the primary database instance.`,
    3: `Caching write operations in ElastiCache disrupts the transactional write path and does not improve the primary's CPU-bound write performance.`
  };
  why[`perf-66`] = {
    1: `DAX accelerates reads within a single Region and does not provide local writes or multi-Region replication for players in both continents.`,
    2: `A cross-Region read replica is a relational database concept and does not offer DynamoDB active-active reads and writes in both Regions.`,
    3: `S3 Cross-Region Replication copies objects between buckets and is unrelated to DynamoDB item replication for the gaming application.`
  };
  why[`perf-67`] = {
    0: `Neptune is a graph database, not MongoDB API compatible, so the document application would need code changes and drivers replaced.`,
    3: `RDS for MySQL is a SQL relational engine and does not accept MongoDB drivers or provide the required document database API.`,
    4: `OpenSearch is a search and analytics engine rather than a MongoDB-compatible document store or Cassandra-compatible time-series store.`
  };
  why[`perf-68`] = {
    2: `Cross-Region snapshot copy handles disaster recovery by moving snapshots, not burst concurrency or queue prioritization for morning BI queries.`,
    3: `Redshift Spectrum queries external S3 tables and does not add compute capacity or queue management for the queued BI workload.`,
    4: `Enhanced VPC routing routes COPY and UNLOAD traffic through your VPC; it does not address query queuing or concurrency scaling.`
  };
  why[`perf-69`] = {
    1: `An Application Load Balancer balances HTTP requests but does not transparently insert third-party firewall appliances into the packet path.`,
    2: `A Network Load Balancer forwards TCP and UDP flows but lacks the Gateway Load Balancer's transparent appliance insertion using GENEVE.`,
    3: `CloudFront is a content delivery network for web content and cannot transparently send all fleet packets through inspection appliances.`
  };
  why[`perf-70`] = {
    0: `Weighted routing splits traffic by configured proportions regardless of where users are, so it cannot minimize measured network latency.`,
    2: `Geolocation routing chooses endpoints by the user's geographic location rather than measured network latency, which is what the requirement asks for.`,
    3: `Failover routing directs users to a standby endpoint during an outage and does not choose the lowest-latency Region for each user.`
  };
  why[`perf-71`] = {
    0: `A Site-to-Site VPN runs over the public internet, so it cannot guarantee the consistent private bandwidth the nightly 20 TB transfer needs.`,
    1: `An internet gateway connects a VPC to the internet; it is not an on-premises connectivity service and offers no private dedicated link.`,
    3: `S3 Transfer Acceleration improves internet uploads to S3 and does not provide a private, consistently provisioned path from the data center.`
  };
  why[`perf-72`] = {
    0: `Continuing with peering between every pair is exactly the full mesh that has become complex and does not create a hub-and-spoke topology.`,
    1: `PrivateLink exposes individual services through interface endpoints; it does not connect many VPC networks into a hub-and-spoke topology.`,
    2: `A load balancer in each VPC distributes traffic but does not provide transitive routing or a central hub for connecting the 30 VPCs.`
  };
  why[`perf-73`] = {
    0: `Adding NAT gateways in every Availability Zone keeps S3 traffic on NAT and therefore does not remove it from NAT data processing.`,
    2: `An interface endpoint uses elastic network interfaces and is not the route-table target without ENIs that the requirement specifies.`,
    3: `Direct Connect creates a private link to AWS but does not act as a route-table target that removes S3 traffic from the NAT gateway.`
  };
  why[`perf-74`] = {
    0: `Signed URLs restrict access to individual objects; they do not add a caching layer that reduces repeated origin requests.`,
    1: `Field-level encryption protects sensitive form fields at the edge and does not reduce cache misses to the origin.`,
    3: `S3 Transfer Acceleration speeds up uploads through edge locations; it does not cache objects or reduce origin fetches for downloads.`
  };
  why[`perf-75`] = {
    1: `VPC peering would require a mesh of customer connections and customer-side network management, which the provider wants to avoid.`,
    2: `Transit Gateway centralizes VPC connectivity but still requires the provider and each customer to attach and manage networks.`,
    3: `A Site-to-Site VPN per customer requires network configuration and management on both sides rather than a simple private service endpoint.`
  };
  why[`perf-76`] = {
    0: `A Direct Connect gateway links Direct Connect connections to VPCs and does not terminate GRE tunnels or run BGP for branch SD-WAN appliances.`,
    1: `VPC peering connects VPCs privately and cannot attach SD-WAN appliances over GRE tunnels and BGP.`,
    2: `AWS Client VPN is for remote user access to AWS; it does not connect branch SD-WAN appliances via GRE and BGP.`
  };
  why[`perf-77`] = {
    0: `Two distributions force separate domains and certificates for the same site, while cache behaviors can already apply per-path settings on one distribution.`,
    1: `Global Accelerator improves network routing but does not cache content, so it cannot deliver long caching for assets at CloudFront edges.`,
    3: `API Gateway caching operates at the API layer and does not control CloudFront edge caching for the API paths on the distribution.`
  };
  why[`perf-78`] = {
    0: `Latency-based routing chooses the lowest measured network latency and has no geographic distance bias control for shifting traffic during migration.`,
    1: `Weighted routing distributes traffic by configured proportions but does not route by geographic distance or support geoproximity bias.`,
    3: `Failover routing sends traffic to a standby when the primary is unhealthy and does not provide distance-based routing with bias.`
  };
  why[`perf-79`] = {
    0: `A single NAT gateway in one AZ is what the current bottleneck uses and concentrates capacity and failure risk in one place.`,
    1: `An internet gateway cannot be attached directly to a private subnet's instances; private subnets need NAT for outbound internet access.`,
    2: `An S3 gateway endpoint only offloads S3 traffic and does nothing for the general outbound internet traffic causing the NAT bottleneck.`
  };
  why[`perf-80`] = {
    2: `Gateway Load Balancer inserts third-party inspection appliances and does not provide HTTP host routing, TLS termination, or UDP static IPs for this app.`,
    3: `CloudFront is a CDN for HTTP content and cannot serve as the UDP telemetry load balancer with a static IP address.`,
    4: `PrivateLink exposes a service to consumers through endpoints and is not a load balancer offering host-based routing or static IPs.`
  };
  why[`perf-81`] = {
    2: `Bigger instances in the original Region still require users on other continents to travel the same distance, so they do not reduce latency.`,
    3: `Replicating image objects to other Regions copies data but does not route users or cache images near them.`,
    4: `A Network Load Balancer in the original Region accepts traffic there and cannot shorten the network path for users worldwide.`
  };
  why[`perf-82`] = {
    0: `Higher query concurrency allows more simultaneous queries but does not reduce the terabytes each query scans from the three-year data lake.`,
    2: `Query result retention controls how long Athena keeps output, not how much source data a query reads from S3.`,
    3: `Querying a random sample changes the result set and its accuracy instead of optimizing the storage layout and scanned data.`
  };
  why[`perf-83`] = {
    0: `Increasing the stream retention period extends how long records remain available and does not add read throughput for the five consumers.`,
    1: `Reducing consumer count conflicts with the requirement that all five applications receive every record and does not give dedicated throughput.`,
    3: `Disabling server-side encryption weakens security and does not change per-shard consumer read limits or GetRecords throttling.`
  };
  why[`perf-84`] = {
    1: `Increasing the delivery buffer interval makes Firehose wait longer before delivering, adding more delay to the dashboard.`,
    2: `S3 Versioning affects object version retention and has no effect on how often Firehose flushes its buffer to the bucket.`,
    3: `Firehose does not have a stream retention period to increase, and retention settings would not reduce delivery latency.`
  };
  why[`perf-85`] = {
    0: `SQS FIFO is a message queue with ordering and deduplication, not a managed service exposing the Apache Kafka producer and consumer API.`,
    1: `Firehose is a delivery stream service for loading data into destinations and does not provide a Kafka-compatible event bus API.`,
    2: `EventBridge is a serverless event bus with its own event model and does not accept standard Kafka producer and consumer protocols.`
  };
  why[`perf-86`] = {
    1: `S3 bucket policies control access to whole objects or prefixes and cannot filter individual rows or hide a specific sensitive column.`,
    2: `S3 Versioning preserves object versions for recovery and does not provide row- or column-level access control for Athena queries.`,
    3: `Creating a bucket for each row is impractical at scale and still would not hide a sensitive column within a row.`
  };
  why[`perf-87`] = {
    0: `The Glue Data Catalog stores metadata and does not schedule and orchestrate dependent nightly copy steps with retries.`,
    1: `Athena runs interactive SQL queries over S3 data and does not orchestrate multi-step recurring copy workflows with dependencies.`,
    3: `AppFlow integrates SaaS applications such as Salesforce with AWS and does not orchestrate general nightly DynamoDB-to-S3 pipelines.`
  };
  why[`perf-88`] = {
    0: `DataSync copies file and object data between storage systems and is not a no-code SaaS CRM integration with field mapping.`,
    2: `AWS Data Exchange distributes third-party datasets and does not connect Salesforce CRM records to S3 with field mapping.`,
    3: `Firehose delivers streaming records to destinations and is not designed for managed nightly Salesforce-to-S3 field mapping.`
  };
  why[`perf-89`] = {
    0: `DataSync transfers files between storage systems and does not provide a catalog of third-party datasets available by subscription.`,
    1: `AppFlow connects SaaS applications to AWS and does not supply a marketplace of third-party market datasets for direct access.`,
    3: `EMR processes big data on clusters instead of distributing third-party datasets for the research company to subscribe to.`
  };
  why[`perf-90`] = {
    0: `Athena runs SQL queries and federated queries across sources; it does not execute full Apache Spark jobs with automatic worker capacity.`,
    1: `The Glue Data Catalog is a metadata repository and does not run Spark jobs or provision worker capacity.`,
    3: `Redshift Spectrum queries S3 data from a Redshift warehouse and does not provide serverless Apache Spark execution.`
  };
  why[`perf-91`] = {
    1: `A nightly DMS copy duplicates the RDS data into S3, which is the ETL approach the team explicitly wants to avoid.`,
    2: `Redshift Spectrum queries S3 external tables from a Redshift warehouse, not RDS tables, and does not join RDS data with the S3 lake.`,
    3: `Glue job bookmarks track previously processed data for incremental jobs; they do not let Athena query RDS tables directly.`
  };
  why[`perf-92`] = {
    1: `More DPUs speed up each full rerun but still reprocess every previously loaded record instead of only new data.`,
    2: `A shorter Glue job timeout limits run duration and would not make the job read only new records.`,
    3: `Disabling the Glue Data Catalog removes metadata the job needs and does not provide incremental processing.`
  };
  why[`perf-93`] = {
    0: `A larger Redshift cluster may speed each query but still sends a warehouse query every time the dashboard filter changes.`,
    1: `Refreshing the dashboard more often increases warehouse load and does not eliminate per-interaction queries.`,
    2: `A longer Quick query timeout only waits longer for Redshift and does not avoid querying the warehouse on each filter change.`
  };
  why[`perf-94`] = {
    0: `Adding shards with a scaling utility still requires the team to manage shard capacity and does not adapt automatically to unpredictable spikes.`,
    2: `Using one partition key sends all records to the same shard, creating a hot shard and worse throttling.`,
    3: `Increasing retention keeps records longer but does not change the stream's write capacity or on-demand scaling.`
  };
  why[`perf-95`] = {
    2: `Encrypting the bucket with SSE-KMS affects security and key management, not the amount of data each Athena query scans.`,
    3: `Disabling S3 Versioning removes old object versions and can lower storage cost, but it does not reduce scanned columns or partitions.`,
    4: `Moving data to S3 Standard-IA changes storage pricing and retrieval behavior, not Athena query scanning.`
  };
  why[`perf-96`] = {
    0: `Increasing retention from 24 hours to 7 days keeps records available longer but does not add shard write capacity or fix hot shards.`,
    3: `Enabling server-side encryption secures stored records and has no effect on producer ingestion throughput or partition skew.`,
    4: `Decreasing the consumer polling interval may change read behavior but does not increase producer write capacity or rebalance partition keys.`
  };
  why[`perf-97`] = {
    0: `ECS on EC2 requires the team to launch and patch EC2 instances, which violates the no-server-management requirement.`,
    2: `EKS managed node groups still run EC2 worker nodes that the team must manage, and they add Kubernetes control-plane complexity.`,
    3: `Lambda has a 15-minute execution limit, so it cannot run a 45-minute image-processing job.`
  };
  why[`perf-98`] = {
    0: `ECS is AWS's proprietary container orchestrator and does not provide the standard Kubernetes API or Helm chart support.`,
    1: `Fargate is a serverless compute engine for containers, not a Kubernetes control plane with standard APIs.`,
    3: `ECR is a managed container image registry and does not run a Kubernetes control plane.`
  };
  why[`perf-99`] = {
    1: `S3 is object storage and does not provide an OCI image registry with image manifests and layer pulling for ECS and EKS.`,
    2: `CodeArtifact stores software packages such as npm and Maven artifacts, not OCI container images for ECS and EKS.`,
    3: `ECS schedules containers but is not an image registry, so it cannot store, scan, or distribute container images.`
  };
  why[`perf-100`] = {
    0: `Public Route 53 DNS records would expose services publicly and do not provide private service discovery for ECS tasks.`,
    1: `Requiring an Application Load Balancer per service adds the endpoint the team is trying to avoid and does not itself provide DNS-based discovery.`,
    2: `CloudFront is a content delivery service and does not register or discover ECS services by DNS within the cluster.`
  };
  why[`perf-101`] = {
    0: `EC2 Auto Scaling groups alone require custom scripts and integration to coordinate ECS task placement and mixed Spot capacity.`,
    1: `Fargate runs tasks on AWS-managed capacity, so the team loses control over the idle EC2 capacity and the On-Demand/Spot mix it wants.`,
    3: `EKS managed node groups are for Kubernetes clusters rather than ECS task scheduling and capacity provider scaling.`
  };
  why[`perf-102`] = {
    1: `Fargate does not support GPU instances, so an ECS task requiring GPU accelerators cannot run on it.`,
    2: `EKS on Fargate likewise has no GPU support and is a Kubernetes compute option, not ECS GPU task placement.`,
    3: `Lambda does not provide GPU-backed task placement for containers and has execution limits unsuited to this inference workload.`
  };
  why[`perf-103`] = {
    0: `EKS managed node groups still provision EC2 worker nodes, so the team continues to manage or configure node capacity.`,
    1: `EC2 Auto Scaling groups manage EC2 instances behind EKS and still require worker node management.`,
    2: `ECS capacity providers manage ECS task capacity and are not an EKS option for running pods without worker nodes.`
  };
  why[`perf-104`] = {
    0: `EKS on Outposts requires AWS-managed hardware and an AWS account, unlike the self-managed open-source distribution the team wants.`,
    2: `ECS Anywhere extends ECS container orchestration to customer servers and is not a Kubernetes distribution.`,
    3: `Fargate is an AWS-managed container compute service and cannot be installed as an on-premises Kubernetes distribution.`
  };
  why[`perf-105`] = {
    0: `Fargate On-Demand tasks run at full price and do not exploit the interruption tolerance to reduce nightly rendering cost.`,
    1: `A Savings Plan offers a billing discount for committed usage but does not target interruption-tolerant workloads the way Fargate Spot does.`,
    3: `EC2 Spot with the ECS agent requires the team to manage the underlying EC2 capacity layer instead of staying on Fargate.`
  };
  why[`perf-106`] = {
    1: `An ECR lifecycle policy expires old images based on rules and does not pull or cache images from Docker Hub.`,
    2: `ECR cross-Region replication copies private images between Regions and does not pull public images from Docker Hub.`,
    3: `An S3 static website cannot serve as an OCI registry that Docker clients pull images from or cache their layers.`
  };
  why[`perf-107`] = {
    2: `Lifecycle policies clean up old images and do not detect operating system or language-package vulnerabilities.`,
    3: `The ECR public gallery is a public image registry and does not provide automated vulnerability detection or private replication to Europe.`,
    4: `Image signing verifies image provenance and integrity but does not scan packages or replicate images to European Regions.`
  };
  why[`perf-108`] = {
    2: `Fargate runs containers on AWS-managed compute, not on servers in the company's own data centers.`,
    3: `Outposts provides AWS-managed hardware on premises running AWS services, not customer-managed servers running ECS or EKS anywhere.`,
    4: `ECR stores and distributes container images and does not orchestrate containers on data-center servers.`
  };
  why[`perf-109`] = {
    0: `Reserved concurrency limits how many invocations the function can run concurrently and does not pre-initialize execution environments.`,
    1: `More memory can reduce cold-start duration modestly but does not guarantee warmed environments for predictable low launch latency.`,
    3: `A dead-letter queue captures failed invocations for later handling and does not warm environments or prevent cold starts.`
  };
  why[`perf-110`] = {
    1: `X-Ray tracing records request paths for analysis and does not cache API responses or reduce repeated Lambda invocations.`,
    2: `A longer Lambda timeout allows longer execution but does not serve repeated catalog reads without invoking the backend.`,
    3: `S3 Transfer Acceleration speeds object transfers to S3 and does not cache API Gateway method responses.`
  };
  why[`perf-111`] = {
    0: `Lambda enforces a 15-minute maximum timeout, so the proposed 60-minute setting cannot be configured.`,
    1: `Merging steps into one larger function still exceeds the 15-minute Lambda limit and removes the separate retriable steps.`,
    3: `Provisioned concurrency keeps environments warm to cut cold starts and does nothing to extend the Lambda timeout.`
  };
  why[`perf-112`] = {
    0: `The SQS visibility timeout controls how long a message stays invisible while processing; it does not increase messages per invocation.`,
    2: `Disabling SQS encryption removes protection for queued messages and does not change Lambda batch size or invocation overhead.`,
    3: `An SQS FIFO queue adds ordering and deduplication semantics but does not reduce invocation overhead or increase messages per batch.`
  };
  why[`perf-113`] = {
    0: `Reserved concurrency caps simultaneous invocations and does not initialize environments to shorten Java cold starts.`,
    1: `Provisioned concurrency would keep capacity always ready, which the team rejected as too unpredictable for this traffic.`,
    2: `A longer function timeout allows more execution time after startup and does not reduce cold-start duration.`
  };
  why[`perf-114`] = {
    0: `Increasing only the timeout gives the same slow execution more time and still leads to timeouts without adding CPU.`,
    2: `Reducing ephemeral storage removes temporary disk capacity and does not add CPU to the image-processing function.`,
    3: `SnapStart reduces cold-start initialization time and does not add CPU capacity for this CPU-bound processing.`
  };
  why[`perf-115`] = {
    0: `A REST API with long polling provides request-response interactions and cannot maintain persistent bidirectional browser connections.`,
    1: `A Network Load Balancer distributes connections but does not provide the managed WebSocket API integration with Lambda.`,
    3: `An SQS FIFO queue decouples messages and does not maintain a persistent bidirectional connection to browser clients.`
  };
  why[`perf-116`] = {
    1: `REST APIs support more features but have higher latency and per-request cost than HTTP APIs for this simple JWT-authorized proxy.`,
    2: `An Application Load Balancer can invoke Lambda but is not an API Gateway option and lacks API Gateway JWT authorizer features.`,
    3: `CloudFront Functions run lightweight JavaScript at the edge and cannot serve as a Lambda proxy API with JWT authorization.`
  };
  why[`perf-117`] = {
    1: `Provisioned concurrency pre-warms environments to reduce cold starts and does not route asynchronous success or failure records.`,
    2: `An SQS event source mapping triggers the Lambda function from a queue and is not an output routing mechanism for async results.`,
    3: `API Gateway response caching serves repeated API responses and has no role in routing asynchronous Lambda invocation outcomes.`
  };
  why[`perf-118`] = {
    0: `Reserved concurrency controls Lambda invocations and would not lift the API Gateway account-level throttle causing the 429 responses.`,
    2: `Increasing Lambda memory raises compute and does not change the API Gateway throttling limits that return 429s.`,
    3: `API Gateway caching helps only repeated responses and does not raise the request-rate quota for sustained new traffic.`
  };
  why[`perf-119`] = {
    1: `Provisioned concurrency pre-warms execution environments to reduce cold starts and does not cap bursts to protect the database.`,
    3: `A Lambda layer packages shared libraries and dependencies but provides no concurrency control or failed-event retention.`,
    4: `API Gateway caching applies to synchronous API calls and does not apply to asynchronous Lambda events or capture failures.`
  };
  why[`perf-120`] = {
    2: `The Serverless Application Repository does not provision a managed Apache Kafka cluster for event streams.`,
    3: `It is an application repository for serverless applications, not an OCI container image registry with scanning.`,
    4: `The repository does not replace IAM for authorizing API requests; IAM still controls access to deployed resources.`
  };
  why[`perf-121`] = {
    0: `CloudWatch Logs Insights queries log text but does not trace requests across microservices or build a latency service map.`,
    2: `Compute Optimizer analyzes resource utilization for rightsizing recommendations and does not trace request paths across services.`,
    3: `Managed Grafana displays dashboards and metrics; it is not a distributed tracing service that follows a request's path.`
  };
  why[`perf-122`] = {
    0: `AWS Config tracks resource configuration and compliance history, not application business metrics or percentile alarms.`,
    1: `CloudTrail records API activity for auditing and does not ingest application metrics or alarm on p99 latency.`,
    3: `AWS Health Dashboard reports service events affecting the account and does not collect custom business metrics.`
  };
  why[`perf-123`] = {
    0: `Synthetics canaries run scripted endpoint checks and do not count HTTP 500 entries in JSON application logs into a metric.`,
    2: `An X-Ray sampling rule controls which trace requests are recorded, not log pattern counting or alarm metrics.`,
    3: `A Logs Insights saved query can investigate logs interactively but does not create an alarmable metric from matching events.`
  };
  why[`perf-124`] = {
    0: `CloudTrail records API calls made in the account and does not alert on scheduled maintenance or AWS service events.`,
    1: `AWS Config evaluates resource configuration and compliance rules, not account-specific scheduled maintenance notices.`,
    2: `AWS Artifact provides compliance reports and agreements, not notifications about service events affecting resources.`
  };
  why[`perf-125`] = {
    0: `CloudTrail Event History records API activity and cannot search across CloudWatch log groups for application error patterns.`,
    2: `X-Ray analytics inspects distributed traces and service latencies rather than searching arbitrary log text across log groups.`,
    3: `Cost Explorer analyzes AWS spending and does not query application log data for error patterns.`
  };
  why[`perf-126`] = {
    0: `X-Ray traces requests through services and does not collect CPU, memory, or network metrics for ECS and EKS containers.`,
    1: `Synthetics runs scripted canary checks against endpoints and does not gather aggregate container resource metrics.`,
    3: `Compute Optimizer provides rightsizing recommendations from utilization data and does not present live container metrics and logs.`
  };
  why[`perf-127`] = {
    1: `CloudWatch CPU alarms monitor resource utilization and cannot simulate a scripted browser login flow across Regions.`,
    2: `AWS Health Dashboard reports service events and maintenance, not synthetic browser tests of a login flow.`,
    3: `CloudTrail logs API activity for auditing and does not execute browser scripts or measure availability.`
  };
  why[`perf-128`] = {
    1: `CloudWatch Logs stores and queries log events and does not provide PromQL-compatible metric storage or Grafana dashboards.`,
    3: `CloudTrail records API activity and does not ingest Prometheus metrics or provide Grafana visualization.`,
    4: `Compute Optimizer analyzes resource utilization for rightsizing and does not offer PromQL queries or Grafana dashboards.`
  };
  why[`perf-129`] = {
    0: `Textract extracts text and form fields from documents and does not detect unsafe content or objects in user-uploaded images.`,
    2: `Comprehend analyzes text sentiment and entities and does not identify objects or unsafe imagery.`,
    3: `Kinesis Video Streams ingests and stores video streams and does not itself classify images or moderate content.`
  };
  why[`perf-130`] = {
    0: `Comprehend performs natural language analysis on text and does not extract text or fields from scanned loan application forms.`,
    1: `Rekognition detects objects, faces, and labels in images and does not extract table text or form field values.`,
    3: `Transcribe converts audio speech into text and does not process scanned application documents.`
  };
  why[`perf-131`] = {
    1: `Lex builds conversational chatbots with intents and slots; it does not analyze sentiment or extract entities from thousands of tickets.`,
    2: `Translate converts text between languages and does not detect sentiment or extract entities from support tickets.`,
    3: `Transcribe converts speech to text and does not analyze written ticket sentiment or entities.`
  };
  why[`perf-132`] = {
    0: `Polly generates speech from text, the opposite direction from converting recorded customer calls into searchable text.`,
    1: `Translate translates text between languages and does not transcribe recorded call audio into text.`,
    2: `Lex builds conversational bots with intents and slots rather than transcribing recorded calls.`
  };
  why[`perf-133`] = {
    0: `Comprehend analyzes sentiment and entities in text and does not translate reviews between languages.`,
    1: `Transcribe converts speech audio to text and does not translate written customer reviews.`,
    3: `Polly generates speech from text and does not translate written reviews into English.`
  };
  why[`perf-134`] = {
    0: `Transcribe converts spoken audio into text; it does not generate MP3 voice prompts from written scripts.`,
    2: `Lex builds conversational bots that recognize intents and slots rather than producing synthesized speech audio.`,
    3: `Comprehend analyzes text for sentiment and entities and does not synthesize voice prompts.`
  };
  why[`perf-135`] = {
    1: `Polly converts text to speech and does not manage conversational intents, slot collection, or chatbot dialogue.`,
    2: `Comprehend analyzes text for sentiment and entities and does not build a conversational chatbot with slots.`,
    3: `Rekognition analyzes images and video and does not recognize conversational intents for a bank chatbot.`
  };
  why[`perf-136`] = {
    0: `Comprehend provides prebuilt text analytics and does not train a custom churn prediction model with a managed HTTPS endpoint.`,
    1: `Rekognition provides prebuilt image and video analysis and is not a custom tabular model training and hosting service.`,
    2: `Kinesis Video Streams ingests and stores video and does not train or host custom machine learning models.`
  };
  why[`perf-137`] = {
    0: `Rekognition analyzes images and video but does not ingest, store, and manage live video streams from thousands of cameras.`,
    1: `Transcribe converts speech audio to text and does not handle live camera video ingestion, storage, and playback.`,
    3: `Polly synthesizes speech from text and cannot ingest or store live camera video feeds.`
  };
  why[`perf-138`] = {
    0: `ECS runs containerized backends and does not provide front-end hosting, authentication, and API integration with minimal operations.`,
    2: `Device Farm tests mobile apps on real devices and does not host web front ends or integrate authentication and APIs.`,
    3: `Proton provisions standardized platform services for developers and is not a front-end hosting and authentication service.`
  };
  why[`perf-139`] = {
    1: `Amplify builds and hosts web and mobile front ends and does not provide a device farm for testing on hundreds of real phones.`,
    2: `Proton manages platform service templates and deployments, not app testing across real devices and OS versions.`,
    3: `License Manager tracks software license usage and limits and is unrelated to running mobile app tests on devices.`
  };
  why[`perf-140`] = {
    0: `Elastic Beanstalk deploys applications but does not provide standardized service templates with CI/CD pipelines for platform teams.`,
    1: `Amplify targets web and mobile front-end hosting and authentication, not reusable container service templates with pipelines.`,
    2: `License Manager tracks software licenses and does not define deployment templates or CI/CD pipelines for container services.`
  };
  why[`perf-141`] = {
    0: `AWS Config records resource configuration and compliance and does not track Oracle or SQL Server license entitlements across servers.`,
    1: `AWS Artifact provides compliance reports and agreements, not license usage tracking or enforcement.`,
    3: `The Well-Architected Tool reviews architecture against best practices and does not track vendor license consumption.`
  };
  why[`perf-142`] = {
    0: `Compute Optimizer recommends right-sizing from utilization data and does not guide a review against the six pillars.`,
    2: `Trusted Advisor runs automated best-practice checks and does not provide a structured pillar review that tracks risks over time.`,
    3: `AWS Health reports service events and does not conduct architecture reviews or track improvement items.`
  };
  why[`perf-143`] = {
    0: `Polly generates speech from text and does not produce searchable transcripts from recorded interviews.`,
    2: `Lex builds conversational bots with intents and slots and does not transcribe recordings or translate captions.`,
    4: `Rekognition analyzes images and video and does not convert speech to text or translate it into Spanish captions.`
  };
  why[`perf-144`] = {
    0: `Rekognition analyzes images for objects and labels but does not extract customer and amount fields from scanned loan forms.`,
    1: `Transcribe converts speech audio to text and does not process scanned forms or analyze sentiment in notes.`,
    3: `Polly synthesizes speech from text and neither extracts form fields nor detects sentiment.`
  };
  why[`perf-145`] = {
    0: `Application Migration Service rehosts servers to EC2 and does not first inventory on-premises CPU, memory, and network dependencies.`,
    2: `DataSync transfers file and object data and does not collect server inventory, utilization, or network connection data.`,
    3: `DMS migrates databases rather than inventorying on-premises servers, their resource utilization, and network dependencies.`
  };
  why[`perf-146`] = {
    0: `A DataSync agent moves file data between stores and does not discover servers managed by VMware vCenter.`,
    1: `Application Migration Service replicates servers for rehosting and is not an agentless discovery collector for VMware inventories.`,
    2: `Transfer Family provides managed SFTP and FTPS endpoints and does not discover VMware-managed servers.`
  };
  why[`perf-147`] = {
    0: `Application Discovery Service gathers inventory and dependency data to plan migrations but does not replicate and cut over the VMware VMs.`,
    1: `DataSync moves file data such as NFS and SMB shares and cannot rehost 40 VMware virtual machines to EC2.`,
    3: `DMS migrates databases and does not rehost VMware virtual machines as EC2 instances.`
  };
  why[`perf-148`] = {
    1: `DMS migrates relational databases and does not move Hadoop HDFS file data to S3 with scheduled incremental verification.`,
    2: `Transfer Family provides managed SFTP, FTPS, and FTP endpoints and does not perform HDFS-to-S3 incremental replication.`,
    3: `Application Migration Service rehosts servers and does not transfer 80 TB of HDFS data to S3 with incremental integrity checks.`
  };
  why[`perf-149`] = {
    0: `DMS moves data between databases; it does not convert SQL Server schemas, stored procedures, and views to PostgreSQL itself.`,
    2: `Application Migration Service rehosts entire servers and does not convert database schema code objects between engines.`,
    3: `DataSync transfers file and object data and does not convert SQL Server schema, procedures, and views to PostgreSQL.`
  };
  why[`perf-150`] = {
    0: `DMS migrates databases and cannot move a 20 TB NFS file share to Amazon EFS with incremental transfers.`,
    1: `Transfer Family exposes managed file transfer endpoints rather than performing an NFS-to-EFS migration with incremental sync.`,
    3: `Snowball Edge is for offline bulk transfer and would not make incremental transfers over the existing 1 Gbps connection.`
  };
  why[`perf-151`] = {
    1: `DataSync over a 10 Mbps internet link would take far too long to move 80 TB and does not solve the constrained connection.`,
    2: `Transfer Family needs a working network connection and cannot overcome the 10 Mbps limit for the 80 TB transfer.`,
    3: `Snowcone is a smaller edge device with limited capacity and is less suited than Snowball Edge to a single 80 TB offline transfer.`
  };
  why[`perf-152`] = {
    0: `DataSync moves file and object data between storages and does not provide managed SFTP endpoints for external partners.`,
    1: `Snowball Edge is an offline data transfer device and cannot provide continuously available SFTP uploads for partners.`,
    2: `Application Migration Service rehosts servers and does not offer managed SFTP access for external file uploads to S3.`
  };
  why[`perf-153`] = {
    0: `DMS migrates databases and does not migrate a 15 TB Windows SMB file server to Amazon FSx for Windows.`,
    2: `Transfer Family provides managed SFTP-style endpoints and is not the service for migrating an existing SMB file server's content.`,
    3: `Snowball Edge is for offline bulk transfer and does not migrate an SMB file server to FSx for Windows over the network.`
  };
  why[`perf-154`] = {
    0: `Snowball Edge Storage Optimized is a larger device than needed for 8 TB of local capture and edge compute at the clinic.`,
    1: `Transfer Family needs network access to accept uploads and cannot capture 8 TB locally while connectivity is intermittent.`,
    3: `DataSync is an online transfer service and requires connectivity, so it cannot buffer local capture during intermittent outages.`
  };
  why[`perf-155`] = {
    1: `Snowcone offers much less local compute and storage, so it cannot handle the significant on-rig processing of 40 TB.`,
    2: `DataSync needs network connectivity to move data and does not provide local compute for analyzing 40 TB at the rig.`,
    3: `Application Migration Service rehosts servers to EC2 and does not provide portable edge compute for the oil rig.`
  };
  why[`perf-156`] = {
    1: `DataSync moves file data and does not rehost physical servers to EC2 or migrate the Oracle database to RDS.`,
    3: `Transfer Family provides managed file transfer endpoints and cannot rehost servers or migrate Oracle data.`,
    4: `Snowball Edge moves bulk data offline and does not rehost physical servers or perform database migration with ongoing changes.`
  };
})();
