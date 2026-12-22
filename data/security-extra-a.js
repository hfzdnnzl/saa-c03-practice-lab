(function () {
  const q = window.SAA_DATA.questions;
  q.push(
    {
      id: `sec-27`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A containerised order service runs on Amazon ECS with the Fargate launch type and must read items from a DynamoDB table. The platform team wants no access keys in the container image or task definition. Which IAM mechanism should the service use?`,
      options: [
        `An IAM task role attached to the task definition`,
        `An IAM execution role that also grants application access to DynamoDB`,
        `An IAM user access key injected as an encrypted environment variable`,
        `The EC2 instance profile of the underlying host`
      ],
      correct: [0],
      explanation: `The ECS task role supplies temporary credentials to the application code, while the execution role is for the ECS agent's image pulls and log delivery. Storing access keys or relying on a host profile would not meet the requirement.`
    },
    {
      id: `sec-28`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A platform team wants application teams to create their own IAM roles in a shared account, but no role they create may ever exceed the permissions the platform team approves. The teams must still be able to define their own policies. Which IAM control sets this maximum?`,
      options: [
        `An AWS Organizations service control policy attached to the account`,
        `An IAM permissions boundary attached to each role`,
        `A resource-based policy attached to the roles`,
        `A session policy attached during role creation`
      ],
      correct: [1],
      explanation: `A permissions boundary caps the effective permissions of an IAM entity while allowing the team to attach its own identity policies. SCPs limit an entire account, not one role's ceiling.`
    },
    {
      id: `sec-29`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A finance team must use a privileged IAM role for month-end processing. Only users who have authenticated with MFA should be allowed to assume that role, including when they use the AWS CLI. Where should the MFA requirement be enforced?`,
      options: [
        `In each user's identity-based policy`,
        `In an AWS Organizations service control policy`,
        `In the role's trust policy using the aws:MultiFactorAuthPresent condition`,
        `In a permissions boundary attached to the role`
      ],
      correct: [2],
      explanation: `The trust policy controls who may assume the role, so an aws:MultiFactorAuthPresent condition there enforces MFA at AssumeRole time. An identity policy does not control whether the role can be assumed.`
    },
    {
      id: `sec-30`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `An on-premises batch application needs temporary AWS credentials and must not use IAM users or access keys. The company has an existing SAML 2.0 identity provider and wants the application to exchange a signed SAML assertion for credentials. Which AWS API should it call?`,
      options: [
        `Amazon Cognito InitiateAuth`,
        `AWS IAM Identity Center StartDeviceAuthorization`,
        `AWS STS AssumeRoleWithWebIdentity`,
        `AWS STS AssumeRoleWithSAML`
      ],
      correct: [3],
      explanation: `AssumeRoleWithSAML exchanges a SAML assertion from a trusted identity provider for temporary role credentials. AssumeRoleWithWebIdentity is for OIDC tokens, not SAML.`
    },
    {
      id: `sec-31`,
      domain: `security`,
      topic: `sec-iam`,
      type: `multi`,
      stem: `Account B's EC2 applications must read objects from a bucket owned by Account A by assuming a role in Account A. Which two actions are required to enable this cross-account access?`,
      options: [
        `Allow Account B to assume the role in Account A's trust policy.`,
        `Attach a bucket policy to the bucket that grants Account B's EC2 instances access directly.`,
        `Grant the Account B identity that calls AssumeRole permission for the role's ARN.`,
        `Create an IAM user in Account A and share its access keys with Account B.`,
        `Disable the account-level S3 Block Public Access setting in Account A.`
      ],
      correct: [0, 2],
      explanation: `Account A must trust Account B in the role's trust policy, and the identity in Account B must have sts:AssumeRole permission for that role ARN. Bucket policies, shared access keys and public-access settings are not the role-assumption path.`
    },
    {
      id: `sec-32`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A security policy requires that a bucket accept requests only when they arrive through a specific S3 VPC endpoint. Requests from the internet or from other VPCs must be rejected, even if the caller's IAM policy allows s3:GetObject. Which condition should be added to the bucket policy?`,
      options: [
        `A condition on aws:SourceIp that matches the endpoint's private IP addresses`,
        `A condition on aws:SourceVpce that matches the endpoint ID`,
        `A condition on aws:PrincipalOrgID that matches the organization`,
        `A condition on s3:x-amz-acl that requires private objects`
      ],
      correct: [1],
      explanation: `The aws:SourceVpce condition matches requests that arrive through a specific VPC endpoint. Source IP, organization ID and object ACL conditions do not identify the endpoint.`
    },
    {
      id: `sec-33`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A media company's vendor account must upload files to one prefix in a bucket for 30 days. The vendor already has an IAM role that allows s3:PutObject in its own account. Which solution grants access only to that prefix without making any object public?`,
      options: [
        `Add a bucket policy that allows the vendor role to put objects only under that prefix.`,
        `Set the bucket ACL to public-read-write for 30 days.`,
        `Create an IAM user in the bucket owner's account and email its access keys to the vendor.`,
        `Enable S3 static website hosting on the bucket and share the URL.`
      ],
      correct: [0],
      explanation: `A bucket policy scoped to the vendor role and prefix grants only the required writes without public exposure or long-lived keys. Public ACLs and website hosting would expose the bucket.`
    },
    {
      id: `sec-34`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `The security team needs to find S3 buckets and IAM roles in its account that are shared with external AWS accounts or with anonymous users. Which service should it use?`,
      options: [
        `Amazon GuardDuty`,
        `Amazon Inspector`,
        `AWS IAM Access Analyzer`,
        `Amazon Macie`
      ],
      correct: [2],
      explanation: `IAM Access Analyzer uses policy analysis to identify resources shared with external principals, including public access. GuardDuty and Macie detect activity or sensitive data, not sharing configurations.`
    },
    {
      id: `sec-35`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A team must be allowed to start and stop EC2 instances only when the instance carries the tag Project=Payroll. The policy must not allow terminating instances. Which IAM design enforces this?`,
      options: [
        `Attach AdministratorAccess to the team and rely on tag-based billing reports.`,
        `Use an AWS Organizations service control policy that allows only EC2 start and stop.`,
        `Use a resource-based policy on each EC2 instance that allows StartInstances and StopInstances.`,
        `Use an identity policy that allows only ec2:StartInstances and ec2:StopInstances with an ec2:ResourceTag/Project condition.`
      ],
      correct: [3],
      explanation: `Scoping the allowed actions and adding an ec2:ResourceTag/Project condition restricts the team to the tagged instances. EC2 does not support resource-based policies for these API actions, and SCPs do not grant permissions.`
    },
    {
      id: `sec-36`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `An auditor asks for a report listing every IAM user in an account, whether each user has an active access key, and when each key was last used. Which AWS feature provides this report?`,
      options: [
        `AWS CloudTrail event history`,
        `AWS Config configuration history`,
        `AWS Trusted Advisor`,
        `The IAM credential report`
      ],
      correct: [3],
      explanation: `The IAM credential report is a downloadable CSV with password, access key, MFA and last-used information for IAM users. CloudTrail records API activity, not a consolidated credential inventory.`
    },
    {
      id: `sec-37`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `Before a new IAM policy goes into production, a team wants to check whether a specific role would be allowed to call s3:DeleteObject on a specific bucket without making a real request. Which tool should it use?`,
      options: [
        `AWS CloudTrail`,
        `The IAM Policy Simulator`,
        `AWS Config`,
        `AWS Trusted Advisor`
      ],
      correct: [1],
      explanation: `The IAM Policy Simulator evaluates policies and returns allowed or denied results for test actions without executing them. CloudTrail and Config observe real activity or configuration.`
    },
    {
      id: `sec-38`,
      domain: `security`,
      topic: `sec-iam`,
      type: `multi`,
      stem: `A company must give an external contractor temporary access to one S3 bucket for a seven-day project. The contractor will use an IAM role rather than an IAM user. Which two measures should the company take?`,
      options: [
        `Create a long-lived IAM user access key that expires after seven days.`,
        `Attach an identity policy limited to the required S3 actions and bucket.`,
        `Share the account root credentials for the duration of the project.`,
        `Set a short maximum role session duration and require the contractor to assume the role.`,
        `Store the contractor's credentials in the bucket so they are easy to find.`
      ],
      correct: [1, 3],
      explanation: `Least-privilege identity permissions and short role sessions limit the contractor's access and use temporary credentials. IAM user keys do not support a seven-day expiry, and root credentials should never be shared.`
    },
    {
      id: `sec-39`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A mobile app authenticates users with an Amazon Cognito user pool. The company wants API Gateway to accept only ID tokens issued by that user pool, without managing IAM users or custom Lambda authorizers. Which API Gateway authorizer should it use?`,
      options: [
        `A Cognito user pool authorizer`,
        `An IAM role attached to the API`,
        `An API key and usage plan`,
        `A VPC link to a private Network Load Balancer`
      ],
      correct: [0],
      explanation: `A Cognito user pool authorizer validates ID tokens from the configured user pool before invoking the API. API keys identify callers for throttling and metering, not user authentication.`
    },
    {
      id: `sec-40`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A newly created AWS account will run production workloads. The security team wants to reduce the risk from the root user. Which action follows AWS best practice?`,
      options: [
        `Delete the root user after creating an administrator IAM role.`,
        `Use the root user for daily administration because it has all permissions.`,
        `Enable MFA on the root user, remove any root access keys, and use it only for tasks that require root.`,
        `Store the root password in the application repository so the team can recover it quickly.`
      ],
      correct: [2],
      explanation: `The root user cannot be deleted, so it should be protected with MFA, denied long-lived access keys and reserved for root-only tasks. Daily work should use IAM roles or users with least privilege.`
    },
    {
      id: `sec-41`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `Each employee has an IAM user in a shared account and must be able to read and write only the prefix that matches their username in a bucket. The company does not want a separate policy per employee. What should the policy use?`,
      options: [
        `A separate IAM role per employee with a hard-coded prefix`,
        `The aws:username policy variable in the resource ARN`,
        `A bucket ACL grant for each employee`,
        `An S3 Block Public Access setting per prefix`
      ],
      correct: [1],
      explanation: `The aws:username policy variable resolves to the caller's IAM user name, so a single policy can limit each employee to their own prefix. Per-user roles, ACLs or public-access settings do not provide that mapping.`
    },
    {
      id: `sec-42`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A security review finds that an application's EC2 role credentials could be stolen through a server-side request forgery that reads instance metadata. The company wants to require the stronger instance metadata service and restrict credentials to the instance itself. Which configuration should it apply?`,
      options: [
        `Set instance metadata options to require IMDSv2 and set the response hop limit to 1.`,
        `Keep IMDSv1 enabled so the application continues to work without changes.`,
        `Disable the instance metadata service entirely, even though the application uses the instance role.`,
        `Replace the instance role with IAM access keys stored in the instance store.`
      ],
      correct: [0],
      explanation: `Requiring IMDSv2 blocks unauthenticated metadata requests, and a hop limit of 1 stops containers or proxies from reaching instance credentials. Disabling the service or storing keys would break the workload or weaken credential handling.`
    },
    {
      id: `sec-43`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A Lambda function must be invokable only by one specific API Gateway API in the same account. The function's role already allows logging, and the team does not want to change the role. Which control should restrict invocation?`,
      options: [
        `An identity-based policy on the Lambda execution role`,
        `A resource-based policy on the Lambda function that allows API Gateway`,
        `A security group rule on the Lambda function`,
        `A trust policy on the Lambda execution role`
      ],
      correct: [1],
      explanation: `A Lambda resource-based policy grants the API Gateway service permission to invoke that function. The execution role controls what the function can do, not who may invoke it.`
    },
    {
      id: `sec-44`,
      domain: `security`,
      topic: `sec-iam`,
      type: `multi`,
      stem: `A company is tightening IAM permissions after an audit found many roles with more access than they use. Which two measures reduce excessive permissions over time?`,
      options: [
        `Review last-accessed information and remove permissions that roles do not use.`,
        `Grant every role AdministratorAccess so that exceptions are easy to diagnose.`,
        `Move all team members to a shared IAM user and rotate one access key.`,
        `Apply least-privilege policies and use permissions boundaries for delegated role creation.`,
        `Disable CloudTrail so that permission changes are not logged.`
      ],
      correct: [0, 3],
      explanation: `Removing unused permissions and constraining delegated role creation to least privilege reduce standing access. Broad administrator access, shared users and disabling logging increase risk.`
    },
    {
      id: `sec-45`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `An on-premises service must call AWS APIs and cannot use IAM users or access keys. The company wants to issue temporary credentials to the service using X.509 certificates from its own certificate authority. Which AWS service should it use?`,
      options: [
        `AWS Certificate Manager`,
        `Amazon Cognito Identity Pools`,
        `AWS IAM Roles Anywhere`,
        `AWS Directory Service`
      ],
      correct: [2],
      explanation: `IAM Roles Anywhere uses a trust anchor built on a certificate authority to exchange X.509 certificates for temporary role credentials. ACM issues certificates for AWS resources but does not broker AWS credentials.`
    },
    {
      id: `sec-46`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `Many engineers assume one shared IAM role to troubleshoot production. The security team wants CloudTrail events to identify which engineer used the role, without creating a role per person. What should the company use?`,
      options: [
        `Long-lived IAM user access keys for each engineer`,
        `An S3 bucket policy that records the engineer's name`,
        `A service control policy that denies role assumption`,
        `Role session tags and a unique role session name when assuming the role`
      ],
      correct: [3],
      explanation: `CloudTrail records the role session name and session tags, which let the team attribute actions to the engineer who assumed the role. Access keys or bucket policies do not add caller identity to role events.`
    },
    {
      id: `sec-47`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A company adds new AWS accounts to its organization frequently. A shared bucket must allow read access to all current and future accounts in the organization without the bucket policy being edited for each new account. Which condition should the bucket policy use?`,
      options: [
        `aws:PrincipalArn matching the organization's management account`,
        `aws:PrincipalOrgID matching the organization ID`,
        `aws:SourceVpce matching a central endpoint`,
        `aws:SourceIp matching each account's NAT gateway`
      ],
      correct: [1],
      explanation: `The aws:PrincipalOrgID condition grants access to all principals in the organization, including accounts added later. Enumerating account ARNs or IP addresses would require policy updates for each new account.`
    },
    {
      id: `sec-48`,
      domain: `security`,
      topic: `sec-iam`,
      type: `multi`,
      stem: `A security team wants to reduce the chance that credentials for workloads on EC2 are stolen and misused. Which two measures should it implement?`,
      options: [
        `Store long-lived access keys in the instance's user data.`,
        `Use the root account for workload API calls to avoid role limits.`,
        `Use an instance role to obtain temporary credentials instead of embedded access keys.`,
        `Disable VPC Flow Logs so credential use cannot be traced.`,
        `Require IMDSv2 and restrict the metadata response hop limit.`
      ],
      correct: [2, 4],
      explanation: `Instance roles provide rotating temporary credentials, and IMDSv2 with a restricted hop limit makes metadata-based credential theft harder. Embedded keys, root usage and disabled logging increase exposure.`
    },
    {
      id: `sec-49`,
      domain: `security`,
      topic: `sec-iam`,
      type: `single`,
      stem: `A CI/CD system assumes one shared deployment role for every environment. A particular pipeline must be limited to a single S3 prefix even though the role's permissions are broader. The role's identity policy must remain unchanged. What should the pipeline do when calling AssumeRole?`,
      options: [
        `Pass a session policy to AssumeRole that restricts access to the prefix.`,
        `Attach a permissions boundary to the shared role for the pipeline.`,
        `Edit the role's trust policy to allow only the prefix.`,
        `Use a service control policy to allow only the prefix.`
      ],
      correct: [0],
      explanation: `A session policy passed to AssumeRole further limits the permissions of that temporary session without changing the role. Permissions boundaries affect the role itself, and SCPs or trust policies cannot scope S3 prefixes.`
    },
    {
      id: `sec-50`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A finance governance team wants all accounts in its organization to use the same approved set of cost-allocation tag values, and it wants a central way to report on noncompliant tags. Which AWS Organizations feature should it use?`,
      options: [
        `Service control policies`,
        `Tag policies`,
        `Backup policies`,
        `AWS Resource Access Manager`
      ],
      correct: [1],
      explanation: `Organizations tag policies define tag keys and allowed values centrally and help report on tags that do not comply. SCPs control API permissions, and backup policies govern backups.`
    },
    {
      id: `sec-51`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company has 60 AWS accounts in an organization and must deploy the same baseline IAM role and CloudTrail bucket policy to every account. Central operations needs repeatable, drift-aware deployments across all accounts. Which service should it use?`,
      options: [
        `AWS CloudFormation StackSets with service-managed permissions`,
        `AWS Service Catalog`,
        `AWS Config`,
        `AWS Control Tower`
      ],
      correct: [0],
      explanation: `StackSets deploys one template and its stacks across many accounts and Regions, and service-managed permissions integrate with Organizations. Service Catalog and Config do not deploy stacks across accounts this way.`
    },
    {
      id: `sec-52`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company wants one security account to receive and manage GuardDuty findings from every account in its organization, without logging into each member account. Which AWS Organizations capability should it use?`,
      options: [
        `Consolidated billing for the security account`,
        `A service control policy attached to the security account`,
        `AWS Resource Access Manager sharing from the security account`,
        `Designate the security account as the GuardDuty delegated administrator`
      ],
      correct: [3],
      explanation: `A delegated administrator can enable GuardDuty across the organization and centrally view member-account findings. Consolidated billing and RAM do not grant that security management role.`
    },
    {
      id: `sec-53`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `An SCP on the production OU denies all actions outside two approved Regions. A central automation role occasionally needs to launch resources in another Region during a disaster. How can the company allow that role while keeping the restriction for everyone else?`,
      options: [
        `Attach an identity policy that allows the role to ignore SCPs.`,
        `Move the automation role to the management account, where the role can bypass SCPs.`,
        `Add a Deny statement with a condition that excludes the role's ARN from the regional restriction.`,
        `Disable SCPs during the disaster and re-enable them afterwards.`
      ],
      correct: [2],
      explanation: `A condition on the SCP's Deny can exempt a specific principal ARN while leaving the regional guardrail in place for other principals. Moving workloads to the management account would bypass all SCPs and is not recommended.`
    },
    {
      id: `sec-54`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A governance team needs one view of AWS Config compliance across 100 accounts and multiple Regions. Individual accounts already run Config. Which configuration should the team use?`,
      options: [
        `An organization CloudTrail trail`,
        `An AWS Config aggregator with all accounts and Regions`,
        `AWS Security Hub with the AWS Foundational Security Best Practices standard`,
        `AWS Artifact reports`
      ],
      correct: [1],
      explanation: `A Config aggregator collects configuration and compliance data from multiple accounts and Regions into one account. CloudTrail is an API activity log, and Security Hub aggregates security findings rather than Config rule compliance.`
    },
    {
      id: `sec-55`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A central platform account publishes approved Service Catalog products. Application teams in several accounts must see the same portfolio, and the company wants new accounts in an OU to gain access automatically. What should the platform team do?`,
      options: [
        `Share the portfolio with the OU using AWS Resource Access Manager.`,
        `Recreate the portfolio manually in every account.`,
        `Make the Service Catalog products public on the internet.`,
        `Create an IAM user in each account with access to the portfolio.`
      ],
      correct: [0],
      explanation: `Service Catalog portfolios can be shared with AWS Organizations OUs through RAM, so accounts in the OU see the portfolio without per-account duplication. Manual copies, public exposure and shared IAM users do not scale or follow least privilege.`
    },
    {
      id: `sec-56`,
      domain: `security`,
      topic: `sec-governance`,
      type: `multi`,
      stem: `A company is about to attach service control policies to an OU. Which two statements describe how SCPs behave?`,
      options: [
        `SCPs grant permissions to the member accounts they are attached to.`,
        `SCPs require AWS Organizations to be enabled with all features.`,
        `SCPs apply to the organization's management account.`,
        `SCPs can be attached directly to an IAM user.`,
        `SCPs apply to the root user of a member account.`
      ],
      correct: [1, 4],
      explanation: `SCPs act as permission guardrails and require all features in Organizations; they affect member accounts, including their root users, but not the management account or individual IAM users. They do not grant permissions.`
    },
    {
      id: `sec-57`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company must ensure that RDS databases and EBS volumes in every account are backed up on a central schedule with a minimum retention period. Account teams should not be able to weaken the schedule. Which AWS Organizations feature should it use?`,
      options: [
        `AWS Backup policies for the organization`,
        `A service control policy that denies the AWS Backup API`,
        `Tag policies for backup tags`,
        `AWS Config rules in each account`
      ],
      correct: [0],
      explanation: `Organizations backup policies apply backup plans to member accounts and can prevent account teams from changing the schedule or retention. SCPs could block Backup actions but do not define backup schedules.`
    },
    {
      id: `sec-58`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company currently runs a customer-facing application in its AWS Organizations management account. Why is this a governance risk?`,
      options: [
        `The management account cannot use consolidated billing.`,
        `The management account cannot contain IAM roles.`,
        `The management account cannot be part of an organization.`,
        `SCPs do not apply to the management account, so the workload bypasses organization guardrails.`
      ],
      correct: [3],
      explanation: `SCPs never restrict the management account, so resources there are not protected by the guardrails applied to member accounts. AWS recommends keeping the management account free of workloads.`
    },
    {
      id: `sec-59`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `Application teams can launch approved Service Catalog products but have almost no IAM permissions of their own. The products create resources through CloudFormation. Which Service Catalog configuration lets the teams launch the resources securely?`,
      options: [
        `A template constraint that limits resource types`,
        `A launch role constraint that uses a scoped IAM role`,
        `A tag update constraint`,
        `A stack policy that denies updates`
      ],
      correct: [1],
      explanation: `A launch role constraint lets Service Catalog use a specific IAM role to provision the product, so end users do not need the underlying permissions. Template constraints and stack policies do not supply provisioning credentials.`
    },
    {
      id: `sec-60`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company has sandbox, development and production accounts. Production needs stricter region and network controls than sandbox. How should the accounts be arranged in AWS Organizations to apply different guardrails?`,
      options: [
        `Attach a separate SCP to every IAM user in each account.`,
        `Keep all accounts in the root and use tag policies for environment differences.`,
        `Group accounts into separate OUs and attach different SCPs to those OUs.`,
        `Create a separate organization for each environment.`
      ],
      correct: [2],
      explanation: `SCPs are attached to the root, OUs or accounts, so separate OUs allow different guardrails while keeping one organization for consolidated management. SCPs cannot target IAM users, and separate organizations add unnecessary overhead.`
    },
    {
      id: `sec-61`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company wants to stop member accounts from creating IAM users with console passwords; the company uses federation for all human access. Which AWS Organizations control should it apply?`,
      options: [
        `An SCP that denies iam:CreateUser and iam:CreateLoginProfile.`,
        `A security group that blocks the IAM console IP range.`,
        `A permissions boundary on the organization's root user.`,
        `An S3 bucket policy that denies iam:CreateUser.`
      ],
      correct: [0],
      explanation: `An SCP can deny the IAM API actions that create users and console passwords, and it applies to all principals in the attached accounts. Security groups, permissions boundaries and bucket policies cannot enforce this account-wide API restriction.`
    },
    {
      id: `sec-62`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A governance team wants to deploy a packaged set of AWS Config rules and remediation actions as one unit across many accounts and Regions. Which AWS Config feature fits best?`,
      options: [
        `An AWS Config aggregator`,
        `Individual Config rules created manually`,
        `An organization CloudTrail trail`,
        `An AWS Config conformance pack`
      ],
      correct: [3],
      explanation: `A conformance pack contains a set of Config rules and remediation actions that can be deployed across accounts and Regions through Organizations. An aggregator only collects data and does not package rule sets.`
    },
    {
      id: `sec-63`,
      domain: `security`,
      topic: `sec-governance`,
      type: `multi`,
      stem: `A company attaches an SCP to an OU that denies all EC2 actions in us-west-2. Which two outcomes should the company expect?`,
      options: [
        `IAM administrators in the member accounts cannot launch EC2 instances in us-west-2, even with AdministratorAccess.`,
        `The management account's EC2 instances in us-west-2 are blocked.`,
        `The root user of each member account is affected by the deny.`,
        `The SCP grants the member accounts permission to use EC2 in the approved Regions.`,
        `A permissions boundary can override the SCP for an individual role.`
      ],
      correct: [0, 2],
      explanation: `SCPs limit every principal in member accounts, including account administrators and the root user. They do not affect the management account and cannot be overridden by a permissions boundary.`
    },
    {
      id: `sec-64`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company uses AWS Control Tower and wants to let teams request new AWS accounts with the standard baseline through a self-service process. Which Control Tower capability should it use?`,
      options: [
        `AWS Control Tower Account Factory`,
        `AWS Service Catalog portfolios in the management account`,
        `AWS Resource Access Manager resource shares`,
        `AWS Organizations tag policies`
      ],
      correct: [0],
      explanation: `Account Factory provisions new accounts with the landing zone's baseline configuration and can be offered through a self-service catalog. RAM shares resources and tag policies standardize tags; neither creates configured accounts.`
    },
    {
      id: `sec-65`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A company already uses AWS Control Tower. It wants to identify accounts where root MFA is not enabled after deployment, without blocking account creation. Which type of Control Tower control should it use?`,
      options: [
        `A preventive control that blocks account creation`,
        `A proactive control that runs during resource creation`,
        `A detective control that flags noncompliance after the fact`,
        `An optional control that grants permissions`
      ],
      correct: [2],
      explanation: `Detective controls detect and flag resources or accounts that are not compliant without preventing the action. Preventive and proactive controls act before or during resource creation.`
    },
    {
      id: `sec-66`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `A security team wants member accounts to be able to use only S3 and EC2, while all other AWS services are denied. How should the SCP be written?`,
      options: [
        `Allow s3:* and ec2:* and rely on the default FullAWSAccess policy.`,
        `Attach an IAM permissions boundary to every role that allows only S3 and EC2.`,
        `Use a Deny statement for all actions with a NotAction element listing S3 and EC2.`,
        `Use a tag policy that requires the tags service=S3 or service=EC2.`
      ],
      correct: [2],
      explanation: `An SCP Deny with NotAction denies every action except the listed services. An explicit Deny cannot be offset by an Allow statement, and permissions boundaries or tag policies do not provide an account-wide service allow-list.`
    },
    {
      id: `sec-67`,
      domain: `security`,
      topic: `sec-governance`,
      type: `single`,
      stem: `An AWS Organizations administrator moves an account from the Sandbox OU to the Production OU. Sandbox has relaxed SCPs and Production has strict SCPs. What happens to the account's effective permissions?`,
      options: [
        `The Sandbox SCPs remain in effect until the account is recreated.`,
        `The account immediately inherits the Production OU's SCPs and stops inheriting the Sandbox SCPs.`,
        `SCPs do not change when an account moves; they are copied to the account at creation.`,
        `The account keeps both sets of SCPs until the next billing cycle.`
      ],
      correct: [1],
      explanation: `SCPs are inherited from the account's current OU, so moving the account changes the effective guardrails immediately. SCPs are not copied into accounts at creation.`
    },
    {
      id: `sec-68`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company's private-subnet application calls a partner API that accepts traffic only from an allow-listed source IP. The application must not be reachable from the internet. What should the company use for outbound access?`,
      options: [
        `Assign each application instance a public IPv4 address and allow inbound traffic from the partner.`,
        `Route the private subnet through a NAT gateway that has an Elastic IP address.`,
        `Route the subnet through an egress-only internet gateway.`,
        `Connect the VPC to the partner VPC with VPC peering.`
      ],
      correct: [1],
      explanation: `A NAT gateway in a public subnet with an Elastic IP gives the private instances a stable source address for outbound traffic without making them reachable inbound. Egress-only internet gateways handle IPv6 only, and peering is unrelated to the partner's internet API.`
    },
    {
      id: `sec-69`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `An application tier in one subnet must connect to an RDS database in another subnet on port 3306. The security team wants to avoid allowing whole CIDR ranges. How should the database security group be configured?`,
      options: [
        `Allow inbound 3306 from the application subnet's CIDR block.`,
        `Allow inbound 3306 in the database subnet's network ACL only.`,
        `Allow inbound 3306 from 0.0.0.0/0 and rely on database authentication.`,
        `Allow inbound 3306 from the application tier's security group.`
      ],
      correct: [3],
      explanation: `A security group rule can reference another security group, so only instances in the application tier can reach the database. CIDR rules are broader, a NACL is subnet-wide and stateless, and opening the database to the internet is unsafe.`
    },
    {
      id: `sec-70`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `multi`,
      stem: `A company is designing a two-tier web application with an internet-facing Application Load Balancer, application servers and a database. Which two network design choices reduce exposure?`,
      options: [
        `Place the application servers and database in public subnets.`,
        `Place the application servers and database in private subnets.`,
        `Allow the database security group to accept traffic from 0.0.0.0/0 on port 3306.`,
        `Allow the database security group to accept traffic only from the application servers' security group.`,
        `Disable VPC Flow Logs to reduce noise.`
      ],
      correct: [1, 3],
      explanation: `Private application and database subnets remove direct internet reachability, and referencing the application security group restricts database access to the right instances. Public subnets, open database rules and disabled flow logs increase exposure.`
    },
    {
      id: `sec-71`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `Two acquired companies each use a 10.0.0.0/16 VPC, so their address ranges overlap. The business now needs full IP connectivity between all workloads in both VPCs. Which approach is required?`,
      options: [
        `Create a Transit Gateway; overlapping CIDRs do not prevent routing.`,
        `Create a VPC peering connection; overlapping CIDRs are supported in the same Region.`,
        `Use a Site-to-Site VPN; the tunnel will translate duplicate addresses.`,
        `Re-address at least one VPC with a non-overlapping CIDR before interconnecting.`
      ],
      correct: [3],
      explanation: `VPC peering, Transit Gateway and VPN routing all require non-overlapping IP address ranges for the connected networks. The overlapping VPC must be re-addressed or connected only through a service-level front door such as PrivateLink.`
    },
    {
      id: `sec-72`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `The security team needs metadata about IP traffic to and from elastic network interfaces in a VPC, including which connections were rejected, and wants to query it over time. Which VPC feature should it enable?`,
      options: [
        `VPC Flow Logs`,
        `AWS CloudTrail`,
        `VPC Traffic Mirroring`,
        `AWS Config`
      ],
      correct: [0],
      explanation: `VPC Flow Logs capture IP traffic metadata for network interfaces and can be published to CloudWatch Logs or S3 for analysis. Traffic Mirroring copies packet payloads, and CloudTrail records API calls.`
    },
    {
      id: `sec-73`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `Servers in a data centre must resolve records in a Route 53 private hosted zone associated with a VPC, using a Direct Connect connection. Which Route 53 Resolver configuration enables the on-premises servers to query that zone?`,
      options: [
        `A Route 53 Resolver outbound endpoint`,
        `A Route 53 Resolver inbound endpoint`,
        `A VPC DHCP options set with the on-premises DNS servers`,
        `A VPC peering connection to the data centre`
      ],
      correct: [1],
      explanation: `A Resolver inbound endpoint receives DNS queries from on-premises networks and resolves Route 53 private hosted zones for them. An outbound endpoint forwards VPC DNS queries to on-premises DNS servers, which is the reverse direction.`
    },
    {
      id: `sec-74`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company created an interface VPC endpoint for S3, but instances in the private subnet time out when they call S3 through the endpoint DNS name. The route tables are correct. Which configuration is most likely missing?`,
      options: [
        `A route from the subnet to an internet gateway`,
        `A NAT gateway in a public subnet`,
        `An inbound rule on the endpoint's security group allowing HTTPS from the instances`,
        `A bucket policy that allows the instances' role`
      ],
      correct: [2],
      explanation: `Interface endpoints use elastic network interfaces with security groups, which must allow inbound HTTPS from the clients. Route tables and NAT gateways are not the missing control for interface endpoint traffic.`
    },
    {
      id: `sec-75`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company already has a Direct Connect connection from its data centre and wants on-premises applications to reach S3 over private connectivity without internet access. Which design provides this?`,
      options: [
        `An S3 gateway VPC endpoint, which is directly accessible from on-premises networks over Direct Connect`,
        `A bucket policy that allows the data centre's public IP addresses`,
        `A NAT gateway in a public subnet`,
        `An S3 interface VPC endpoint reached over Direct Connect`
      ],
      correct: [3],
      explanation: `Interface endpoints are reachable from on-premises networks over Direct Connect or VPN, so on-premises clients can use private S3 access. Gateway endpoints are route-table targets for VPC traffic and are not directly reachable from on-premises.`
    },
    {
      id: `sec-76`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company has 20 VPCs attached to a Transit Gateway. All traffic between the VPCs must be inspected by a stateful firewall before reaching workloads. Which design should it use?`,
      options: [
        `Route inter-VPC traffic through an inspection VPC with AWS Network Firewall attached to the Transit Gateway.`,
        `Add a network ACL to each VPC that inspects application-layer traffic.`,
        `Create a full mesh of VPC peering connections with security groups.`,
        `Attach AWS WAF to the Transit Gateway.`
      ],
      correct: [0],
      explanation: `A central inspection VPC with Network Firewall, integrated through a Transit Gateway, inspects traffic between attachments. NACLs are stateless and cannot inspect application-layer traffic, and WAF attaches to web endpoints, not a Transit Gateway.`
    },
    {
      id: `sec-77`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company has 30 VPCs across three Regions that need private, transitive connectivity. A full mesh of inter-Region VPC peering is becoming unmanageable. Which design should it use?`,
      options: [
        `A full mesh of inter-Region VPC peering connections.`,
        `A Transit Gateway in each Region with Transit Gateway peering between the Regions.`,
        `A single Direct Connect gateway shared by all VPCs.`,
        `AWS PrivateLink endpoints between every pair of VPCs.`
      ],
      correct: [1],
      explanation: `Transit Gateway provides transitive hub routing, and inter-Region Transit Gateway peering connects the Regional hubs without a VPC peering mesh. Direct Connect Gateways and PrivateLink do not provide general VPC-to-VPC transitive routing.`
    },
    {
      id: `sec-78`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company uses a Direct Connect connection for bulk data transfer. It needs an encrypted backup path over the internet that automatically takes over if the Direct Connect connection fails. Which design should it use?`,
      options: [
        `A second Direct Connect connection from the same location.`,
        `AWS Client VPN for each server.`,
        `An AWS Site-to-Site VPN connection used as a backup path over the internet.`,
        `Amazon CloudFront with an encrypted origin.`
      ],
      correct: [2],
      explanation: `A Site-to-Site VPN over the internet provides an encrypted path that can back up Direct Connect, and BGP routing can fail over to it. A second Direct Connect connection is not an internet-based encrypted backup, and Client VPN is for user access.`
    },
    {
      id: `sec-79`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `multi`,
      stem: `A company is choosing VPC endpoints for S3 and DynamoDB. Which two statements about gateway and interface endpoints are correct?`,
      options: [
        `Gateway endpoints are route-table targets and do not use security groups.`,
        `Gateway endpoints support access from on-premises networks over Direct Connect.`,
        `Interface endpoints use elastic network interfaces and security groups.`,
        `Interface endpoints are available only for S3 and DynamoDB.`,
        `Gateway endpoints incur an hourly endpoint charge.`
      ],
      correct: [0, 2],
      explanation: `Gateway endpoints are route-table targets without security groups, while interface endpoints are ENIs with security groups. Gateway endpoints are not reachable from on-premises, interface endpoints serve many services beyond S3 and DynamoDB, and gateway endpoints have no hourly charge.`
    },
    {
      id: `sec-80`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A private subnet's network ACL denies all traffic by default. Instances must be able to initiate HTTPS connections to the internet through a NAT gateway, and replies must return. Which inbound rule should the network ACL allow?`,
      options: [
        `Inbound TCP 443 from 0.0.0.0/0`,
        `Inbound TCP 80 from 0.0.0.0/0`,
        `Outbound TCP 443 only`,
        `Inbound TCP 1024-65535 from 0.0.0.0/0`
      ],
      correct: [3],
      explanation: `Network ACLs are stateless, so the return traffic to the client's ephemeral source port must be explicitly allowed; outbound 443 must also be allowed. Allowing inbound 443 would not permit the return traffic.`
    },
    {
      id: `sec-81`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A dual-stack VPC must let private-subnet instances initiate IPv6 connections to the internet while preventing inbound IPv6 connections from the internet. Which VPC component should be used?`,
      options: [
        `A NAT gateway`,
        `An egress-only internet gateway`,
        `An internet gateway`,
        `A NAT instance`
      ],
      correct: [1],
      explanation: `An egress-only internet gateway allows outbound IPv6 traffic and blocks inbound IPv6 connections. NAT gateways handle IPv4, and an internet gateway would allow inbound IPv6 when route tables and security rules permit it.`
    },
    {
      id: `sec-82`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A VPC with CIDR 10.0.0.0/16 is running out of IP addresses, and the company needs tens of thousands more addresses for new subnets. What should the architect do?`,
      options: [
        `Change the existing VPC CIDR block to a larger range in place.`,
        `Delete the VPC and recreate it with a larger CIDR, accepting downtime.`,
        `Associate an additional, non-overlapping CIDR block with the VPC.`,
        `Attach more elastic network interfaces to the existing instances.`
      ],
      correct: [2],
      explanation: `A VPC can have additional, non-overlapping CIDR blocks associated, and new subnets can be created from them. An existing CIDR block cannot be enlarged in place, and more ENIs do not add address space.`
    },
    {
      id: `sec-83`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company must insert third-party intrusion-prevention appliances inline for all traffic entering and leaving its VPCs. The appliances must scale horizontally and must not require changes to the applications' IP addresses. Which load balancer should front the appliances?`,
      options: [
        `Gateway Load Balancer`,
        `Application Load Balancer`,
        `Network Load Balancer`,
        `AWS WAF`
      ],
      correct: [0],
      explanation: `Gateway Load Balancer distributes traffic to scalable third-party appliances using a transparent gateway path that preserves the original source and destination addresses. ALB and NLB do not provide the appliance-chaining mechanism needed for inline inspection.`
    },
    {
      id: `sec-84`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `After a route table change, traffic between two EC2 instances in different subnets stops. The team wants to identify the blocking component without capturing packets. Which tool should it use?`,
      options: [
        `VPC Flow Logs`,
        `VPC Traffic Mirroring`,
        `VPC Reachability Analyzer`,
        `AWS CloudTrail`
      ],
      correct: [2],
      explanation: `Reachability Analyzer performs a static path analysis across security groups, network ACLs, route tables and other components to find what blocks connectivity. Flow Logs can confirm traffic but cannot trace the configuration path.`
    },
    {
      id: `sec-85`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `Remote developers need individual, authenticated access to private resources in a VPC from their laptops. The company does not have a site-to-site network and wants AWS-managed client software. Which service should it use?`,
      options: [
        `AWS Site-to-Site VPN`,
        `AWS Client VPN`,
        `AWS Direct Connect`,
        `AWS Transit Gateway`
      ],
      correct: [1],
      explanation: `Client VPN connects individual users to a VPC through an OpenVPN-based client with per-user authentication. Site-to-Site VPN connects networks, and Direct Connect and Transit Gateway are not client-access services.`
    },
    {
      id: `sec-86`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company's compliance team needs full packet captures of traffic between two specific EC2 instances for forensic analysis. VPC Flow Logs do not contain payloads. Which VPC feature should it use?`,
      options: [
        `VPC Flow Logs`,
        `AWS CloudTrail`,
        `Amazon GuardDuty`,
        `VPC Traffic Mirroring`
      ],
      correct: [3],
      explanation: `Traffic Mirroring copies network traffic from elastic network interfaces to a target, such as an NLB or EC2 instance, for deep inspection. Flow Logs records metadata only, and CloudTrail records API activity.`
    },
    {
      id: `sec-87`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `multi`,
      stem: `A company plans to connect two VPCs in the same Region with a VPC peering connection. Which two requirements apply?`,
      options: [
        `The VPC peering connection provides transitive routing to a third VPC.`,
        `The two VPC CIDR blocks must not overlap.`,
        `A single route table entry in one VPC is enough for both directions.`,
        `Security groups cannot reference a security group in the peered VPC.`,
        `Both VPCs need route table entries that point to the peering connection.`
      ],
      correct: [1, 4],
      explanation: `Peering requires non-overlapping CIDR blocks, and each side needs routes to the other VPC's range. Peering is not transitive, and security group referencing is supported across a peering connection in the same Region.`
    },
    {
      id: `sec-88`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company has a Direct Connect connection, 10 VPCs across two Regions and multiple on-premises locations. It wants on-premises networks to reach all VPCs through one private routing path instead of managing per-VPC connections. Which solution should it use?`,
      options: [
        `A full mesh of VPC peering connections between all VPCs`,
        `A separate Site-to-Site VPN connection to each VPC`,
        `A Direct Connect gateway associated with a Transit Gateway that has the VPC attachments`,
        `Amazon CloudFront with the VPCs as origins`
      ],
      correct: [2],
      explanation: `A Direct Connect gateway can connect on-premises networks to a Transit Gateway, which then routes to all attached VPCs across Regions. Per-VPC connections or a peering mesh add operational overhead, and CloudFront is not a VPC routing service.`
    },
    {
      id: `sec-89`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A company needs encrypted connectivity from on-premises to AWS that survives the failure of a single customer gateway device and a single VPN tunnel. Which design should it use?`,
      options: [
        `One Site-to-Site VPN connection with its two default tunnels.`,
        `One Site-to-Site VPN connection over Direct Connect.`,
        `AWS Client VPN with two endpoints.`,
        `Two Site-to-Site VPN connections, each terminating on a different customer gateway device.`
      ],
      correct: [3],
      explanation: `Two VPN connections with separate customer gateway devices remove the single-device and single-tunnel failure points. One VPN connection has two tunnels but depends on one customer gateway device.`
    },
    {
      id: `sec-90`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `Instances in a VPC must use an on-premises DNS server at 10.0.0.10 for all name resolution. The on-premises server is reachable over Direct Connect. Which VPC configuration should be used?`,
      options: [
        `Assign each instance a public DNS server and rely on security groups.`,
        `Create a VPC DHCP options set that specifies 10.0.0.10 as the DNS server.`,
        `Create a Route 53 Resolver inbound endpoint and delete the VPC's resolver.`,
        `Add a route to 10.0.0.10 through an internet gateway.`
      ],
      correct: [1],
      explanation: `A VPC DHCP options set can specify custom DNS servers for instances in the VPC. A Resolver endpoint is for DNS query direction, not for replacing the VPC's DHCP-provided resolver with an on-premises server.`
    },
    {
      id: `sec-91`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `All S3 access from a VPC goes through an interface VPC endpoint. The security team wants to ensure that, even if an IAM policy allows s3:*, instances cannot use the endpoint to reach buckets outside an approved list. What should it configure?`,
      options: [
        `A more restrictive IAM identity policy on every instance role`,
        `A stricter S3 bucket policy on every unapproved bucket`,
        `A VPC endpoint policy that permits access only to the approved buckets`,
        `A security group rule that allows traffic only to the approved buckets`
      ],
      correct: [2],
      explanation: `A VPC endpoint policy controls which resources can be accessed through the endpoint, so it can restrict S3 access to approved buckets regardless of IAM allows. Security groups cannot filter by bucket, and per-role or per-bucket changes do not enforce the endpoint boundary.`
    },
    {
      id: `sec-92`,
      domain: `security`,
      topic: `sec-vpc`,
      type: `single`,
      stem: `A payment provider publishes a private service through AWS PrivateLink and wants to restrict which AWS accounts may create an interface endpoint to it. Which feature should the provider use?`,
      options: [
        `The allowed principals list on the endpoint service`,
        `A security group on the Network Load Balancer`,
        `A VPC endpoint policy on each consumer's endpoint`,
        `An S3 bucket policy attached to the service`
      ],
      correct: [0],
      explanation: `The endpoint service's allowed principals determine which AWS accounts can create an interface endpoint to the service. Consumer-side endpoint policies are controlled by the consumer, and the NLB security group cannot identify account-level connection requests.`
    },
    {
      id: `sec-93`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A global retailer must block all requests to its CloudFront distribution that originate from countries where it does not operate. The application code should not change. Which AWS feature should it use?`,
      options: [
        `AWS Shield Advanced`,
        `Amazon Route 53 geolocation routing`,
        `CloudFront signed URLs`,
        `An AWS WAF geo-match rule on a web ACL attached to the distribution`
      ],
      correct: [3],
      explanation: `A WAF geo-match rule blocks requests based on the country of origin, and the web ACL can be attached to CloudFront. Route 53 geolocation routing selects an endpoint but does not block requests.`
    },
    {
      id: `sec-94`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A ticketing company's website is being scraped by automated bots that are buying up inventory. The security team wants a managed AWS WAF rule group that can detect and control bot traffic without custom rule logic. Which feature should it use?`,
      options: [
        `AWS Shield Advanced automatic application-layer DDoS mitigation`,
        `AWS Network Firewall stateful rules`,
        `Amazon GuardDuty`,
        `The AWS WAF Bot Control managed rule group`
      ],
      correct: [3],
      explanation: `Bot Control provides managed rules that identify and block common bot traffic, with options for targeted bot control. Shield Advanced mitigates DDoS, and Network Firewall inspects VPC traffic rather than web requests.`
    },
    {
      id: `sec-95`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A publicly accessible application behind an Application Load Balancer must have access to the AWS DDoS Response Team during an attack and protection against charges caused by DDoS-driven scaling. Which AWS service tier provides these benefits?`,
      options: [
        `AWS Shield Standard, which is included at no extra cost`,
        `AWS Shield Advanced`,
        `AWS WAF with managed rule groups`,
        `AWS Firewall Manager`
      ],
      correct: [1],
      explanation: `Shield Advanced provides 24/7 access to the DDoS Response Team and DDoS cost protection, along with enhanced detection. Shield Standard is automatically included but does not provide those support and cost-protection benefits.`
    },
    {
      id: `sec-96`,
      domain: `security`,
      topic: `sec-edge`,
      type: `multi`,
      stem: `A company's REST API on API Gateway is being abused by a small number of clients sending very high request rates. Which two measures can reduce the abuse while keeping the API available to legitimate users?`,
      options: [
        `Attach an AWS WAF web ACL with a rate-based rule to the API.`,
        `Require an API key but leave the rate limits at their maximum.`,
        `Increase the Lambda concurrency quota to the account maximum.`,
        `Use a usage plan with throttling limits for clients.`,
        `Disable API Gateway access logging to reduce overhead.`
      ],
      correct: [0, 3],
      explanation: `WAF rate-based rules block clients that exceed request thresholds, and API Gateway usage plans enforce throttling. API keys alone do not limit rates, higher concurrency does not stop abuse, and disabling logs reduces visibility.`
    },
    {
      id: `sec-97`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A subscription media service streams many small video segment files from a CloudFront distribution. After a subscriber signs in, the player must be authorized to fetch all segments under that subscriber's path without rewriting every segment URL. Which CloudFront feature should be used?`,
      options: [
        `CloudFront signed cookies`,
        `One CloudFront signed URL per segment`,
        `CloudFront origin access control`,
        `AWS WAF session rules`
      ],
      correct: [0],
      explanation: `Signed cookies let the player access multiple files under a path with one set of credentials, which suits segmented streaming. OAC protects the origin bucket, not viewer authorization, and per-segment signed URLs add complexity.`
    },
    {
      id: `sec-98`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A company's VPC workloads are resolving hostnames that are used to exfiltrate data to attacker-controlled domains. The security team wants to filter DNS queries from the VPC by domain and see blocked requests. Which Route 53 feature should it use?`,
      options: [
        `Route 53 DNSSEC signing`,
        `AWS Shield Advanced`,
        `AWS WAF`,
        `Route 53 Resolver DNS Firewall`
      ],
      correct: [3],
      explanation: `Resolver DNS Firewall filters outbound DNS queries from VPCs against domain lists and can log blocked queries. DNSSEC validates responses for public zones but does not filter which domains workloads query.`
    },
    {
      id: `sec-99`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A regulator requires the company's public domain's DNS responses to be cryptographically validated. The domain is hosted in Route 53. Which configuration should the company enable?`,
      options: [
        `Route 53 Resolver DNS Firewall`,
        `DNSSEC signing on the Route 53 hosted zone, with the DS record added at the registrar`,
        `AWS Certificate Manager with a public certificate`,
        `AWS Shield Standard`
      ],
      correct: [1],
      explanation: `Route 53 DNSSEC signing adds cryptographic signatures to responses, and the DS record at the registrar establishes the chain of trust. DNS Firewall filters queries, and ACM certificates secure HTTPS rather than DNS.`
    },
    {
      id: `sec-100`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A security team must roll out a new AWS WAF managed rule to Application Load Balancers in 40 accounts and ensure that ALBs created later are protected automatically. Which service should it use?`,
      options: [
        `AWS WAF web ACLs created separately in each account`,
        `AWS Shield Advanced`,
        `AWS Firewall Manager with a WAF policy`,
        `AWS Config conformance packs`
      ],
      correct: [2],
      explanation: `Firewall Manager applies WAF policies across accounts and automatically associates the policy with new resources in scope. Per-account web ACLs would be manual, and Shield Advanced does not distribute WAF rule configuration.`
    },
    {
      id: `sec-101`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `Partners call a REST API on API Gateway and must present a client certificate issued by the company's partner CA. The company wants API Gateway to validate the certificate on every request in addition to its normal authorization. Which feature should it use?`,
      options: [
        `Mutual TLS on the API Gateway API with a truststore`,
        `An AWS WAF rule that matches client certificate headers`,
        `A Cognito user pool authorizer`,
        `AWS Shield Advanced`
      ],
      correct: [0],
      explanation: `API Gateway mutual TLS validates client certificates against a truststore during the TLS handshake. WAF rules, Cognito authorizers and Shield Advanced do not perform client-certificate validation.`
    },
    {
      id: `sec-102`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A media company needs edge logic that rewrites request paths, calls a third-party subscription service, and adds an authorization header before a CloudFront origin request. The logic must be able to make network calls. Which execution option should it use?`,
      options: [
        `CloudFront Functions`,
        `AWS WAF custom rules`,
        `An origin access control`,
        `A Lambda@Edge function`
      ],
      correct: [3],
      explanation: `Lambda@Edge runs custom Node.js or Python logic at CloudFront edge locations and can make network calls and access request bodies, unlike CloudFront Functions. WAF and OAC do not execute application logic.`
    },
    {
      id: `sec-103`,
      domain: `security`,
      topic: `sec-edge`,
      type: `multi`,
      stem: `A company serves its application through CloudFront with an Application Load Balancer as the origin. The security team discovers that users can bypass CloudFront and reach the ALB directly. Which two configurations help close this gap?`,
      options: [
        `Remove the ALB's DNS record so it cannot be resolved.`,
        `Change the ALB listener from HTTPS to HTTP.`,
        `Restrict the ALB security group to the CloudFront-managed prefix list.`,
        `Disable TLS between CloudFront and the ALB.`,
        `Add a secret custom header in CloudFront and reject requests at the ALB that lack it.`
      ],
      correct: [2, 4],
      explanation: `Limiting the ALB security group to CloudFront's managed prefix list and validating a secret custom header make direct access difficult. Removing DNS or downgrading TLS does not prevent bypass and weakens security.`
    },
    {
      id: `sec-104`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A security auditor requires every response from a CloudFront distribution to include HSTS and a restrictive Content-Security-Policy header. The company wants to configure this at the edge rather than in the application. Which CloudFront feature should it use?`,
      options: [
        `A Lambda@Edge function that adds headers`,
        `A CloudFront response headers policy`,
        `A CloudFront cache policy`,
        `OCSP stapling`
      ],
      correct: [1],
      explanation: `A response headers policy adds security headers such as HSTS and Content-Security-Policy to responses from CloudFront. A Lambda@Edge function could add headers but is unnecessary, and a cache policy controls caching, not security headers.`
    },
    {
      id: `sec-105`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `The security operations team needs to retain and analyze logs of requests that AWS WAF allowed and blocked, including the terminating rule. Which action should the company take?`,
      options: [
        `Enable AWS WAF logging to CloudWatch Logs, S3 or Amazon Data Firehose.`,
        `Enable CloudFront access logs only.`,
        `Enable VPC Flow Logs.`,
        `Enable AWS CloudTrail data events for WAF.`
      ],
      correct: [0],
      explanation: `AWS WAF logging records request details and the rule that matched or terminated processing. CloudFront access logs, flow logs and CloudTrail do not capture WAF rule decisions.`
    },
    {
      id: `sec-106`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A company collects payment details at the edge and wants selected fields encrypted before requests leave CloudFront, so only the origin application with the private key can read them. Which CloudFront feature should it use?`,
      options: [
        `Origin access control`,
        `CloudFront signed URLs`,
        `CloudFront field-level encryption`,
        `AWS Certificate Manager`
      ],
      correct: [2],
      explanation: `CloudFront field-level encryption uses a public key at the edge to encrypt specific form fields, and only the origin with the private key can decrypt them. OAC and signed URLs control access, not field-level confidentiality.`
    },
    {
      id: `sec-107`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A gaming company runs UDP game servers behind Network Load Balancers in three Regions. It needs a global anycast entry point with fast Regional failover and DDoS protection for the UDP endpoints. Which combination should it use?`,
      options: [
        `CloudFront with AWS WAF`,
        `AWS Global Accelerator with AWS Shield Advanced`,
        `Application Load Balancers with AWS WAF`,
        `Route 53 with AWS Shield Standard`
      ],
      correct: [1],
      explanation: `Global Accelerator provides anycast entry points and health-check-based failover for TCP and UDP, and Shield Advanced adds enhanced DDoS protection. CloudFront and WAF handle HTTP workloads, and Route 53 with Shield Standard does not provide that combination.`
    },
    {
      id: `sec-108`,
      domain: `security`,
      topic: `sec-edge`,
      type: `multi`,
      stem: `A company protects a CloudFront distribution and Application Load Balancers in two Regions with AWS WAF. Which two statements about WAF web ACL scope are correct?`,
      options: [
        `A web ACL used with CloudFront is global and can be attached to distributions.`,
        `A web ACL used with an ALB is Regional and must be created in the ALB's Region.`,
        `One Regional web ACL can protect ALBs in both Regions.`,
        `AWS WAF filters UDP traffic at the network layer.`,
        `AWS WAF cannot use IP sets as match criteria.`
      ],
      correct: [0, 1],
      explanation: `CloudFront web ACLs are global, while web ACLs for Regional resources such as ALBs are created in that Region. WAF operates at the application layer and supports IP sets.`
    },
    {
      id: `sec-109`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A security policy requires all viewer connections to a CloudFront distribution to use at least TLS 1.2. Where should the team configure this requirement?`,
      options: [
        `In the ALB's security group`,
        `In an AWS WAF rule`,
        `In an ACM certificate policy`,
        `In the CloudFront distribution's security policy setting`
      ],
      correct: [3],
      explanation: `CloudFront security policies specify the minimum TLS protocol version and cipher suite used between viewers and CloudFront. Security groups, WAF rules and ACM certificate policies do not set the CloudFront viewer TLS minimum.`
    },
    {
      id: `sec-110`,
      domain: `security`,
      topic: `sec-edge`,
      type: `single`,
      stem: `A compliance team needs a durable record of every viewer request to a CloudFront distribution, including the requested path, response code and bytes served. Which CloudFront feature should it enable?`,
      options: [
        `AWS CloudTrail data events`,
        `AWS WAF logging`,
        `CloudFront standard access logs`,
        `VPC Flow Logs`
      ],
      correct: [2],
      explanation: `CloudFront access logs record viewer requests and response details and can be delivered to an S3 bucket for durable retention. CloudTrail and WAF logs capture control-plane events and rule decisions, not every viewer request.`
    }
  );
})();
