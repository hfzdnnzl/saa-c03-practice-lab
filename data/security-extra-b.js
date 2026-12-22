/*
 * SAA-C03 Practice Lab — Security expansion part B (sec-111 … sec-195)
 * Topics: encryption, detection, incident response, directory/federation,
 * data protection, and compliance evidence.
 */
(function () {
  const q = window.SAA_DATA.questions;
  q.push(
    // ───────────────────────── Encryption & key management ─────────────────────────
    {
      id: `sec-111`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A data producer in account A writes objects to an S3 bucket in account B using SSE-KMS with a customer-managed key owned by account A. Account B's bucket policy allows the producer to put objects, and account B's analyst role has an IAM policy allowing s3:GetObject and kms:Decrypt. Analysts still receive AccessDenied when they download the objects. What must be updated?`,
      options: [
        `Add s3:GetObject to the KMS key policy in account A`,
        `Update the KMS key policy in account A to allow the analyst role to use the key`,
        `Switch the bucket to SSE-S3 so that analysts can decrypt the objects`,
        `Disable S3 Block Public Access on the bucket`
      ],
      correct: [1],
      explanation: `Both the S3 permissions and the KMS key permissions must allow the request. Because the key is in account A, its key policy must also grant the account B analyst role kms:Decrypt and kms:DescribeKey.`
    },
    {
      id: `sec-112`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A KMS customer-managed key was created with a custom key policy that allows only the payments-application role. A security administrator who has AdministratorAccess in the same account receives AccessDenied when trying to disable the key. What should be done?`,
      options: [
        `Attach an IAM policy with kms:* to the administrator`,
        `Enable automatic key rotation so the key policy is refreshed`,
        `Add the administrator principal to the KMS key policy with the required kms permissions`,
        `Delete the key policy so KMS falls back to IAM policies`
      ],
      correct: [2],
      explanation: `A custom KMS key policy that does not delegate to IAM must explicitly allow the administrator. IAM policies alone cannot grant access that the key policy does not permit.`
    },
    {
      id: `sec-113`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A compliance team requires that a KMS key used for a specific S3 bucket can be used only for S3 requests targeting that bucket, not for direct kms:Decrypt calls or for other AWS services. Which key policy condition should be used?`,
      options: [
        `kms:ViaService for the S3 Regional endpoint and kms:EncryptionContext:aws:s3:arn for the bucket ARN`,
        `aws:SourceVpce restricted to the S3 gateway endpoint`,
        `aws:PrincipalOrgID combined with an s3:prefix condition`,
        `s3:x-amz-server-side-encryption set to aws:kms`
      ],
      correct: [0],
      explanation: `kms:ViaService limits key use to calls made through S3, and the S3 encryption-context condition restricts use to the specified bucket. Bucket-policy conditions control S3 requests, not KMS key use.`
    },
    {
      id: `sec-114`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `An analytics platform stores billions of small objects in S3 with SSE-KMS. CloudWatch shows repeated KMS throttling and KMS request charges are rising, while each object is read many times. The team must keep the customer-managed key. What should be done?`,
      options: [
        `Enable S3 Bucket Keys for the bucket`,
        `Switch the bucket to SSE-S3`,
        `Use a longer KMS key`,
        `Move the objects to S3 Standard-IA`
      ],
      correct: [0],
      explanation: `S3 Bucket Keys use a bucket-level key to derive data keys, reducing calls to KMS for high-volume SSE-KMS workloads. SSE-S3 would remove the customer-managed key requirement.`
    },
    {
      id: `sec-115`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A team has migrated off a workload and wants to delete the KMS key that encrypted its old RDS snapshots. The snapshots must be retained for seven years for audit. What should the team do before deleting the key?`,
      options: [
        `Delete the key now; RDS snapshots keep their own copy of the key material`,
        `Do nothing; KMS keeps a recoverable backup of deleted keys for seven years`,
        `Make encrypted copies of the snapshots under another key, verify the copies, and then schedule deletion of the old key`,
        `Enable automatic rotation so the deleted key can be restored later`
      ],
      correct: [2],
      explanation: `Deleting a KMS key is irreversible and makes ciphertext that depends on it unreadable. Re-encrypt or copy the snapshots under a new key first, then schedule deletion within the 7-30 day waiting period.`
    },
    {
      id: `sec-116`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A regulator requires that key material used to encrypt data in AWS originate from the company's on-premises hardware and that the company be able to remove that material. The application already uses KMS APIs, and the company does not want to operate a dedicated HSM cluster. Which capability should be used?`,
      options: [
        `A KMS key with imported key material`,
        `An AWS CloudHSM cluster`,
        `A KMS multi-Region key`,
        `SSE-C on S3`
      ],
      correct: [0],
      explanation: `KMS supports imported key material, which the company can delete to render the key unusable. Imported material does not support automatic rotation, and CloudHSM would require operating a dedicated cluster.`
    },
    {
      id: `sec-117`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A company must give an external partner temporary permission to use a KMS key for a 30-day project. The security team does not want to edit the key policy for every partner and wants a permission that can be retired independently. What should the team create?`,
      options: [
        `An IAM user for the partner with kms:Decrypt permissions`,
        `A KMS grant that allows the partner principal the required operations`,
        `A new KMS key for each partner and share the key material`,
        `A CloudHSM cluster for the partner`
      ],
      correct: [1],
      explanation: `KMS grants give a principal temporary, scoped permissions to a key and can be retired without changing the key policy. An IAM user in the account would still need key-policy permission and is not a scoped temporary grant.`
    },
    {
      id: `sec-118`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A startup wants every new EBS volume and snapshot created in its account to be encrypted with a specific customer-managed KMS key, without relying on engineers to select encryption. Existing unencrypted volumes must also be encrypted. Which approach meets both requirements?`,
      options: [
        `Turn on S3 default encryption for the account`,
        `Attach a tag policy that requires an Encrypted tag`,
        `Create a separate KMS key for each volume`,
        `Enable EBS encryption by default for each Region with the customer-managed key, then create encrypted copies of existing volumes and snapshots`
      ],
      correct: [3],
      explanation: `EBS encryption-by-default is an account-level setting per Region that encrypts new volumes and snapshots. Existing unencrypted data must be re-encrypted by copying the volume or snapshot.`
    },
    {
      id: `sec-119`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `An application cannot be changed to use AWS SDK encryption APIs, but it can send HTTPS requests with extra headers. The security team must not let AWS retain the encryption key and wants S3 to decrypt each object when it is uploaded. Which S3 encryption option meets these constraints?`,
      options: [
        `SSE-S3`,
        `SSE-KMS`,
        `SSE-C`,
        `Client-side encryption with a KMS key`
      ],
      correct: [2],
      explanation: `SSE-C uses the key supplied by the caller in the request headers, and S3 does not store that key. The application must use HTTPS, and key management remains the customer's responsibility.`
    },
    {
      id: `sec-120`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A compliance rule requires encryption at rest for a production RDS for PostgreSQL database that was originally created without encryption. A short maintenance window is acceptable. What should the team do?`,
      options: [
        `Modify the DB instance to enable encryption in place`,
        `Snapshot the database, restore the snapshot into a new encrypted DB instance, and cut over during the maintenance window`,
        `Enable encryption on the existing EBS volumes backing the database`,
        `Create an unencrypted read replica and enable encryption on the replica`
      ],
      correct: [1],
      explanation: `RDS cannot enable storage encryption in place on an existing unencrypted instance. The supported path is to restore a snapshot into a new instance with encryption enabled, then cut over.`
    },
    {
      id: `sec-121`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A company imported a certificate from its on-premises certificate authority into AWS Certificate Manager and attached it to an Application Load Balancer. The certificate is now close to expiry, and the team expects ACM to renew it automatically. What should the team do?`,
      options: [
        `Import the renewed certificate from the on-premises CA before the current certificate expires`,
        `Wait for ACM to renew the imported certificate automatically`,
        `Move the certificate to CloudHSM so ACM can renew it`,
        `Delete the certificate and create a self-signed certificate in ACM`
      ],
      correct: [0],
      explanation: `ACM automatically renews certificates it issues, but imported certificates are not automatically renewed. The team must obtain and import the renewed certificate.`
    },
    {
      id: `sec-122`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `An organization must issue short-lived TLS certificates to thousands of internal microservices through an API. The certificates must be trusted only within the organization and must not be publicly trusted. Which AWS service should be used?`,
      options: [
        `AWS Certificate Manager public certificates`,
        `AWS CloudHSM`,
        `AWS Secrets Manager`,
        `AWS Private Certificate Authority (AWS Private CA)`
      ],
      correct: [3],
      explanation: `AWS Private CA issues private certificates from a CA that the organization controls, without public trust. ACM public certificates are publicly trusted, and CloudHSM and Secrets Manager do not issue certificates.`
    },
    {
      id: `sec-123`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `An application uses KMS APIs to encrypt data for S3 and EBS, but a compliance requirement says the keys must be stored in a dedicated HSM cluster that the company controls. The team wants to keep using KMS APIs. What should the team configure?`,
      options: [
        `A KMS key with imported key material`,
        `A KMS multi-Region key`,
        `A KMS custom key store backed by an AWS CloudHSM cluster`,
        `SSE-C for S3 and client-side encryption for EBS`
      ],
      correct: [2],
      explanation: `A KMS custom key store connects KMS to a CloudHSM cluster so KMS API calls use keys held in dedicated HSMs. Imported key material still uses KMS-managed HSMs, not a customer-controlled cluster.`
    },
    {
      id: `sec-124`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A service encrypts large PDF files locally before storing them in S3. The team wants to use a KMS customer-managed key but does not want to call KMS for each file or send file contents to KMS. What is the recommended approach?`,
      options: [
        `Call kms:Encrypt once for each file and upload the ciphertext`,
        `Call kms:GenerateDataKey, encrypt each file locally with the plaintext data key, and store the encrypted data key with the file`,
        `Use SSE-KMS for each object and skip local encryption`,
        `Store the KMS key in the application configuration and encrypt files directly`
      ],
      correct: [1],
      explanation: `Envelope encryption uses GenerateDataKey to obtain a data key, encrypts the data locally, and stores the encrypted data key with the ciphertext. The KMS key itself is never exposed to the application.`
    },
    {
      id: `sec-125`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `A security policy requires the KMS key that protects S3 objects to rotate every year, and existing objects must remain decryptable without being re-encrypted. The key is a symmetric customer-managed key created with default settings. What should the team do?`,
      options: [
        `Enable automatic key rotation on the key`,
        `Create a new key every year and delete the old key`,
        `Import new key material every year and delete the old material`,
        `Migrate the key to CloudHSM and rotate it there`
      ],
      correct: [0],
      explanation: `Automatic rotation creates new key material while KMS retains older key versions so existing ciphertext remains decryptable. Imported key material does not support automatic rotation, and deleting the old key would break decryption.`
    },
    {
      id: `sec-126`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `single`,
      stem: `An application must sign licence tokens with a private key that never leaves AWS, and a separate verification service must validate the signatures by using a public key. Which KMS key type should be used?`,
      options: [
        `A symmetric encryption key used with GenerateMac`,
        `An SSE-KMS key used with S3`,
        `A KMS key with imported key material`,
        `An asymmetric KMS key used for Sign and Verify`
      ],
      correct: [3],
      explanation: `Asymmetric KMS keys support digital signing and verification; the public key can be shared while the private key never leaves KMS. A symmetric key cannot provide a separate verification key.`
    },
    {
      id: `sec-127`,
      domain: `security`,
      topic: `sec-encryption`,
      type: `multi`,
      stem: `A company is launching an S3 bucket that must encrypt every object with a customer-managed KMS key even when the application omits encryption headers. The bucket will serve millions of GET requests per day, and the team wants to limit KMS request charges. Which two actions should the team take?`,
      options: [
        `Switch the default encryption to SSE-S3`,
        `Configure default bucket encryption to use SSE-KMS with the customer-managed key`,
        `Use SSE-C for all uploads`,
        `Enable S3 Bucket Keys for the bucket`,
        `Store the KMS key with each object in the bucket`
      ],
      correct: [1, 3],
      explanation: `Default bucket encryption with SSE-KMS ensures objects are encrypted when the client omits encryption headers. S3 Bucket Keys reduce KMS calls for high-volume SSE-KMS workloads without changing the key used.`
    },

    // ───────────────────────── Audit, detection & compliance ─────────────────────────
    {
      id: `sec-128`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A company's AWS API activity normally follows a predictable pattern. The security team wants to be notified when write activity spikes or error rates rise beyond the normal baseline, without building its own analytics for every service. Which CloudTrail feature should be enabled?`,
      options: [
        `CloudTrail data events`,
        `CloudTrail log file validation`,
        `CloudTrail Insights`,
        `CloudTrail event history`
      ],
      correct: [2],
      explanation: `CloudTrail Insights establishes a baseline and detects unusual API call rates or error rates. Data events record object-level access, and log file validation checks log integrity.`
    },
    {
      id: `sec-129`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `An auditor needs to know which IAM principal called GetObject for a specific S3 bucket on a specific day, and the records must come from CloudTrail. Management events are already enabled. What else is required?`,
      options: [
        `Enable S3 server access logging for the bucket`,
        `Enable CloudTrail data events for the bucket`,
        `Enable CloudTrail Insights on the trail`,
        `Enable S3 Object Lock on the bucket`
      ],
      correct: [1],
      explanation: `GetObject is a data event, not a management event, so a trail must be configured to record S3 data events for the bucket. Server access logging records requests but is not a CloudTrail record.`
    },
    {
      id: `sec-130`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `An auditor needs to verify that CloudTrail log files delivered to S3 were not altered after delivery. Which capability should be enabled?`,
      options: [
        `S3 Versioning`,
        `S3 Object Lock in governance mode`,
        `CloudTrail Insights`,
        `CloudTrail log file validation`
      ],
      correct: [3],
      explanation: `CloudTrail log file validation creates digest files that can be used to verify that log files were not changed after delivery. Versioning and Object Lock protect stored files but do not provide the integrity digest.`
    },
    {
      id: `sec-131`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A company operates workloads in several Regions but currently has a trail only in us-east-1. Security wants API activity from all Regions captured and retained for seven years. What should be configured?`,
      options: [
        `A multi-Region CloudTrail trail with an S3 lifecycle policy that retains the log objects for seven years`,
        `CloudTrail Insights enabled in each Region`,
        `Only the default event history, because it stores 90 days of events in all Regions`,
        `S3 server access logging on the trail bucket`
      ],
      correct: [0],
      explanation: `A multi-Region trail records activity in every Region and can deliver to a central S3 bucket whose lifecycle policy retains the logs. Event history is limited to 90 days.`
    },
    {
      id: `sec-132`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `GuardDuty has been monitoring an account for a year. The company has just deployed Amazon EKS clusters and RDS databases and wants GuardDuty to analyze Kubernetes audit logs and RDS login activity. What should be done?`,
      options: [
        `Install the GuardDuty agent on each worker node and database host`,
        `Enable GuardDuty EKS Protection and RDS Protection`,
        `Enable Amazon Inspector for EKS and RDS`,
        `Enable Amazon Macie for the VPC`
      ],
      correct: [1],
      explanation: `GuardDuty EKS Protection analyzes Kubernetes audit logs, and RDS Protection analyzes RDS login activity. GuardDuty is agentless, and Inspector finds vulnerabilities rather than analyzing these logs.`
    },
    {
      id: `sec-133`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A security team wants GuardDuty enabled automatically in every existing and future account of an AWS Organization, with one security account viewing all findings. Which setup should be used?`,
      options: [
        `Enable GuardDuty separately in every account and forward findings by email`,
        `Use an SCP to deny guardduty:CreateDetector in member accounts`,
        `Designate the security account as the GuardDuty delegated administrator, enable GuardDuty in the organization, and configure auto-enable for new accounts`,
        `Create an organization trail and analyze findings in CloudTrail`
      ],
      correct: [2],
      explanation: `The delegated administrator manages GuardDuty for member accounts and can auto-enable new accounts through Organizations. An SCP denying detector creation would prevent GuardDuty rather than centralize it.`
    },
    {
      id: `sec-134`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A company wants GuardDuty to identify suspicious access patterns to S3 data, such as unusual GetObject calls or access from unusual locations. Which GuardDuty capability should be enabled?`,
      options: [
        `Malware Protection for EC2`,
        `Runtime Monitoring for ECS`,
        `RDS Protection`,
        `S3 Protection`
      ],
      correct: [3],
      explanation: `GuardDuty S3 Protection analyzes S3 data-access events to detect suspicious behavior. Malware scanning and ECS runtime monitoring address different resource types.`
    },
    {
      id: `sec-135`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A CI pipeline pushes a new container image to Amazon ECR several times a day. Security wants operating system and package vulnerabilities identified automatically for each pushed image and findings available per image digest. What should be enabled?`,
      options: [
        `Amazon Inspector with ECR image scanning`,
        `Amazon GuardDuty with S3 Protection`,
        `AWS Security Hub with the PCI DSS standard`,
        `AWS Config with the restricted-ssh rule`
      ],
      correct: [0],
      explanation: `Amazon Inspector scans container images in ECR for operating system and package vulnerabilities and reports findings for each image. GuardDuty detects threats and Security Hub aggregates findings; neither performs the vulnerability scan.`
    },
    {
      id: `sec-136`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A company requires all S3 buckets to have Block Public Access enabled. When a developer disables it, the bucket must be remediated automatically without waiting for a manual review. Which approach should be used?`,
      options: [
        `Enable GuardDuty S3 Protection`,
        `Use an AWS Config rule for S3 public access with automatic remediation`,
        `Create a CloudTrail trail and review the logs weekly`,
        `Use an S3 bucket policy that denies public ACLs`
      ],
      correct: [1],
      explanation: `AWS Config evaluates the bucket configuration and can run an automatic remediation action, such as a Systems Manager Automation document, when the rule is noncompliant. A bucket policy alone does not re-enable the Block Public Access setting.`
    },
    {
      id: `sec-137`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A company with 30 accounts and six Regions needs a single view of AWS Config compliance data, and the security team wants to query it from one account. What should be configured?`,
      options: [
        `A CloudTrail organization trail`,
        `An AWS Security Hub aggregator`,
        `An AWS Config aggregator in the security account`,
        `AWS Systems Manager Inventory`
      ],
      correct: [2],
      explanation: `An AWS Config aggregator collects configuration and compliance data from multiple accounts and Regions into one account. A CloudTrail trail records API activity, and Security Hub aggregates security findings.`
    },
    {
      id: `sec-138`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `During an incident, security needs to determine which source IP addresses were rejected by a subnet's network ACL. AWS WAF logs only HTTP traffic and do not cover this. Which feature should be enabled?`,
      options: [
        `VPC Flow Logs for the subnet`,
        `Amazon GuardDuty findings for the VPC`,
        `AWS CloudTrail data events for the subnet`,
        `AWS Config network ACL configuration history`
      ],
      correct: [0],
      explanation: `VPC Flow Logs record accepted and rejected IP traffic for network interfaces in the subnet, including the source and destination addresses. GuardDuty analyzes flow logs for threat detection but does not list rejected flows for incident analysis.`
    },
    {
      id: `sec-139`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A company wants to identify S3 buckets and IAM roles in an account that are shared with external principals, without manually reviewing every policy. Which service should be used?`,
      options: [
        `Amazon Macie`,
        `Amazon GuardDuty`,
        `AWS Config`,
        `IAM Access Analyzer`
      ],
      correct: [3],
      explanation: `IAM Access Analyzer analyzes resource policies to identify resources that are shared with principals outside the zone of trust. Macie finds sensitive data, and Config evaluates configuration rules.`
    },
    {
      id: `sec-140`,
      domain: `security`,
      topic: `sec-detection`,
      type: `single`,
      stem: `A security team must receive an alert whenever the root user signs in to the account's console. Which solution should be used?`,
      options: [
        `An Amazon GuardDuty finding for EC2 network anomalies`,
        `A CloudTrail trail that delivers events to CloudWatch Logs, with a metric filter and alarm for root console sign-in events`,
        `An AWS Config rule that checks whether the root user has access keys`,
        `An S3 server access log alarm on the root bucket`
      ],
      correct: [1],
      explanation: `Root console sign-in is a CloudTrail management event, so an event pattern or metric filter for the root user can trigger an alarm. Checking for root access keys is useful but does not detect sign-ins.`
    },
    {
      id: `sec-141`,
      domain: `security`,
      topic: `sec-detection`,
      type: `multi`,
      stem: `A security team wants to detect when a security group is changed to allow SSH from the internet and when an EC2 instance communicates with a command-and-control server. Which two services should be used?`,
      options: [
        `Amazon Inspector`,
        `Amazon Macie`,
        `AWS Config`,
        `AWS Shield Advanced`,
        `Amazon GuardDuty`
      ],
      correct: [2, 4],
      explanation: `An AWS Config rule such as restricted-ssh evaluates security group rules for internet SSH access; GuardDuty detects EC2 instances contacting known command-and-control servers. Inspector assesses vulnerabilities and Macie classifies S3 data.`
    },
    {
      id: `sec-142`,
      domain: `security`,
      topic: `sec-detection`,
      type: `multi`,
      stem: `A company needs to discover which S3 buckets contain credit card numbers and to validate that S3 bucket policies do not allow public access. Which two services should be used?`,
      options: [
        `Amazon Macie`,
        `Amazon Inspector`,
        `AWS Config`,
        `Amazon GuardDuty`,
        `Amazon Detective`
      ],
      correct: [0, 2],
      explanation: `Macie uses managed data identifiers to find sensitive data such as credit card numbers in S3. AWS Config rules evaluate bucket policies and public-access settings against the required configuration.`
    },

    // ───────────────────────── Incident response & findings ─────────────────────────
    {
      id: `sec-143`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `A security operations center receives findings from GuardDuty, Inspector, Macie, and a third-party scanner. Analysts want one console with normalized severity and a consistent workflow for tracking each finding. Which service should be used?`,
      options: [
        `AWS Security Hub`,
        `AWS Config`,
        `Amazon Detective`,
        `AWS CloudTrail`
      ],
      correct: [0],
      explanation: `Security Hub aggregates and normalizes findings from AWS and third-party tools, then provides severity, workflow status, and insights. Config evaluates resource configuration and Detective investigates activity.`
    },
    {
      id: `sec-144`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `The security team wants high-severity Security Hub findings to automatically change workflow status and add a note, while low-severity findings remain new, without writing custom code. Which Security Hub feature should be used?`,
      options: [
        `Security Hub insights`,
        `Security Hub automation rules`,
        `Security Hub custom actions`,
        `Security Hub standards`
      ],
      correct: [1],
      explanation: `Automation rules evaluate findings and perform actions such as updating workflow status and adding notes without custom code. Custom actions send findings to a target, and insights show trends.`
    },
    {
      id: `sec-145`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `A SOC manager wants a dashboard that shows which Security Hub finding types are increasing week over week and which titles have the highest counts. Which Security Hub feature should be used?`,
      options: [
        `Automation rules`,
        `Custom actions`,
        `Insights`,
        `Standards`
      ],
      correct: [2],
      explanation: `Security Hub insights are saved queries and grouped views that show trends and top finding types. Automation rules change findings, and standards evaluate compliance controls.`
    },
    {
      id: `sec-146`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `An analyst selects a Security Hub finding about an exposed EC2 instance and wants to launch a pre-approved response runbook for that finding on demand. Which Security Hub feature should be configured?`,
      options: [
        `An insight`,
        `An automation rule`,
        `A custom standard`,
        `A custom action`
      ],
      correct: [3],
      explanation: `A Security Hub custom action sends a selected finding to an EventBridge rule, which can start a pre-approved response workflow such as a Systems Manager Automation runbook. Insights and standards do not launch workflows.`
    },
    {
      id: `sec-147`,
      domain: `security`,
      topic: `sec-incident`,
      type: `multi`,
      stem: `A company wants Security Hub findings from member accounts and from multiple Regions consolidated into a single Region, managed by one security account. Which two actions should be taken?`,
      options: [
        `Create a separate Security Hub insight in every member account`,
        `Designate the security account as the Security Hub delegated administrator`,
        `Disable the default Security Hub standards in member accounts`,
        `Send findings to CloudTrail for cross-Region aggregation`,
        `Create a Security Hub cross-Region aggregator in the home Region`
      ],
      correct: [1, 4],
      explanation: `The delegated administrator manages Security Hub across member accounts, and a cross-Region aggregator combines findings from source Regions into the home Region. Insights and CloudTrail do not perform this aggregation.`
    },
    {
      id: `sec-148`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `A Security Hub finding points to a compromised IAM role. An analyst needs to understand how the actor obtained credentials, which IP addresses and resources were involved, and how the activity relates over time across GuardDuty, CloudTrail, and VPC Flow Logs. Which service should be used?`,
      options: [
        `Amazon Detective`,
        `AWS Config`,
        `Amazon Inspector`,
        `AWS Artifact`
      ],
      correct: [0],
      explanation: `Detective builds a behavior graph from CloudTrail, VPC Flow Logs, GuardDuty, and other data, letting analysts investigate relationships and activity timelines. Config records resource configuration, not investigative behavior graphs.`
    },
    {
      id: `sec-149`,
      domain: `security`,
      topic: `sec-incident`,
      type: `multi`,
      stem: `GuardDuty reports that an EC2 instance is communicating with a malicious command-and-control server. The incident response plan requires containing the instance and preserving forensic evidence. Which two actions should be taken?`,
      options: [
        `Replace the instance's security group with a restrictive quarantine group that blocks network access`,
        `Terminate the instance immediately so the attacker cannot use it`,
        `Stop the instance without taking any other action`,
        `Create EBS snapshots of the instance's volumes for investigation`,
        `Delete the CloudTrail trail for the account`
      ],
      correct: [0, 3],
      explanation: `A quarantine security group cuts network access while keeping the instance available for analysis, and EBS snapshots preserve disk evidence. Terminating the instance or deleting logs would destroy evidence.`
    },
    {
      id: `sec-150`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `GuardDuty reports that an IAM user's access key is being used from an unusual location. The security team confirms the key is compromised. What should the team do first to stop further use while retaining the ability to investigate the activity?`,
      options: [
        `Delete the IAM user immediately`,
        `Deactivate and rotate the access key, then review CloudTrail for activity by that key`,
        `Delete the entire CloudTrail trail so the attacker cannot hide activity`,
        `Disable GuardDuty in the account`
      ],
      correct: [1],
      explanation: `Deactivating the compromised key stops further use, and rotating credentials restores legitimate access. Retain logs and investigate CloudTrail activity; deleting the user or logs would impair analysis.`
    },
    {
      id: `sec-151`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `A company wants responders to be paged, incidents tracked, and runbook steps recorded in one place across multiple AWS accounts when a critical finding occurs. Which AWS capability is designed for this coordinated response?`,
      options: [
        `AWS Security Hub custom actions only`,
        `Amazon Detective`,
        `AWS Systems Manager Incident Manager`,
        `AWS Artifact`
      ],
      correct: [2],
      explanation: `Incident Manager manages the incident lifecycle, including engaging responders, paging contacts, and tracking runbooks across accounts. Security Hub can trigger responses, but it is not the on-call and incident coordination service.`
    },
    {
      id: `sec-152`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `After a breach, the board asks for AWS's independent third-party audit reports for the services involved so the company can assess AWS's controls. Where can the team obtain these reports?`,
      options: [
        `AWS CloudTrail`,
        `AWS Config`,
        `Amazon Detective`,
        `AWS Artifact`
      ],
      correct: [3],
      explanation: `AWS Artifact provides on-demand access to AWS compliance reports and agreements, including third-party audit reports. CloudTrail, Config, and Detective contain the company's own activity and configuration data.`
    },
    {
      id: `sec-153`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `A company wants to retain Security Hub findings for five years for later investigation. Security Hub retains findings for only 90 days by default. How should the company retain them longer?`,
      options: [
        `Create an EventBridge rule that sends Security Hub findings to an S3 bucket for long-term storage`,
        `Change the Security Hub findings retention setting to five years`,
        `Enable AWS Config to store the findings for five years`,
        `Use AWS Artifact to archive the findings`
      ],
      correct: [0],
      explanation: `Security Hub findings can be routed through EventBridge to a durable destination such as S3 or CloudWatch Logs for long-term retention. The 90-day finding retention is not a configurable field, and Artifact stores AWS compliance reports, not customer findings.`
    },
    {
      id: `sec-154`,
      domain: `security`,
      topic: `sec-incident`,
      type: `single`,
      stem: `A security team wants a high-severity Security Hub finding to automatically start a remediation runbook without analyst action. Which combination should be used?`,
      options: [
        `Amazon Detective plus AWS Config`,
        `An EventBridge rule that matches the Security Hub finding and targets a Systems Manager Automation runbook`,
        `A GuardDuty finding plus an SNS topic`,
        `An S3 lifecycle rule plus a Lambda function`
      ],
      correct: [1],
      explanation: `Security Hub sends findings to EventBridge, where a rule can match severity and invoke a remediation target such as Systems Manager Automation. Manual analyst initiation would use a custom action instead.`
    },

    // ───────────────────────── Directory & workforce identity ─────────────────────────
    {
      id: `sec-155`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A company wants EC2 instances and Amazon WorkSpaces to use its existing on-premises Active Directory, but security policy requires that directory data remain on-premises and no domain controllers be deployed in AWS. Which AWS Directory Service option should be used?`,
      options: [
        `AD Connector`,
        `AWS Managed Microsoft AD`,
        `Simple AD`,
        `Amazon Cognito user pools`
      ],
      correct: [0],
      explanation: `AD Connector is a directory gateway that proxies authentication to an on-premises AD without storing directory data in AWS. Managed Microsoft AD stores a directory in AWS, and Simple AD is an AD-compatible directory in AWS.`
    },
    {
      id: `sec-156`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A company has no on-premises Microsoft Active Directory but needs a Microsoft AD-compatible directory for EC2 domain joins and Amazon FSx for Windows File Server. It wants AWS to manage the domain controllers and provide Multi-AZ availability. Which option should be used?`,
      options: [
        `AD Connector`,
        `AWS Managed Microsoft AD`,
        `Simple AD`,
        `Amazon Cognito user pools`
      ],
      correct: [1],
      explanation: `AWS Managed Microsoft AD runs a managed Microsoft Active Directory in AWS across Availability Zones. AD Connector requires an existing on-premises AD, and Simple AD is an AD-compatible directory that does not provide Microsoft AD features.`
    },
    {
      id: `sec-157`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A small startup needs a low-cost, AD-compatible directory for 200 users so that Linux EC2 instances can authenticate against it. It does not need trusts with an on-premises AD or advanced Microsoft AD features. Which AWS Directory Service option should be used?`,
      options: [
        `AWS Managed Microsoft AD`,
        `AD Connector`,
        `Simple AD`,
        `AWS IAM Identity Center`
      ],
      correct: [2],
      explanation: `Simple AD is a low-cost, AD-compatible managed directory for workloads that do not need trusts or full Microsoft AD capabilities. AD Connector proxies to an on-premises AD, and Identity Center is an SSO service, not a directory for EC2 domain joins.`
    },
    {
      id: `sec-158`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A company uses IAM Identity Center with Okta as an external identity provider. New employees appear in Identity Center only after an administrator manually adds them, and deactivated employees remain assigned to AWS accounts. What should be configured?`,
      options: [
        `Enable IAM Identity Center's built-in directory and import users from Okta by CSV`,
        `Create an IAM user for each employee and synchronize passwords with Okta`,
        `Use AWS Directory Service for Microsoft Active Directory as a second identity provider`,
        `Enable SCIM automatic provisioning between Okta and IAM Identity Center so users and groups are created and deactivated automatically`
      ],
      correct: [3],
      explanation: `Identity Center can use SCIM to automatically provision and deprovision users and groups from an external IdP. Without SCIM, account assignments can remain for users who were removed from the IdP.`
    },
    {
      id: `sec-159`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A company uses IAM Identity Center and AWS Organizations. When new AWS accounts are added to the "Operations" organizational unit, the operations group should automatically receive the same permission set in those accounts. What should the team do?`,
      options: [
        `Assign the permission set to the Operations organizational unit in Identity Center`,
        `Create an IAM role in each new account manually and add the group to it`,
        `Attach the permission set to each user individually`,
        `Create an SCP that allows the operations group to assume a role`
      ],
      correct: [0],
      explanation: `Identity Center supports account assignments at the organizational-unit level, so new accounts added to the OU inherit the permission set for the group. SCPs limit permissions and do not grant access.`
    },
    {
      id: `sec-160`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A legacy on-premises application authenticates its users against a corporate SAML 2.0 identity provider and needs temporary AWS credentials to call AWS APIs. It cannot use the AWS console or IAM Identity Center. Which STS operation should it call?`,
      options: [
        `AssumeRoleWithWebIdentity`,
        `AssumeRoleWithSAML`,
        `GetSessionToken`,
        `GetFederationToken`
      ],
      correct: [1],
      explanation: `AssumeRoleWithSAML exchanges a SAML assertion from a trusted identity provider for temporary role credentials. AssumeRoleWithWebIdentity is for OIDC/JWT tokens, and GetSessionToken is for IAM users with MFA.`
    },
    {
      id: `sec-161`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A mobile application obtains an OIDC ID token from a third-party identity provider and must exchange it directly for temporary AWS credentials. The company does not want to use Cognito. Which STS operation should be used?`,
      options: [
        `AssumeRoleWithSAML`,
        `GetFederationToken`,
        `AssumeRoleWithWebIdentity`,
        `GetSessionToken`
      ],
      correct: [2],
      explanation: `AssumeRoleWithWebIdentity accepts an OIDC or OAuth 2.0 token from a trusted provider and returns temporary credentials for an IAM role. SAML and IAM user session APIs do not accept OIDC tokens.`
    },
    {
      id: `sec-162`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A consumer web application needs customer sign-up and sign-in through Google and Facebook and needs JWT tokens that API Gateway can validate. Customers will not access AWS resources directly. Which service should be used?`,
      options: [
        `Amazon Cognito identity pools`,
        `AWS IAM Identity Center`,
        `AWS Directory Service for Microsoft Active Directory`,
        `Amazon Cognito user pools`
      ],
      correct: [3],
      explanation: `Cognito user pools handle sign-up, sign-in, federation with social providers, and issuance of JWT tokens that API Gateway can validate. Identity pools are for obtaining temporary AWS credentials, which this application does not need.`
    },
    {
      id: `sec-163`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A mobile app authenticates users with a Cognito user pool and then uses a Cognito identity pool to obtain temporary AWS credentials for uploading to an S3 bucket. Each user must be able to upload only to a prefix named with their Cognito identity ID. How should this be enforced?`,
      options: [
        `Use an IAM role for the identity pool with a policy that references the cognito-identity.amazonaws.com:sub policy variable in the S3 prefix ARN`,
        `Enable S3 versioning and let each user choose a prefix in the request`,
        `Create one IAM user per customer and embed its access key in the app`,
        `Use a public-read bucket ACL and rely on application logic`
      ],
      correct: [0],
      explanation: `An identity pool role can use the cognito-identity.amazonaws.com:sub policy variable to scope permissions to the caller's identity ID. Application-side checks and per-user IAM users do not enforce least privilege at the AWS API.`
    },
    {
      id: `sec-164`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A single-page application is a public OAuth client, so it cannot keep a client secret. It must authenticate users with a Cognito user pool and receive tokens. Which OAuth 2.0 flow should be configured?`,
      options: [
        `Client credentials grant`,
        `Authorization code grant with PKCE`,
        `Implicit grant`,
        `Resource owner password grant`
      ],
      correct: [1],
      explanation: `Authorization code with PKCE is the recommended flow for public clients because it protects the code exchange without a client secret. The client credentials flow is for machine-to-machine access, and the implicit flow is legacy and less secure.`
    },
    {
      id: `sec-165`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A company uses Okta as the external identity source for IAM Identity Center. The security team enables the MFA setting in Identity Center, but users can still sign in through Okta with only a password. Why?`,
      options: [
        `Identity Center MFA must be enabled separately in each AWS account`,
        `SCIM provisioning was not enabled, so MFA settings are not synchronized`,
        `When an external identity provider is used, MFA must be enforced in that provider rather than in Identity Center`,
        `The users need IAM users before MFA can be enforced`
      ],
      correct: [2],
      explanation: `When Identity Center uses an external IdP, authentication and MFA happen at the IdP; Identity Center's MFA settings apply to users in the Identity Center directory. Enforce MFA in Okta.`
    },
    {
      id: `sec-166`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `A company is migrating SQL Server to Amazon RDS for SQL Server and wants Windows Authentication with credentials from its on-premises Active Directory. It wants AWS to manage the AD infrastructure and needs a trust to the on-premises domain. Which configuration should be used?`,
      options: [
        `AD Connector joined to the RDS instance`,
        `Simple AD with a one-way trust`,
        `Cognito user pools for database authentication`,
        `AWS Managed Microsoft AD with a trust to the on-premises AD, and RDS joined to the managed domain`
      ],
      correct: [3],
      explanation: `RDS for SQL Server supports Windows Authentication with AWS Managed Microsoft AD. AD Connector and Simple AD are not supported for RDS Windows Authentication, and a trust lets on-premises users authenticate through the managed domain.`
    },
    {
      id: `sec-167`,
      domain: `security`,
      topic: `sec-directory`,
      type: `single`,
      stem: `Employees federate into an IAM role through a SAML 2.0 identity provider. Finance staff must be able to access a bucket only when their IdP department attribute is Finance. Which approach enforces this?`,
      options: [
        `Map the SAML department attribute to a session tag and use an aws:PrincipalTag/department condition in the bucket policy`,
        `Create a separate IAM user for every finance employee`,
        `Enable S3 Block Public Access on the bucket`,
        `Use an aws:SourceIp condition for the finance office IP range`
      ],
      correct: [0],
      explanation: `SAML attribute mappings can set session tags, and an IAM or bucket policy condition on aws:PrincipalTag can restrict access based on the department asserted by the IdP. Separate IAM users would not use federation and do not scale.`
    },
    {
      id: `sec-168`,
      domain: `security`,
      topic: `sec-directory`,
      type: `multi`,
      stem: `A hospital has 4,000 employees who must sign in through its existing SAML 2.0 identity provider and access three AWS accounts, and 2 million patients who sign in to a portal with Google and Apple and never access AWS resources directly. Which two AWS services should be used?`,
      options: [
        `Amazon Cognito identity pools`,
        `AWS IAM Identity Center`,
        `Amazon Cognito user pools`,
        `AWS Directory Service for Microsoft Active Directory`,
        `IAM users for each employee and patient`
      ],
      correct: [1, 2],
      explanation: `Identity Center provides workforce SSO to AWS accounts using the existing SAML IdP. Cognito user pools handle customer sign-in and social federation for the patient portal; identity pools would be needed only to obtain AWS credentials, which patients do not use.`
    },
    {
      id: `sec-169`,
      domain: `security`,
      topic: `sec-directory`,
      type: `multi`,
      stem: `A company must keep its Active Directory data on-premises, let employees access AWS accounts with their AD credentials, and avoid deploying domain controllers in AWS. Which two components should be used?`,
      options: [
        `AD Connector`,
        `AWS Managed Microsoft AD`,
        `Simple AD`,
        `Amazon Cognito user pools`,
        `AWS IAM Identity Center`
      ],
      correct: [0, 4],
      explanation: `AD Connector proxies authentication to the on-premises AD without storing directory data in AWS, and Identity Center uses it as the identity source for account access. Managed Microsoft AD would store a directory in AWS, and Cognito is for customer identity.`
    },

    // ───────────────────────── Data protection & privacy ─────────────────────────
    {
      id: `sec-170`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A security team must analyze 200 S3 buckets for sensitive data every week and must be able to rerun a one-time analysis of a single bucket immediately. Which Amazon Macie capability should be used?`,
      options: [
        `GuardDuty S3 Protection`,
        `A Macie classification job with a recurrence schedule`,
        `S3 server access logging`,
        `AWS Config discovery`
      ],
      correct: [1],
      explanation: `Macie classification jobs scan selected S3 buckets and can run on a schedule or on demand. GuardDuty detects suspicious access, and Config evaluates resource configuration; neither classifies object content.`
    },
    {
      id: `sec-171`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A company has an internal customer identifier format that Macie's managed data identifiers do not recognize. The security team must detect this pattern in S3 objects without writing a custom scanner. What should be configured in Macie?`,
      options: [
        `A GuardDuty suppression rule`,
        `An S3 lifecycle rule`,
        `A custom data identifier`,
        `An AWS Config conformance pack`
      ],
      correct: [2],
      explanation: `Macie custom data identifiers let you define your own regex and keywords to detect organization-specific sensitive data alongside managed data identifiers. Lifecycle and Config rules do not inspect object contents.`
    },
    {
      id: `sec-172`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `Macie reports that several S3 buckets containing sensitive data cannot be analyzed because the objects are encrypted with a customer-managed KMS key. What should be done?`,
      options: [
        `Disable encryption on the buckets`,
        `Switch the objects to SSE-C`,
        `Enable S3 Block Public Access`,
        `Allow Macie's service role to use the KMS key for decryption`
      ],
      correct: [3],
      explanation: `Macie needs permission to decrypt objects to inspect their contents, so the KMS key policy must allow the Macie service role to use the key. Removing encryption or changing it would weaken protection rather than fix classification.`
    },
    {
      id: `sec-173`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A developer accidentally made an S3 bucket public. The company wants a control that prevents public bucket policies and public ACLs across all buckets in the account, including buckets created later, even if an engineer disables bucket-level settings. What should be configured?`,
      options: [
        `S3 Block Public Access enabled at the account level for the Region`,
        `S3 Versioning on each bucket`,
        `An S3 lifecycle rule that expires public objects`,
        `A bucket ACL granting only the owner full control`
      ],
      correct: [0],
      explanation: `Account-level S3 Block Public Access applies to all buckets in the account and Region, including new buckets, and overrides less restrictive bucket settings. Versioning and lifecycle rules do not prevent public access.`
    },
    {
      id: `sec-174`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A legal team occasionally needs to remove archival objects before their retention period expires, but only when a privileged administrator explicitly bypasses the lock. Which S3 Object Lock configuration supports this?`,
      options: [
        `Compliance mode with a retention period that cannot be shortened`,
        `Governance mode with permission to bypass governance retention`,
        `Legal hold with no retention period`,
        `S3 Versioning without Object Lock`
      ],
      correct: [1],
      explanation: `Governance mode allows users with the s3:BypassGovernanceRetention permission to remove or shorten the lock, while compliance mode cannot be bypassed. A legal hold is independent of retention dates.`
    },
    {
      id: `sec-175`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `During an internal investigation, a company must prevent a specific set of S3 objects from being deleted or overwritten until the investigation closes, regardless of any retention date. Which S3 Object Lock feature should be applied?`,
      options: [
        `S3 Object Ownership`,
        `S3 Lifecycle expiration`,
        `A legal hold`,
        `S3 default encryption`
      ],
      correct: [2],
      explanation: `A legal hold protects object versions indefinitely and is independent of a retention period; it remains until someone with the required permission removes it. Lifecycle rules and encryption do not provide this hold.`
    },
    {
      id: `sec-176`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A company's S3 bucket uses ACLs. Objects uploaded by other AWS accounts are owned by those accounts, and the bucket owner cannot access them. The company wants the bucket owner to own all objects and wants ACLs disabled going forward. What should be configured?`,
      options: [
        `Require SSE-KMS for all uploads`,
        `Enable S3 Cross-Region Replication`,
        `Block all public access at the bucket level`,
        `S3 Object Ownership set to Bucket owner enforced`
      ],
      correct: [3],
      explanation: `With Bucket owner enforced, ACLs are disabled and the bucket owner automatically owns and has full control over every object in the bucket. Encryption, replication, and public-access settings do not change object ownership.`
    },
    {
      id: `sec-177`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `Several application teams share one S3 bucket and each needs access only to its own prefix. The bucket policy is becoming large and difficult to manage. Which S3 feature lets each team have an independent access policy for its prefix?`,
      options: [
        `S3 Access Points`,
        `S3 Object Lock`,
        `S3 Inventory`,
        `S3 Transfer Acceleration`
      ],
      correct: [0],
      explanation: `S3 Access Points create named network endpoints with their own access policies and can be scoped to a prefix, simplifying access for shared buckets. Object Lock, Inventory, and Transfer Acceleration do not provide per-team access policies.`
    },
    {
      id: `sec-178`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `An auditor needs a daily, machine-readable list of every object in a large S3 bucket, including encryption status, storage class, and replication status, without listing millions of objects through the API. What should be used?`,
      options: [
        `S3 server access logging`,
        `S3 Inventory`,
        `S3 Lifecycle`,
        `Amazon Macie`
      ],
      correct: [1],
      explanation: `S3 Inventory produces scheduled reports listing objects and their metadata, including encryption and replication status. Server access logs record requests, and Macie classifies data content.`
    },
    {
      id: `sec-179`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A company must guarantee that backups in AWS Backup vaults cannot be deleted or altered for one year, even by administrators, and must produce evidence of backup compliance for auditors. Which combination should be used?`,
      options: [
        `S3 Versioning with lifecycle rules`,
        `AWS Backup Vault Lock in governance mode only`,
        `AWS Backup Vault Lock in compliance mode and AWS Backup Audit Manager`,
        `EBS snapshots copied to a second account without vault lock`
      ],
      correct: [2],
      explanation: `AWS Backup Vault Lock in compliance mode makes backups immutable and cannot be removed before the retention period ends. AWS Backup Audit Manager provides controls and reports that show backups meet the required policies.`
    },
    {
      id: `sec-180`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A security team wants extra protection against permanent deletion of S3 object versions, including by a compromised administrator, and wants deletion of versions to require a second authentication factor. Which S3 feature should be enabled?`,
      options: [
        `S3 Transfer Acceleration`,
        `S3 Requester Pays`,
        `S3 Inventory`,
        `S3 MFA Delete`
      ],
      correct: [3],
      explanation: `S3 MFA Delete requires multi-factor authentication for permanently deleting object versions and for changing the versioning state of the bucket. Other S3 features do not add an MFA requirement to version deletion.`
    },
    {
      id: `sec-181`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A company must give an external auditor access to one private S3 object for 48 hours without creating an IAM user or making the bucket public. What should be used?`,
      options: [
        `A presigned URL with a short expiration`,
        `An S3 bucket ACL granting public read`,
        `An IAM user access key emailed to the auditor`,
        `S3 Cross-Region Replication to the auditor's account`
      ],
      correct: [0],
      explanation: `A presigned URL grants temporary access to a specific object using the signer's permissions and expires at the configured time. A public ACL or shared access key would grant broader or longer-lived access.`
    },
    {
      id: `sec-182`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `An auditor wants a record of every request made to a bucket, including the requester, request time, and response status, delivered to a separate bucket for analysis. CloudTrail data events are not enabled. Which S3 feature should be used?`,
      options: [
        `S3 Inventory`,
        `S3 server access logging`,
        `S3 Object Lock`,
        `S3 Storage Lens`
      ],
      correct: [1],
      explanation: `S3 server access logging records detailed requests to a bucket and can deliver the logs to another bucket. S3 Inventory lists objects, and Storage Lens provides aggregated metrics rather than per-request records.`
    },
    {
      id: `sec-183`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `single`,
      stem: `A security team wants every new object uploaded to a bucket to be automatically protected from deletion for 90 days, without each application having to specify a retention date. What should be configured?`,
      options: [
        `A bucket policy requiring SSE-KMS`,
        `An S3 Lifecycle rule that transitions objects after 90 days`,
        `A default S3 Object Lock retention period of 90 days on the bucket`,
        `S3 Cross-Region Replication with a 90-day replication time`
      ],
      correct: [2],
      explanation: `A bucket-level default retention period applies the Object Lock retention to new objects automatically. Lifecycle transitions move objects to other storage classes but do not make them immutable.`
    },
    {
      id: `sec-184`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `multi`,
      stem: `A company must guarantee that no S3 bucket in its account can be made public, even if an engineer disables a bucket-level setting, and must ensure that requests to its buckets use TLS. Which two actions should be taken?`,
      options: [
        `Enable S3 default encryption with SSE-S3`,
        `Enable S3 Versioning on all buckets`,
        `Enable S3 Block Public Access at the account level for each Region`,
        `Add a bucket policy that denies requests when aws:SecureTransport is false`,
        `Enable S3 Inventory reports`
      ],
      correct: [2, 3],
      explanation: `Account-level Block Public Access applies to all buckets and overrides less restrictive bucket settings. A bucket policy condition on aws:SecureTransport denies requests made over plain HTTP. Encryption at rest and versioning do not enforce these controls.`
    },
    {
      id: `sec-185`,
      domain: `security`,
      topic: `sec-data-protection`,
      type: `multi`,
      stem: `An insurer must identify which S3 objects contain personal health information and must guarantee that those objects cannot be deleted and overwritten for seven years. Which two AWS capabilities should be used?`,
      options: [
        `Amazon Macie classification jobs`,
        `S3 Object Lock in compliance mode with a seven-year retention`,
        `S3 Versioning without Object Lock`,
        `Amazon GuardDuty S3 Protection`,
        `SSE-KMS with automatic rotation`
      ],
      correct: [0, 1],
      explanation: `Macie classification jobs identify objects containing sensitive data, and S3 Object Lock in compliance mode prevents deletion or overwrite for the retention period, even by administrators. Versioning alone allows privileged deletion, and encryption does not enforce immutability.`
    },

    // ───────────────────────── Compliance & audit evidence ─────────────────────────
    {
      id: `sec-186`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `single`,
      stem: `An external auditor requests the company's latest AWS SOC 2 report and ISO 27001 certificate. Where should the security team obtain these documents?`,
      options: [
        `AWS Artifact Reports`,
        `AWS Config`,
        `AWS Trusted Advisor`,
        `AWS Security Hub`
      ],
      correct: [0],
      explanation: `AWS Artifact Reports provides on-demand access to AWS compliance reports and certificates. Config, Trusted Advisor, and Security Hub contain customer-specific configuration, checks, or findings, not AWS audit reports.`
    },
    {
      id: `sec-187`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `single`,
      stem: `A healthcare company must accept AWS's Business Associate Addendum (BAA) before processing protected health information. Where should the company do this?`,
      options: [
        `AWS Artifact Reports`,
        `AWS Artifact Agreements`,
        `AWS Key Management Service`,
        `AWS Organizations`
      ],
      correct: [1],
      explanation: `AWS Artifact Agreements is where customers review and accept agreements such as the BAA. Artifact Reports contains compliance reports and certificates, not agreements.`
    },
    {
      id: `sec-188`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `single`,
      stem: `A company moves a self-managed MySQL database from EC2 to Amazon RDS. Under the AWS shared responsibility model, which task becomes AWS's responsibility?`,
      options: [
        `Managing database user permissions`,
        `Configuring security group rules for the database`,
        `Patching the database engine and the underlying operating system`,
        `Choosing which data is encrypted and managing the KMS key`
      ],
      correct: [2],
      explanation: `For a managed service such as RDS, AWS is responsible for patching the database engine and the underlying operating system and infrastructure. Customers remain responsible for access management, security group rules, data classification, and encryption choices.`
    },
    {
      id: `sec-189`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `single`,
      stem: `A security team already aggregates findings in Security Hub and wants automated control checks for CIS AWS Foundations and PCI DSS, with a compliance score in each account. Which Security Hub capability should it enable?`,
      options: [
        `Security Hub standards`,
        `Security Hub insights`,
        `Security Hub automation rules`,
        `Security Hub custom actions`
      ],
      correct: [0],
      explanation: `Security Hub standards run supported framework checks and produce a compliance score. Insights aggregate findings, automation rules update findings, and custom actions send selected findings to EventBridge.`
    },
    {
      id: `sec-190`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `single`,
      stem: `A company must deploy the same set of 30 AWS Config rules and remediation actions to every account in its organization with one deployment. What should be used?`,
      options: [
        `An AWS Config conformance pack deployed for the organization`,
        `A separate CloudTrail trail in every account`,
        `An IAM permissions boundary in every account`,
        `An S3 bucket policy in every account`
      ],
      correct: [0],
      explanation: `Conformance packs package AWS Config rules and remediation actions and can be deployed across an organization. Trails, boundaries, and bucket policies do not package Config rules.`
    },
    {
      id: `sec-191`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `single`,
      stem: `A company needs an audit-ready assessment for PCI DSS that automatically collects evidence from CloudTrail, AWS Config, and Security Hub and lets the team attach manual evidence. Which service should be used?`,
      options: [
        `AWS Config conformance packs`,
        `AWS Audit Manager`,
        `AWS Artifact`,
        `AWS Trusted Advisor`
      ],
      correct: [1],
      explanation: `AWS Audit Manager helps assess AWS usage against frameworks such as PCI DSS, automates evidence collection, and supports manual evidence. Artifact provides AWS compliance reports, and Config conformance packs bundle rules, not a complete assessment workflow.`
    },
    {
      id: `sec-192`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `single`,
      stem: `A company must demonstrate to auditors that its AWS backups meet required retention and frequency policies and produce regular reports showing which backups are compliant. Which service should be used?`,
      options: [
        `AWS Backup Vault Lock in compliance mode`,
        `AWS Audit Manager`,
        `AWS Backup Audit Manager`,
        `Amazon GuardDuty`
      ],
      correct: [2],
      explanation: `AWS Backup Audit Manager evaluates backups against controls and generates audit reports on backup compliance. Vault Lock enforces immutability; Audit Manager assesses broader compliance frameworks.`
    },
    {
      id: `sec-193`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `multi`,
      stem: `A company needs one CloudTrail trail covering all accounts and Regions in its organization and must be able to prove that delivered log files were not altered. Which two actions should be taken?`,
      options: [
        `Enable CloudTrail Insights for every trail`,
        `Enable CloudTrail data events for every S3 bucket`,
        `Deliver the logs to AWS Artifact`,
        `Create a multi-Region organization trail from the management account`,
        `Enable CloudTrail log file validation`
      ],
      correct: [3, 4],
      explanation: `An organization trail created in the management account applies to all member accounts and can record all Regions. Log file validation produces digest files that prove log integrity.`
    },
    {
      id: `sec-194`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `multi`,
      stem: `A company runs MySQL on EC2 and stores backups in S3. Under the AWS shared responsibility model, which two tasks remain the company's responsibility?`,
      options: [
        `Physical security of the AWS data centers`,
        `Patching the virtualization hypervisor`,
        `Patching the guest operating system on the EC2 instances`,
        `Replacing failed storage devices in the AWS Region`,
        `Managing IAM permissions for access to the S3 backups`
      ],
      correct: [2, 4],
      explanation: `For EC2, customers manage the guest operating system, applications, and access controls, including IAM policies for S3. AWS manages the physical infrastructure, hypervisor, and hardware.`
    },
    {
      id: `sec-195`,
      domain: `security`,
      topic: `sec-compliance`,
      type: `multi`,
      stem: `An auditor asks for AWS's independent SOC 2 report and for evidence that the company's own S3 buckets have been encrypted and versioned continuously for the past year. Which two AWS services should be used?`,
      options: [
        `AWS Artifact`,
        `Amazon GuardDuty`,
        `AWS Config`,
        `Amazon Inspector`,
        `Amazon Macie`
      ],
      correct: [0, 2],
      explanation: `AWS Artifact supplies AWS's third-party audit reports, while AWS Config records resource configuration history and compliance over time for the company's buckets. GuardDuty, Inspector, and Macie do not provide continuous configuration compliance history.`
    }
  );
})();
