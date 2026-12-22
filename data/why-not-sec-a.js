(function () {
  const why = (window.SAA_DATA.whyNot = window.SAA_DATA.whyNot || {});

  why[`sec-27`] = {
    1: `The execution role is used by the ECS agent for image pulls and log delivery, and its credentials are not provided to the application code.`,
    2: `Injecting an IAM user access key as an encrypted environment variable still creates long-lived static credentials, which the requirement explicitly rules out.`,
    3: `Fargate tasks run without customer-managed EC2 hosts, so the EC2 instance profile of an underlying host is unavailable to the containers.`
  };
  why[`sec-28`] = {
    0: `An SCP applies account-wide guardrails to every principal in member accounts; it cannot act as a per-role ceiling while teams attach their own policies.`,
    2: `A resource-based policy grants outsiders access to a role; it does not cap the maximum permissions of roles the application team creates.`,
    3: `Session policies restrict only temporary credentials for one session and cannot constrain the permissions of roles before they are created.`
  };
  why[`sec-29`] = {
    0: `Identity-based policies state what a user may do after assuming the role; they cannot require MFA at the moment the role is assumed.`,
    1: `SCPs are account-wide permission guardrails and cannot add an MFA condition that gates assumption of one privileged role.`,
    3: `A permissions boundary limits the role's effective permissions but does not evaluate who is calling AssumeRole or whether MFA was used.`
  };
  why[`sec-30`] = {
    0: `Cognito InitiateAuth handles user-pool sign-in flows with username, password or federation; it does not exchange a SAML assertion for AWS role credentials.`,
    1: `StartDeviceAuthorization begins the IAM Identity Center device-code flow for workforce users; it cannot exchange an arbitrary SAML assertion for temporary credentials.`,
    2: `AssumeRoleWithWebIdentity accepts OIDC or OAuth web identity tokens; it does not validate the signed SAML 2.0 assertion the company's provider issues.`
  };
  why[`sec-31`] = {
    1: `A direct bucket policy grant would let Account B's instances read S3 without assuming the role, which is not the cross-account role path required.`,
    3: `Sharing IAM user access keys from Account A creates long-lived credentials and bypasses role assumption, so it does not establish the trusted cross-account path.`,
    4: `S3 Block Public Access governs anonymous or public bucket exposure; disabling it neither grants the role trust nor lets Account B assume the role.`
  };
  why[`sec-32`] = {
    0: `The endpoint's private IP addresses are shared across customers and can change, so SourceIp cannot reliably identify traffic arriving through this specific endpoint.`,
    2: `PrincipalOrgID restricts access by the caller's organization membership, not by the network path taken to reach the bucket.`,
    3: `An object ACL condition checks the x-amz-acl request header used during uploads; it does not verify that requests traverse the VPC endpoint.`
  };
  why[`sec-33`] = {
    1: `A public-read-write bucket ACL exposes the entire bucket to anonymous access, far beyond the single prefix and 30-day vendor requirement.`,
    2: `Sharing long-lived access keys with the vendor creates unmanaged credentials and violates least privilege instead of granting limited prefix access through a role.`,
    3: `Enabling static website hosting exposes bucket content publicly and does not grant the vendor's role authenticated write access to the prefix.`
  };
  why[`sec-34`] = {
    0: `GuardDuty detects suspicious activity and threats from logs; it does not analyze bucket or role policies to find external sharing.`,
    1: `Inspector scans workloads for software vulnerabilities and network exposure; it does not report which S3 buckets or IAM roles are shared externally.`,
    3: `Macie discovers and classifies sensitive data stored in S3; it does not inventory resources shared with external accounts or anonymous principals.`
  };
  why[`sec-35`] = {
    0: `AdministratorAccess grants full permissions including termination, and billing reports only record usage; neither restricts which instances the team can stop.`,
    1: `An SCP that allows only EC2 start and stop restricts member accounts broadly and cannot target instances carrying the Project=Payroll tag.`,
    2: `EC2 does not support resource-based policies for StartInstances and StopInstances, so a policy attached to each instance cannot grant those actions.`
  };
  why[`sec-36`] = {
    0: `CloudTrail event history records API calls made in the account; it does not compile password, access-key and MFA status for every IAM user.`,
    1: `AWS Config configuration history tracks resource configuration changes over time, not a consolidated per-user and per-access-key credential inventory with last-used dates.`,
    2: `Trusted Advisor checks best-practice recommendations and cost or security findings; it does not produce a downloadable account-wide IAM credential report.`
  };
  why[`sec-37`] = {
    0: `CloudTrail logs API calls that have already happened, so it cannot test whether an unexecuted s3:DeleteObject request would be allowed.`,
    2: `AWS Config evaluates resource configuration against rules as it changes; it does not simulate a hypothetical API call against a role's IAM policies.`,
    3: `Trusted Advisor reports account-level best-practice checks; it cannot evaluate a specific role, action and bucket combination before production.`
  };
  why[`sec-38`] = {
    0: `IAM user access keys have no seven-day expiry feature and remain long-lived secrets, contrary to using the temporary credentials of the assumed role.`,
    2: `Root credentials grant unrestricted control of the whole account and must never be shared, which is far broader than temporary access to one bucket.`,
    4: `Storing credentials inside the bucket exposes them to anyone with bucket access and contradicts the goal of temporary, least-privilege contractor access.`
  };
  why[`sec-39`] = {
    1: `An IAM role attached to the API authorizes AWS principals using SigV4; it does not validate Cognito user pool ID tokens for mobile users.`,
    2: `API keys and usage plans identify and throttle clients for metering; they are not authentication credentials and do not validate Cognito ID tokens.`,
    3: `A VPC link to a private Network Load Balancer routes traffic into a VPC; it provides no Cognito token validation at API Gateway.`
  };
  why[`sec-40`] = {
    0: `The account root user cannot be deleted, so the team must secure it with MFA and remove its access keys instead.`,
    1: `Using the root user for routine administration exposes the account's unrestricted identity and violates least-privilege practice.`,
    3: `Storing the root password in an application repository creates a widely readable secret and ignores MFA and credential-rotation controls.`
  };
  why[`sec-41`] = {
    0: `Creating a separate role per employee with a hard-coded prefix duplicates policies and still requires manual per-person maintenance.`,
    2: `Bucket ACL grants apply to grantees rather than mapping each IAM user name to a matching prefix, so per-employee grants become manual and do not scale.`,
    3: `S3 Block Public Access is an account or bucket guardrail for public exposure; it cannot select a prefix based on the caller's user name.`
  };
  why[`sec-42`] = {
    1: `Keeping IMDSv1 enabled continues to allow unauthenticated metadata requests, leaving the SSRF credential-theft path open.`,
    2: `Disabling the instance metadata service entirely would stop the application from retrieving the temporary credentials its instance role requires.`,
    3: `Replacing the instance role with static access keys on the instance store creates long-lived secrets that SSRF can still read and steal.`
  };
  why[`sec-43`] = {
    0: `An identity policy on the execution role controls what the function can call out to, not which API Gateway API may invoke it.`,
    2: `Security groups apply to network interfaces and are not available on Lambda functions, so a group rule cannot restrict API Gateway invocation.`,
    3: `The execution role's trust policy decides which principals may assume that role; it does not control who may invoke the Lambda function.`
  };
  why[`sec-44`] = {
    1: `Granting AdministratorAccess to every role maximizes standing privilege and hides exceptions instead of reducing excessive permissions.`,
    2: `A shared IAM user obscures individual accountability and concentrating one access key increases the blast radius of credential compromise.`,
    4: `Disabling CloudTrail removes the audit evidence needed to detect and investigate permission changes, weakening governance rather than tightening access.`
  };
  why[`sec-45`] = {
    0: `ACM issues and renews TLS certificates for AWS resources; it does not exchange X.509 client certificates for temporary AWS role credentials.`,
    1: `Cognito Identity Pools exchange identity-provider tokens or guest identities for AWS credentials; they do not use the company's own X.509 certificate authority.`,
    3: `Directory Service provides managed Microsoft AD or LDAP directories; it does not broker temporary AWS credentials from X.509 certificates.`
  };
  why[`sec-46`] = {
    0: `Long-lived access keys per engineer replace the shared role with many standing credentials and do not attribute actions within one role session.`,
    1: `An S3 bucket policy controls access to objects; it cannot record which engineer assumed a role or annotate CloudTrail caller identity.`,
    2: `An SCP denying role assumption would block the troubleshooting workflow entirely instead of identifying individual engineers within role sessions.`
  };
  why[`sec-47`] = {
    0: `Matching only the management account's PrincipalArn grants a single administrative account, not every current and future member account.`,
    2: `SourceVpce identifies traffic from a specific VPC endpoint, which does not map to all current and future organization accounts.`,
    3: `SourceIp conditions require listing individual NAT gateway addresses, so each new account needs a bucket policy update.`
  };
  why[`sec-48`] = {
    0: `Storing long-lived access keys in user data leaves static credentials readable through the instance, increasing theft and misuse risk.`,
    1: `Using the root account for workload API calls exposes unrestricted account credentials and should never be automated on EC2.`,
    3: `Disabling VPC Flow Logs removes network evidence that could detect credential misuse, weakening detection and incident response.`
  };
  why[`sec-49`] = {
    1: `A permissions boundary attaches to the role itself and would constrain every pipeline that uses the shared role, not only this one session.`,
    2: `A trust policy controls which principals may assume the role; it cannot restrict the resulting session to a particular S3 prefix.`,
    3: `An SCP applies account-wide permission guardrails and cannot be scoped to one pipeline's S3 prefix.`
  };
  why[`sec-50`] = {
    0: `SCPs control which API actions principals may perform; they do not define approved cost-allocation tag values or report tag compliance.`,
    2: `Backup policies define central backup plans and retention; they do not govern cost-allocation tag values.`,
    3: `Resource Access Manager shares AWS resources across accounts; it does not standardize tag values or report noncompliant tags.`
  };
  why[`sec-51`] = {
    1: `Service Catalog presents approved products for provisioning; it does not deploy the same CloudFormation template and detect drift across every account.`,
    2: `AWS Config records and evaluates resource configuration; it does not deploy IAM roles and bucket policies across 60 accounts.`,
    3: `Control Tower sets up and governs a landing zone, but it does not provide repeatable template deployment of specific IAM roles and bucket policies across accounts.`
  };
  why[`sec-52`] = {
    0: `Consolidated billing combines account charges into one invoice; it does not aggregate GuardDuty findings or grant security management access.`,
    1: `An SCP limits API permissions in member accounts; attaching one to the security account does not deliver GuardDuty findings there.`,
    2: `RAM shares supported resources such as subnets or portfolios; GuardDuty findings are not a RAM resource and cannot be centralized that way.`
  };
  why[`sec-53`] = {
    0: `Identity policies only grant or deny permissions within SCP limits; an Allow in an identity policy cannot override an SCP Deny.`,
    1: `The management account is not subject to SCPs, but moving production roles there would remove all organizational guardrails and is unsafe.`,
    3: `Disabling SCPs during a disaster removes guardrails across the whole organization and cannot be a controlled exception for one role.`
  };
  why[`sec-54`] = {
    0: `An organization CloudTrail trail logs API activity across accounts; it does not aggregate AWS Config rule compliance.`,
    2: `Security Hub aggregates security findings and standards checks; it does not provide a single view of Config rule compliance across accounts and Regions.`,
    3: `AWS Artifact provides compliance reports and agreements about AWS; it does not consolidate customer Config compliance data.`
  };
  why[`sec-55`] = {
    1: `Recreating the portfolio in every account duplicates administration and still requires manual updates for each new account.`,
    2: `Making Service Catalog products public exposes approved internal products on the internet and does not follow least privilege.`,
    3: `Creating an IAM user in each account with portfolio access adds shared credentials and manual per-account provisioning instead of OU-based sharing.`
  };
  why[`sec-56`] = {
    0: `SCPs are permission guardrails that limit what accounts can do; they never grant permissions by themselves.`,
    2: `SCPs do not apply to the management account, which remains outside the guardrails applied to member accounts.`,
    3: `SCPs attach only to the organization root, organizational units and member accounts; they cannot be attached to an IAM user.`
  };
  why[`sec-57`] = {
    1: `An SCP denying AWS Backup APIs would block backup operations rather than define the central schedule and retention.`,
    2: `Tag policies standardize tag keys and values; they do not schedule backups or enforce retention for RDS and EBS.`,
    3: `AWS Config rules evaluate compliance after the fact; they cannot centrally schedule backups or enforce a minimum retention period.`
  };
  why[`sec-58`] = {
    0: `The management account still receives consolidated billing for the organization; the governance risk comes from SCP applicability, not invoicing.`,
    1: `The management account supports IAM roles; the issue is that SCPs cannot restrict it, not a lack of role support.`,
    2: `The management account is necessarily part of the organization; that relationship is what makes the SCP gap a governance risk.`
  };
  why[`sec-59`] = {
    0: `A template constraint limits which resource types a product can create; it does not supply provisioning permissions to users who lack them.`,
    2: `A tag update constraint lets users modify product tags; it does not provide the IAM permissions needed to provision resources.`,
    3: `A stack policy prevents CloudFormation stack updates; it cannot grant the provisioning role or let teams launch products.`
  };
  why[`sec-60`] = {
    0: `SCPs attach to the root, OUs and accounts, not individual IAM users, so per-user attachments are not possible.`,
    1: `Keeping all accounts in the root applies the same SCP inheritance to every account; tag policies do not provide region or network guardrails.`,
    3: `Separate organizations duplicate billing and cross-account management; grouping accounts into separate OUs within one organization is sufficient.`
  };
  why[`sec-61`] = {
    1: `A security group filters network traffic to resources, not IAM API calls, so it cannot block console password creation.`,
    2: `A permissions boundary attaches to an IAM principal and cannot be placed on the organization's root user; it also cannot enforce an account-wide API deny.`,
    3: `An S3 bucket policy governs access to S3 objects; it has no effect on IAM user or login-profile creation.`
  };
  why[`sec-62`] = {
    0: `An aggregator collects and displays Config compliance data; it does not package rules and remediation actions for deployment.`,
    1: `Creating rules individually is manual, unversioned and not a packaged unit that can be deployed consistently across accounts and Regions.`,
    2: `An organization CloudTrail trail logs API activity across accounts; it does not deploy Config rules or remediation actions.`
  };
  why[`sec-63`] = {
    1: `SCPs never apply to the management account, so its EC2 instances in us-west-2 remain unaffected.`,
    3: `SCPs are guardrails that restrict maximum permissions; they do not grant member accounts permission to use EC2.`,
    4: `Permissions boundaries further limit an identity's permissions and cannot override an explicit Deny in an SCP.`
  };
  why[`sec-64`] = {
    1: `Service Catalog portfolios in the management account present products; they do not create new accounts with the landing zone baseline.`,
    2: `Resource Access Manager shares existing AWS resources; it does not provision new accounts or apply Control Tower baselines.`,
    3: `Tag policies standardize tag values across accounts; they cannot create accounts or request a standardized account baseline.`
  };
  why[`sec-65`] = {
    0: `A preventive control would block the action that triggers noncompliance, rather than flagging accounts after deployment as required.`,
    1: `A proactive control runs before resource creation and would block provisioning, whereas the requirement is to flag accounts afterward.`,
    3: `Optional controls are customer-selected governance controls; they do not grant permissions, and the requirement is detection of noncompliance.`
  };
  why[`sec-66`] = {
    0: `Allowing s3:* and ec2:* would leave every other service permitted because SCPs do not deny unlisted actions; an explicit Deny is required.`,
    1: `Attaching permissions boundaries to every role is per-role and manual, and other principals such as users or the root remain outside that control.`,
    3: `A tag policy only enforces tag keys and values; it cannot deny API actions for services outside S3 and EC2.`
  };
  why[`sec-67`] = {
    0: `SCPs are inherited dynamically from the current OU; they are not copied into member accounts and do not persist after a move.`,
    2: `SCPs are not copied at account creation; each account continuously inherits the SCPs attached to its current OU.`,
    3: `SCP inheritance changes immediately when an account moves; there is no billing-cycle delay or retention of both policy sets.`
  };
  why[`sec-68`] = {
    0: `Giving instances public IPv4 addresses makes them directly reachable from the internet, contrary to the requirement that they not be reachable.`,
    2: `An egress-only internet gateway supports outbound IPv6 traffic only and cannot provide the stable IPv4 source address the partner allow-list requires.`,
    3: `VPC peering connects to another VPC, not to a partner's internet API, and it does not provide a stable public source address.`
  };
  why[`sec-69`] = {
    0: `Allowing the subnet CIDR permits any host in that subnet, including unrelated instances, whereas a security group reference limits access to the application tier.`,
    1: `A network ACL is subnet-wide and stateless; adding only an inbound allow rule does not limit access to the application security group.`,
    2: `Opening port 3306 to 0.0.0.0/0 exposes the database to every internet source and relies on authentication instead of network restriction.`
  };
  why[`sec-70`] = {
    0: `Public subnets give application servers and the database direct internet reachability, increasing exposure rather than reducing it.`,
    2: `Accepting database traffic from 0.0.0.0/0 exposes port 3306 to every source instead of only the application tier.`,
    4: `Disabling VPC Flow Logs removes visibility into network traffic and weakens detection and investigation, not exposure.`
  };
  why[`sec-71`] = {
    0: `Transit Gateway routing still requires non-overlapping IP ranges; it cannot resolve duplicate 10.0.0.0/16 addresses across attached VPCs.`,
    1: `VPC peering requires non-overlapping CIDR blocks, especially since the overlapping address spaces would make routing ambiguous.`,
    2: `A Site-to-Site VPN does not translate duplicate IP addresses; both ends would see conflicting routes for the same 10.0.0.0/16 range.`
  };
  why[`sec-72`] = {
    1: `CloudTrail records AWS API calls, not IP traffic metadata between elastic network interfaces.`,
    2: `Traffic Mirroring copies packet payloads to a target for inspection; it is not a queryable log of allowed and rejected connections.`,
    3: `AWS Config evaluates resource configuration against rules; it does not capture IP flow metadata or rejected connections.`
  };
  why[`sec-73`] = {
    0: `A Resolver outbound endpoint forwards queries from a VPC to on-premises DNS servers, the opposite direction from on-premises clients querying Route 53.`,
    2: `DHCP options only tell instances in a VPC which DNS servers to use; they do not make a private hosted zone resolvable from the data centre.`,
    3: `A VPC peering connection provides IP connectivity only; it does not enable on-premises DNS resolution through Direct Connect to a private hosted zone.`
  };
  why[`sec-74`] = {
    0: `A route to an internet gateway is not required for interface endpoint traffic, and it would not fix a security group that blocks HTTPS.`,
    1: `NAT gateways are unrelated to interface endpoint traffic, which is routed privately; the timeout indicates the endpoint security group lacks an allow rule.`,
    3: `A bucket policy controls S3 authorization but cannot open the endpoint's network path; the symptom is a connection timeout before any request reaches S3.`
  };
  why[`sec-75`] = {
    0: `Gateway endpoints are route-table targets for VPC subnets; they are not directly reachable from on-premises networks over Direct Connect.`,
    1: `Allowing the data centre's public IPs over the internet does not provide private connectivity and requires internet egress.`,
    2: `A NAT gateway provides outbound internet access from a public subnet; it does not create private S3 access from on-premises.`
  };
  why[`sec-76`] = {
    1: `Network ACLs are stateless packet filters at the subnet edge and cannot perform the stateful application-layer inspection the requirement demands.`,
    2: `A full peering mesh with security groups does not route traffic through an inspection point and becomes unmanageable for 20 VPCs.`,
    3: `AWS WAF attaches to web endpoints such as CloudFront and ALBs; it cannot be attached to a Transit Gateway to inspect VPC traffic.`
  };
  why[`sec-77`] = {
    0: `A full mesh of inter-Region peering connections is the unmanageable design the company is already moving away from.`,
    2: `A Direct Connect gateway provides on-premises connectivity to VPCs; it does not give 30 VPCs transitive routing across three Regions.`,
    3: `PrivateLink creates service-level endpoints between specific VPCs; it does not provide general transitive VPC-to-VPC routing at scale.`
  };
  why[`sec-78`] = {
    0: `A second Direct Connect connection from the same location is not internet-based and does not provide the requested encrypted backup path.`,
    1: `Client VPN provides per-user remote access; it is not an automatic encrypted failover path for bulk data between the data centre and AWS.`,
    3: `CloudFront with an encrypted origin delivers web content; it does not create a backup network path from the data centre to AWS.`
  };
  why[`sec-79`] = {
    1: `Gateway endpoints are route-table targets for VPC traffic and cannot be accessed directly from on-premises networks over Direct Connect.`,
    3: `Interface endpoints support many AWS services and third-party services, not only S3 and DynamoDB, which are the gateway endpoint cases.`,
    4: `Gateway endpoints are provided at no additional hourly endpoint charge; interface endpoints are the ones billed hourly.`
  };
  why[`sec-80`] = {
    0: `Allowing inbound 443 lets new connections in, but network ACLs are stateless, so the ephemeral-port return traffic still needs an allow rule.`,
    1: `Port 80 is HTTP and irrelevant to HTTPS; allowing it does not permit the return traffic to the instances' ephemeral source ports.`,
    2: `An outbound-only rule cannot satisfy inbound return traffic; the network ACL also needs an inbound allow rule for ports 1024-65535.`
  };
  why[`sec-81`] = {
    0: `NAT gateways translate IPv4 traffic; they do not handle IPv6 and therefore cannot provide outbound-only IPv6 internet access.`,
    2: `An internet gateway supports IPv6 but allows inbound associations; it does not inherently block inbound IPv6 connections.`,
    3: `A NAT instance handles IPv4; it cannot provide the outbound-only IPv6 path, which requires an egress-only internet gateway.`
  };
  why[`sec-82`] = {
    0: `An existing VPC CIDR block cannot be enlarged in place; only additional CIDR blocks can be associated.`,
    1: `Deleting and recreating the VPC causes downtime and loses resources; associating another CIDR block avoids that disruption.`,
    3: `Attaching more elastic network interfaces does not expand the VPC address space; the subnet shortage remains.`
  };
  why[`sec-83`] = {
    1: `An Application Load Balancer operates at layer 7 and does not provide the transparent appliance-chaining path required for inline intrusion prevention.`,
    2: `A Network Load Balancer distributes layer 4 flows but lacks the Gateway Load Balancer mechanism for transparently chaining third-party appliances.`,
    3: `AWS WAF inspects HTTP requests at web endpoints; it does not load-balance or transparently chain third-party inspection appliances.`
  };
  why[`sec-84`] = {
    0: `VPC Flow Logs show whether traffic was accepted or rejected but cannot trace the configuration path to the blocking component.`,
    1: `Traffic Mirroring captures packet copies for inspection; it does not analyze routes and security rules to identify the blocker.`,
    3: `CloudTrail logs API calls and configuration changes; it does not evaluate the data path across subnet route tables and security groups.`
  };
  why[`sec-85`] = {
    0: `Site-to-Site VPN connects networks through customer gateway devices; it is not AWS-managed client software for individual laptops.`,
    2: `Direct Connect provides a dedicated private network link from a location; it does not deliver AWS-managed remote client access for developers.`,
    3: `Transit Gateway is a network hub for connecting VPCs and on-premises networks; it does not provide per-user laptop access.`
  };
  why[`sec-86`] = {
    0: `VPC Flow Logs capture metadata such as addresses and ports, not packet payloads, so they cannot provide full forensic captures.`,
    1: `CloudTrail records AWS API activity, not packet payloads or contents of network traffic between two instances.`,
    2: `GuardDuty analyzes logs and findings for threat detection; it does not capture and store full packet payloads for forensic analysis.`
  };
  why[`sec-87`] = {
    0: `VPC peering is not transitive; a third VPC cannot reach the other VPC through the peering connection.`,
    2: `Peering requires route table entries on both sides pointing to the connection, so one entry alone does not enable bidirectional traffic.`,
    3: `Security group referencing is supported across a peering connection in the same Region; it is not forbidden.`
  };
  why[`sec-88`] = {
    0: `A full VPC peering mesh does not provide one on-premises private routing path and adds substantial management overhead.`,
    1: `Separate Site-to-Site VPN connections to each VPC require many tunnels and do not scale to 10 VPCs across Regions.`,
    3: `CloudFront is a content delivery network, not a private routing service connecting on-premises networks to VPCs.`
  };
  why[`sec-89`] = {
    0: `One VPN connection has two tunnels but still depends on one customer gateway device, which is a single point of failure.`,
    1: `One VPN connection over Direct Connect still relies on one customer gateway device and does not address the single-device failure.`,
    2: `Client VPN is for individual user access, not a resilient on-premises-to-AWS network path resistant to device and tunnel failure.`
  };
  why[`sec-90`] = {
    0: `Assigning instances public DNS servers does not send DNS queries to the on-premises server at 10.0.0.10; security groups do not select DNS resolution.`,
    2: `A Resolver inbound endpoint receives on-premises queries for Route 53 zones; it does not make instances use an on-premises DNS server.`,
    3: `Routing 10.0.0.10 through an internet gateway does not make it a DNS server for instances and bypasses the private Direct Connect path.`
  };
  why[`sec-91`] = {
    0: `Restricting IAM identity policies requires changing every instance role and does not bound what the endpoint can reach.`,
    1: `Tightening bucket policies on each unapproved bucket means maintaining every bucket and does not establish the endpoint-side allow list.`,
    3: `Security groups filter IP addresses and ports, not S3 bucket names, so they cannot permit access only to approved buckets.`
  };
  why[`sec-92`] = {
    1: `A security group on the Network Load Balancer filters traffic by IP and port, not by the AWS account creating an endpoint.`,
    2: `A VPC endpoint policy is configured by the consumer account and controls access through that endpoint, not who may create one.`,
    3: `An S3 bucket policy governs S3 objects; it cannot restrict which accounts create interface endpoints to a PrivateLink service.`
  };
  why[`sec-93`] = {
    0: `Shield Advanced provides DDoS protection and support, not a country-based rule that blocks all requests from specific countries.`,
    1: `Route 53 geolocation routing selects an endpoint based on the resolver's location; it does not block requests outright.`,
    2: `CloudFront signed URLs control access to individual objects through signatures; they do not filter requests by the viewer's country.`
  };
  why[`sec-94`] = {
    0: `Shield Advanced auto-mitigates DDoS attacks; it does not provide managed bot detection and control rules for scraping.`,
    1: `Network Firewall inspects VPC network traffic with stateful rules; it does not manage bot detection for website requests.`,
    2: `GuardDuty detects threats and anomalous activity in logs; it does not provide managed AWS WAF rule groups that control bot traffic.`
  };
  why[`sec-95`] = {
    0: `Shield Standard is automatically included with AWS services but does not provide DDoS Response Team access or DDoS cost protection.`,
    2: `AWS WAF managed rules filter web requests; they do not include DDoS Response Team engagement or protection against DDoS-driven scaling charges.`,
    3: `Firewall Manager centralizes security policy administration across accounts; it does not itself provide the DDoS Response Team or cost protection benefits.`
  };
  why[`sec-96`] = {
    1: `Requiring an API key without enforcing rate limits still allows a client to send unlimited requests, so it does not reduce the abuse.`,
    2: `Increasing Lambda concurrency to the account maximum adds capacity for abusive traffic instead of throttling or blocking those clients.`,
    4: `Disabling API Gateway access logging removes visibility into abusive clients and does not limit their request rates.`
  };
  why[`sec-97`] = {
    1: `Signing one URL per segment requires generating and distributing many signatures, which is the URL-rewriting complexity the player must avoid.`,
    2: `Origin access control authenticates CloudFront to the S3 origin; it does not authorize subscribers to fetch protected segment files.`,
    3: `AWS WAF rules inspect and filter request attributes; they do not issue subscriber credentials or authorize access to a path of segment files.`
  };
  why[`sec-98`] = {
    0: `DNSSEC signing adds cryptographic signatures to DNS responses; it does not filter which domains workloads may query or log blocked queries.`,
    1: `Shield Advanced protects against DDoS attacks; it does not inspect and filter outbound DNS queries by domain.`,
    2: `AWS WAF filters HTTP requests at web endpoints; it does not inspect DNS queries from VPC workloads.`
  };
  why[`sec-99`] = {
    0: `Resolver DNS Firewall filters outbound DNS queries by domain lists; it does not cryptographically validate public DNS responses.`,
    2: `An ACM public certificate secures HTTPS connections for a domain; it does not sign the domain's DNS responses.`,
    3: `Shield Standard provides DDoS protection; it does not add DNSSEC signatures or validate DNS responses.`
  };
  why[`sec-100`] = {
    0: `Creating web ACLs separately in each account is manual and would not automatically protect ALBs created later.`,
    1: `Shield Advanced provides DDoS protection and response support; it does not distribute WAF managed rule configuration across accounts.`,
    3: `Config conformance packs deploy and evaluate Config rules; they do not apply AWS WAF policies to ALBs across accounts.`
  };
  why[`sec-101`] = {
    1: `WAF rules inspect HTTP request attributes; they cannot validate the client certificate presented during the TLS handshake.`,
    2: `A Cognito user pool authorizer validates user identity tokens; it does not verify partner client certificates.`,
    3: `Shield Advanced provides DDoS protection; it does not validate client certificates issued by the partner CA.`
  };
  why[`sec-102`] = {
    0: `CloudFront Functions cannot make network calls or access request bodies, so they cannot call the third-party subscription service.`,
    1: `AWS WAF custom rules match and block HTTP requests; they do not execute application logic or add authorization headers.`,
    2: `Origin access control authenticates CloudFront to an S3 origin; it does not run custom logic or call external services.`
  };
  why[`sec-103`] = {
    0: `Removing the ALB's DNS record does not prevent direct access because the ALB has a public endpoint and IP addresses can be reached.`,
    1: `Changing the ALB listener to HTTP downgrades encryption and still leaves the ALB reachable directly; it does not restrict clients.`,
    3: `Disabling TLS between CloudFront and the ALB removes encryption in transit and does not prevent clients from reaching the ALB directly.`
  };
  why[`sec-104`] = {
    0: `Lambda@Edge could add headers but requires code, deployment and maintenance; a response headers policy is the managed feature for this need.`,
    2: `A cache policy controls which request values form the cache key and TTLs; it does not add security headers to responses.`,
    3: `OCSP stapling attaches certificate revocation information to TLS handshakes; it does not add HSTS or Content-Security-Policy headers.`
  };
  why[`sec-105`] = {
    1: `CloudFront access logs record viewer requests to the distribution, not WAF rule decisions such as the terminating rule.`,
    2: `VPC Flow Logs capture IP traffic metadata at network interfaces; they do not record WAF allow or block decisions.`,
    3: `CloudTrail records API activity and configuration changes, not individual WAF request evaluations or terminating rule matches.`
  };
  why[`sec-106`] = {
    0: `Origin access control authenticates CloudFront requests to the origin; it does not encrypt selected form fields at the edge.`,
    1: `Signed URLs authorize access to content; they do not encrypt payment fields so only the origin private key can decrypt them.`,
    3: `AWS Certificate Manager provisions TLS certificates; it does not perform field-level encryption of payment data.`
  };
  why[`sec-107`] = {
    0: `CloudFront and AWS WAF handle HTTP and HTTPS; they do not provide anycast entry or DDoS protection for UDP game servers.`,
    2: `Application Load Balancers operate at layer 7 for HTTP, not UDP, and WAF does not protect UDP endpoints.`,
    3: `Route 53 with Shield Standard does not provide an anycast UDP entry point with fast Regional failover and enhanced DDoS protection.`
  };
  why[`sec-108`] = {
    2: `Regional web ACLs are scoped to one Region, so a web ACL in one Region cannot protect ALBs in another Region.`,
    3: `AWS WAF inspects application-layer HTTP and HTTPS requests; it does not filter UDP traffic at the network layer.`,
    4: `AWS WAF supports IP sets as match criteria, so it can block or allow requests from specified address ranges.`
  };
  why[`sec-109`] = {
    0: `An ALB security group controls network access to the load balancer; it cannot set the minimum TLS version for CloudFront viewer connections.`,
    1: `An AWS WAF rule inspects and filters HTTP requests; it does not configure the TLS protocol version negotiated by CloudFront.`,
    2: `An ACM certificate policy governs certificate issuance and validation, not the minimum TLS version CloudFront negotiates with viewers.`
  };
  why[`sec-110`] = {
    0: `CloudTrail data events record S3 object-level API activity, not every CloudFront viewer request with paths and response codes.`,
    1: `AWS WAF logging records rule evaluations and blocked or allowed requests, not a complete access log for every viewer request.`,
    3: `VPC Flow Logs capture IP traffic metadata inside the VPC; they do not record CloudFront viewer requests or bytes served.`
  };
})();
