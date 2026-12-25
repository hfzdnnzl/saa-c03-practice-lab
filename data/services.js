/*
 * SAA-C03 Practice Lab — per-question service/guidance labels and service
 * strength taxonomy. Every question has exactly one primary service id.
 */
(function () {
  const data = window.SAA_DATA;
  data.services = [
  {
    "id": "ec2",
    "name": "Amazon EC2",
    "category": "Compute"
  },
  {
    "id": "ec2-auto-scaling",
    "name": "Amazon EC2 Auto Scaling",
    "category": "Compute"
  },
  {
    "id": "aws-batch",
    "name": "AWS Batch",
    "category": "Compute"
  },
  {
    "id": "elastic-beanstalk",
    "name": "AWS Elastic Beanstalk",
    "category": "Compute"
  },
  {
    "id": "aws-local-zones",
    "name": "AWS Local Zones",
    "category": "Compute"
  },
  {
    "id": "aws-outposts",
    "name": "AWS Outposts",
    "category": "Compute"
  },
  {
    "id": "serverless-application-repository",
    "name": "AWS Serverless Application Repository",
    "category": "Compute"
  },
  {
    "id": "aws-wavelength",
    "name": "AWS Wavelength",
    "category": "Compute"
  },
  {
    "id": "vmware-cloud-on-aws",
    "name": "VMware Cloud on AWS",
    "category": "Compute"
  },
  {
    "id": "ecr",
    "name": "Amazon ECR",
    "category": "Containers"
  },
  {
    "id": "ecs",
    "name": "Amazon ECS",
    "category": "Containers"
  },
  {
    "id": "ecs-anywhere",
    "name": "Amazon ECS Anywhere",
    "category": "Containers"
  },
  {
    "id": "eks",
    "name": "Amazon EKS",
    "category": "Containers"
  },
  {
    "id": "eks-distro",
    "name": "Amazon EKS Distro",
    "category": "Containers"
  },
  {
    "id": "fargate",
    "name": "AWS Fargate",
    "category": "Containers"
  },
  {
    "id": "lambda",
    "name": "AWS Lambda",
    "category": "Serverless"
  },
  {
    "id": "ebs",
    "name": "Amazon EBS",
    "category": "Storage"
  },
  {
    "id": "efs",
    "name": "Amazon EFS",
    "category": "Storage"
  },
  {
    "id": "fsx",
    "name": "Amazon FSx",
    "category": "Storage"
  },
  {
    "id": "s3",
    "name": "Amazon S3",
    "category": "Storage"
  },
  {
    "id": "backup",
    "name": "AWS Backup",
    "category": "Storage"
  },
  {
    "id": "storage-gateway",
    "name": "AWS Storage Gateway",
    "category": "Storage"
  },
  {
    "id": "aurora",
    "name": "Amazon Aurora",
    "category": "Database"
  },
  {
    "id": "documentdb",
    "name": "Amazon DocumentDB",
    "category": "Database"
  },
  {
    "id": "dynamodb",
    "name": "Amazon DynamoDB",
    "category": "Database"
  },
  {
    "id": "dax",
    "name": "Amazon DynamoDB Accelerator (DAX)",
    "category": "Database"
  },
  {
    "id": "elasticache",
    "name": "Amazon ElastiCache",
    "category": "Database"
  },
  {
    "id": "neptune",
    "name": "Amazon Neptune",
    "category": "Database"
  },
  {
    "id": "opensearch",
    "name": "Amazon OpenSearch Service",
    "category": "Database"
  },
  {
    "id": "rds",
    "name": "Amazon RDS",
    "category": "Database"
  },
  {
    "id": "rds-proxy",
    "name": "Amazon RDS Proxy",
    "category": "Database"
  },
  {
    "id": "redshift",
    "name": "Amazon Redshift",
    "category": "Database"
  },
  {
    "id": "api-gateway",
    "name": "Amazon API Gateway",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "cloudfront",
    "name": "Amazon CloudFront",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "route-53",
    "name": "Amazon Route 53",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "vpc",
    "name": "Amazon VPC",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "client-vpn",
    "name": "AWS Client VPN",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "cloud-map",
    "name": "AWS Cloud Map",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "direct-connect",
    "name": "AWS Direct Connect",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "global-accelerator",
    "name": "AWS Global Accelerator",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "privatelink",
    "name": "AWS PrivateLink",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "site-to-site-vpn",
    "name": "AWS Site-to-Site VPN",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "transit-gateway",
    "name": "AWS Transit Gateway",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "elastic-load-balancing",
    "name": "Elastic Load Balancing",
    "category": "Networking & Content Delivery"
  },
  {
    "id": "cognito",
    "name": "Amazon Cognito",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "detective",
    "name": "Amazon Detective",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "guardduty",
    "name": "Amazon GuardDuty",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "inspector",
    "name": "Amazon Inspector",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "macie",
    "name": "Amazon Macie",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "artifact",
    "name": "AWS Artifact",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "audit-manager",
    "name": "AWS Audit Manager",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "acm",
    "name": "AWS Certificate Manager",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "cloudhsm",
    "name": "AWS CloudHSM",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "cloudtrail",
    "name": "AWS CloudTrail",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "config",
    "name": "AWS Config",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "control-tower",
    "name": "AWS Control Tower",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "directory-service",
    "name": "AWS Directory Service",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "firewall-manager",
    "name": "AWS Firewall Manager",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "iam-identity-center",
    "name": "AWS IAM Identity Center",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "iam-roles-anywhere",
    "name": "AWS IAM Roles Anywhere",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "iam",
    "name": "AWS Identity and Access Management (IAM)",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "kms",
    "name": "AWS Key Management Service (KMS)",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "network-firewall",
    "name": "AWS Network Firewall",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "organizations",
    "name": "AWS Organizations",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "ram",
    "name": "AWS Resource Access Manager",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "secrets-manager",
    "name": "AWS Secrets Manager",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "security-hub",
    "name": "AWS Security Hub",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "service-catalog",
    "name": "AWS Service Catalog",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "shield",
    "name": "AWS Shield",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "waf",
    "name": "AWS WAF",
    "category": "Security, Identity & Compliance"
  },
  {
    "id": "cloudwatch",
    "name": "Amazon CloudWatch",
    "category": "Management & Governance"
  },
  {
    "id": "managed-prometheus",
    "name": "Amazon Managed Service for Prometheus",
    "category": "Management & Governance"
  },
  {
    "id": "cloudformation",
    "name": "AWS CloudFormation",
    "category": "Management & Governance"
  },
  {
    "id": "compute-optimizer",
    "name": "AWS Compute Optimizer",
    "category": "Management & Governance"
  },
  {
    "id": "health-dashboard",
    "name": "AWS Health Dashboard",
    "category": "Management & Governance"
  },
  {
    "id": "license-manager",
    "name": "AWS License Manager",
    "category": "Management & Governance"
  },
  {
    "id": "proton",
    "name": "AWS Proton",
    "category": "Management & Governance"
  },
  {
    "id": "resilience-hub",
    "name": "AWS Resilience Hub",
    "category": "Management & Governance"
  },
  {
    "id": "service-quotas",
    "name": "AWS Service Quotas",
    "category": "Management & Governance"
  },
  {
    "id": "systems-manager",
    "name": "AWS Systems Manager",
    "category": "Management & Governance"
  },
  {
    "id": "trusted-advisor",
    "name": "AWS Trusted Advisor",
    "category": "Management & Governance"
  },
  {
    "id": "well-architected-tool",
    "name": "AWS Well-Architected Tool",
    "category": "Management & Governance"
  },
  {
    "id": "xray",
    "name": "AWS X-Ray",
    "category": "Management & Governance"
  },
  {
    "id": "appflow",
    "name": "Amazon AppFlow",
    "category": "Application Integration"
  },
  {
    "id": "eventbridge",
    "name": "Amazon EventBridge",
    "category": "Application Integration"
  },
  {
    "id": "mq",
    "name": "Amazon MQ",
    "category": "Application Integration"
  },
  {
    "id": "sns",
    "name": "Amazon SNS",
    "category": "Application Integration"
  },
  {
    "id": "sqs",
    "name": "Amazon SQS",
    "category": "Application Integration"
  },
  {
    "id": "step-functions",
    "name": "AWS Step Functions",
    "category": "Application Integration"
  },
  {
    "id": "athena",
    "name": "Amazon Athena",
    "category": "Analytics"
  },
  {
    "id": "firehose",
    "name": "Amazon Data Firehose",
    "category": "Analytics"
  },
  {
    "id": "emr",
    "name": "Amazon EMR",
    "category": "Analytics"
  },
  {
    "id": "kinesis-data-streams",
    "name": "Amazon Kinesis Data Streams",
    "category": "Analytics"
  },
  {
    "id": "msk",
    "name": "Amazon MSK",
    "category": "Analytics"
  },
  {
    "id": "quick",
    "name": "Amazon Quick",
    "category": "Analytics"
  },
  {
    "id": "data-exchange",
    "name": "AWS Data Exchange",
    "category": "Analytics"
  },
  {
    "id": "data-pipeline",
    "name": "AWS Data Pipeline",
    "category": "Analytics"
  },
  {
    "id": "glue",
    "name": "AWS Glue",
    "category": "Analytics"
  },
  {
    "id": "lake-formation",
    "name": "AWS Lake Formation",
    "category": "Analytics"
  },
  {
    "id": "comprehend",
    "name": "Amazon Comprehend",
    "category": "Machine Learning"
  },
  {
    "id": "lex",
    "name": "Amazon Lex",
    "category": "Machine Learning"
  },
  {
    "id": "polly",
    "name": "Amazon Polly",
    "category": "Machine Learning"
  },
  {
    "id": "rekognition",
    "name": "Amazon Rekognition",
    "category": "Machine Learning"
  },
  {
    "id": "sagemaker-ai",
    "name": "Amazon SageMaker AI",
    "category": "Machine Learning"
  },
  {
    "id": "textract",
    "name": "Amazon Textract",
    "category": "Machine Learning"
  },
  {
    "id": "transcribe",
    "name": "Amazon Transcribe",
    "category": "Machine Learning"
  },
  {
    "id": "translate",
    "name": "Amazon Translate",
    "category": "Machine Learning"
  },
  {
    "id": "kinesis-video-streams",
    "name": "Amazon Kinesis Video Streams",
    "category": "Media"
  },
  {
    "id": "amplify",
    "name": "AWS Amplify",
    "category": "Front-End Web & Mobile"
  },
  {
    "id": "device-farm",
    "name": "AWS Device Farm",
    "category": "Front-End Web & Mobile"
  },
  {
    "id": "application-discovery-service",
    "name": "AWS Application Discovery Service",
    "category": "Migration & Transfer"
  },
  {
    "id": "application-migration-service",
    "name": "AWS Application Migration Service",
    "category": "Migration & Transfer"
  },
  {
    "id": "dms",
    "name": "AWS Database Migration Service",
    "category": "Migration & Transfer"
  },
  {
    "id": "datasync",
    "name": "AWS DataSync",
    "category": "Migration & Transfer"
  },
  {
    "id": "elastic-disaster-recovery",
    "name": "AWS Elastic Disaster Recovery",
    "category": "Migration & Transfer"
  },
  {
    "id": "snow-family",
    "name": "AWS Snow Family",
    "category": "Migration & Transfer"
  },
  {
    "id": "transfer-family",
    "name": "AWS Transfer Family",
    "category": "Migration & Transfer"
  },
  {
    "id": "billing-and-cost-management",
    "name": "AWS Billing and Cost Management",
    "category": "Cost Management"
  },
  {
    "id": "budgets",
    "name": "AWS Budgets",
    "category": "Cost Management"
  },
  {
    "id": "cost-and-usage-report",
    "name": "AWS Cost and Usage Report",
    "category": "Cost Management"
  },
  {
    "id": "cost-anomaly-detection",
    "name": "AWS Cost Anomaly Detection",
    "category": "Cost Management"
  },
  {
    "id": "cost-explorer",
    "name": "AWS Cost Explorer",
    "category": "Cost Management"
  },
  {
    "id": "savings-plans",
    "name": "AWS Savings Plans",
    "category": "Cost Management"
  },
  {
    "id": "architecture-best-practices",
    "name": "Architecture best practices",
    "category": "Architecture Guidance"
  }
];
  data.serviceCategories = ["Compute", "Containers", "Serverless", "Storage", "Database", "Networking & Content Delivery", "Security, Identity & Compliance", "Management & Governance", "Application Integration", "Analytics", "Machine Learning", "Media", "Front-End Web & Mobile", "Migration & Transfer", "Cost Management", "Architecture Guidance"];
  data.questionServices = {
  "sec-01": "iam",
  "sec-02": "iam-identity-center",
  "sec-03": "cognito",
  "sec-04": "iam",
  "sec-05": "iam",
  "sec-06": "organizations",
  "sec-07": "control-tower",
  "sec-08": "service-catalog",
  "sec-09": "ram",
  "sec-10": "vpc",
  "sec-11": "vpc",
  "sec-12": "vpc",
  "sec-13": "transit-gateway",
  "sec-14": "privatelink",
  "sec-15": "waf",
  "sec-16": "cloudfront",
  "sec-17": "secrets-manager",
  "sec-18": "network-firewall",
  "sec-19": "cloudhsm",
  "sec-20": "kms",
  "sec-21": "acm",
  "sec-22": "cloudtrail",
  "sec-23": "guardduty",
  "sec-24": "inspector",
  "sec-25": "macie",
  "sec-26": "config",
  "res-01": "ec2-auto-scaling",
  "res-02": "elastic-load-balancing",
  "res-03": "elasticache",
  "res-04": "rds",
  "res-05": "rds",
  "res-06": "elastic-disaster-recovery",
  "res-07": "elastic-disaster-recovery",
  "res-08": "elastic-disaster-recovery",
  "res-09": "s3",
  "res-10": "s3",
  "res-11": "sqs",
  "res-12": "sns",
  "res-13": "eventbridge",
  "res-14": "step-functions",
  "res-15": "sqs",
  "res-16": "elasticache",
  "res-17": "elasticache",
  "res-18": "rds-proxy",
  "res-19": "cloudfront",
  "res-20": "fargate",
  "res-21": "eks",
  "res-22": "fargate",
  "res-23": "ec2-auto-scaling",
  "res-24": "cloudformation",
  "perf-01": "efs",
  "perf-02": "fsx",
  "perf-03": "fsx",
  "perf-04": "ebs",
  "perf-05": "s3",
  "perf-06": "ec2",
  "perf-07": "lambda",
  "perf-08": "emr",
  "perf-09": "aws-batch",
  "perf-10": "ec2-auto-scaling",
  "perf-11": "rds",
  "perf-12": "aurora",
  "perf-13": "dynamodb",
  "perf-14": "dax",
  "perf-15": "redshift",
  "perf-16": "aurora",
  "perf-17": "elastic-load-balancing",
  "perf-18": "elastic-load-balancing",
  "perf-19": "cloudfront",
  "perf-20": "global-accelerator",
  "perf-21": "cloudfront",
  "perf-22": "athena",
  "perf-23": "glue",
  "perf-24": "kinesis-data-streams",
  "perf-25": "firehose",
  "perf-26": "quick",
  "cost-01": "cost-explorer",
  "cost-02": "budgets",
  "cost-03": "cost-and-usage-report",
  "cost-04": "billing-and-cost-management",
  "cost-05": "billing-and-cost-management",
  "cost-06": "savings-plans",
  "cost-07": "ec2",
  "cost-08": "ec2",
  "cost-09": "savings-plans",
  "cost-10": "savings-plans",
  "cost-11": "s3",
  "cost-12": "s3",
  "cost-13": "s3",
  "cost-14": "s3",
  "cost-15": "ebs",
  "cost-16": "dynamodb",
  "cost-17": "rds",
  "cost-18": "dynamodb",
  "cost-19": "redshift",
  "cost-20": "vpc",
  "cost-21": "cloudfront",
  "cost-22": "vpc",
  "cost-23": "direct-connect",
  "cost-24": "vpc",
  "sec-27": "iam",
  "sec-28": "iam",
  "sec-29": "iam",
  "sec-30": "iam",
  "sec-31": "iam",
  "sec-32": "s3",
  "sec-33": "s3",
  "sec-34": "iam",
  "sec-35": "iam",
  "sec-36": "iam",
  "sec-37": "iam",
  "sec-38": "iam",
  "sec-39": "cognito",
  "sec-40": "iam",
  "sec-41": "iam",
  "sec-42": "ec2",
  "sec-43": "lambda",
  "sec-44": "iam",
  "sec-45": "iam-roles-anywhere",
  "sec-46": "iam",
  "sec-47": "s3",
  "sec-48": "iam",
  "sec-49": "iam",
  "sec-50": "organizations",
  "sec-51": "cloudformation",
  "sec-52": "guardduty",
  "sec-53": "organizations",
  "sec-54": "config",
  "sec-55": "service-catalog",
  "sec-56": "organizations",
  "sec-57": "backup",
  "sec-58": "organizations",
  "sec-59": "service-catalog",
  "sec-60": "organizations",
  "sec-61": "organizations",
  "sec-62": "config",
  "sec-63": "organizations",
  "sec-64": "control-tower",
  "sec-65": "control-tower",
  "sec-66": "organizations",
  "sec-67": "organizations",
  "sec-68": "vpc",
  "sec-69": "vpc",
  "sec-70": "vpc",
  "sec-71": "vpc",
  "sec-72": "vpc",
  "sec-73": "route-53",
  "sec-74": "vpc",
  "sec-75": "vpc",
  "sec-76": "network-firewall",
  "sec-77": "transit-gateway",
  "sec-78": "site-to-site-vpn",
  "sec-79": "vpc",
  "sec-80": "vpc",
  "sec-81": "vpc",
  "sec-82": "vpc",
  "sec-83": "elastic-load-balancing",
  "sec-84": "vpc",
  "sec-85": "client-vpn",
  "sec-86": "vpc",
  "sec-87": "vpc",
  "sec-88": "direct-connect",
  "sec-89": "site-to-site-vpn",
  "sec-90": "vpc",
  "sec-91": "vpc",
  "sec-92": "privatelink",
  "sec-93": "waf",
  "sec-94": "waf",
  "sec-95": "shield",
  "sec-96": "api-gateway",
  "sec-97": "cloudfront",
  "sec-98": "route-53",
  "sec-99": "route-53",
  "sec-100": "firewall-manager",
  "sec-101": "api-gateway",
  "sec-102": "cloudfront",
  "sec-103": "cloudfront",
  "sec-104": "cloudfront",
  "sec-105": "waf",
  "sec-106": "cloudfront",
  "sec-107": "global-accelerator",
  "sec-108": "waf",
  "sec-109": "cloudfront",
  "sec-110": "cloudfront",
  "sec-111": "kms",
  "sec-112": "kms",
  "sec-113": "kms",
  "sec-114": "s3",
  "sec-115": "kms",
  "sec-116": "kms",
  "sec-117": "kms",
  "sec-118": "ebs",
  "sec-119": "s3",
  "sec-120": "rds",
  "sec-121": "acm",
  "sec-122": "acm",
  "sec-123": "kms",
  "sec-124": "kms",
  "sec-125": "kms",
  "sec-126": "kms",
  "sec-127": "s3",
  "sec-128": "cloudtrail",
  "sec-129": "cloudtrail",
  "sec-130": "cloudtrail",
  "sec-131": "cloudtrail",
  "sec-132": "guardduty",
  "sec-133": "guardduty",
  "sec-134": "guardduty",
  "sec-135": "inspector",
  "sec-136": "config",
  "sec-137": "config",
  "sec-138": "vpc",
  "sec-139": "iam",
  "sec-140": "cloudtrail",
  "sec-141": "config",
  "sec-142": "macie",
  "sec-143": "security-hub",
  "sec-144": "security-hub",
  "sec-145": "security-hub",
  "sec-146": "security-hub",
  "sec-147": "security-hub",
  "sec-148": "detective",
  "sec-149": "ec2",
  "sec-150": "iam",
  "sec-151": "systems-manager",
  "sec-152": "artifact",
  "sec-153": "eventbridge",
  "sec-154": "eventbridge",
  "sec-155": "directory-service",
  "sec-156": "directory-service",
  "sec-157": "directory-service",
  "sec-158": "iam-identity-center",
  "sec-159": "iam-identity-center",
  "sec-160": "iam",
  "sec-161": "iam",
  "sec-162": "cognito",
  "sec-163": "cognito",
  "sec-164": "cognito",
  "sec-165": "iam-identity-center",
  "sec-166": "directory-service",
  "sec-167": "iam",
  "sec-168": "iam-identity-center",
  "sec-169": "directory-service",
  "sec-170": "macie",
  "sec-171": "macie",
  "sec-172": "macie",
  "sec-173": "s3",
  "sec-174": "s3",
  "sec-175": "s3",
  "sec-176": "s3",
  "sec-177": "s3",
  "sec-178": "s3",
  "sec-179": "backup",
  "sec-180": "s3",
  "sec-181": "s3",
  "sec-182": "s3",
  "sec-183": "s3",
  "sec-184": "s3",
  "sec-185": "macie",
  "sec-186": "artifact",
  "sec-187": "artifact",
  "sec-188": "rds",
  "sec-189": "security-hub",
  "sec-190": "config",
  "sec-191": "audit-manager",
  "sec-192": "backup",
  "sec-193": "cloudtrail",
  "sec-194": "ec2",
  "sec-195": "artifact",
  "res-25": "vpc",
  "res-26": "aurora",
  "res-27": "vpc",
  "res-28": "ec2-auto-scaling",
  "res-29": "elastic-load-balancing",
  "res-30": "elastic-load-balancing",
  "res-31": "elastic-load-balancing",
  "res-32": "ec2-auto-scaling",
  "res-33": "ec2-auto-scaling",
  "res-34": "ecs",
  "res-35": "ec2-auto-scaling",
  "res-36": "ec2-auto-scaling",
  "res-37": "ec2",
  "res-38": "ec2",
  "res-39": "dynamodb",
  "res-40": "elastic-load-balancing",
  "res-41": "elasticache",
  "res-42": "efs",
  "res-43": "elastic-load-balancing",
  "res-44": "elastic-load-balancing",
  "res-45": "ec2-auto-scaling",
  "res-46": "rds",
  "res-47": "rds-proxy",
  "res-48": "backup",
  "res-49": "rds",
  "res-50": "backup",
  "res-51": "backup",
  "res-52": "elastic-disaster-recovery",
  "res-53": "kms",
  "res-54": "s3",
  "res-55": "dynamodb",
  "res-56": "backup",
  "res-57": "s3",
  "res-58": "rds",
  "res-59": "aurora",
  "res-60": "ecr",
  "res-61": "ebs",
  "res-62": "ebs",
  "res-63": "backup",
  "res-64": "backup",
  "res-65": "backup",
  "res-66": "s3",
  "res-67": "backup",
  "res-68": "kms",
  "res-69": "backup",
  "res-70": "redshift",
  "res-71": "sqs",
  "res-72": "sqs",
  "res-73": "sqs",
  "res-74": "sns",
  "res-75": "sns",
  "res-76": "sns",
  "res-77": "eventbridge",
  "res-78": "eventbridge",
  "res-79": "step-functions",
  "res-80": "step-functions",
  "res-81": "step-functions",
  "res-82": "mq",
  "res-83": "msk",
  "res-84": "kinesis-data-streams",
  "res-85": "firehose",
  "res-86": "kinesis-data-streams",
  "res-87": "sqs",
  "res-88": "sqs",
  "res-89": "eventbridge",
  "res-90": "sqs",
  "res-91": "elasticache",
  "res-92": "elasticache",
  "res-93": "elasticache",
  "res-94": "elasticache",
  "res-95": "dax",
  "res-96": "api-gateway",
  "res-97": "cloudfront",
  "res-98": "cloudfront",
  "res-99": "cloudfront",
  "res-100": "api-gateway",
  "res-101": "elasticache",
  "res-102": "elasticache",
  "res-103": "elasticache",
  "res-104": "cloudfront",
  "res-105": "cloudfront",
  "res-106": "cloudfront",
  "res-107": "lambda",
  "res-108": "lambda",
  "res-109": "sqs",
  "res-110": "aws-batch",
  "res-111": "ecs",
  "res-112": "ecs",
  "res-113": "fargate",
  "res-114": "eks",
  "res-115": "eks",
  "res-116": "lambda",
  "res-117": "cloudformation",
  "res-118": "cloudformation",
  "res-119": "ec2-auto-scaling",
  "res-120": "lambda",
  "res-121": "systems-manager",
  "res-122": "systems-manager",
  "res-123": "ecs",
  "res-124": "systems-manager",
  "res-125": "ecs",
  "res-126": "route-53",
  "res-127": "route-53",
  "res-128": "route-53",
  "res-129": "route-53",
  "res-130": "global-accelerator",
  "res-131": "global-accelerator",
  "res-132": "cloudfront",
  "res-133": "dynamodb",
  "res-134": "aurora",
  "res-135": "elasticache",
  "res-136": "route-53",
  "res-137": "route-53",
  "res-138": "route-53",
  "res-139": "global-accelerator",
  "res-140": "global-accelerator",
  "res-141": "global-accelerator",
  "res-142": "acm",
  "res-143": "cloudfront",
  "res-144": "route-53",
  "res-145": "dynamodb",
  "res-146": "efs",
  "res-147": "s3",
  "res-148": "cloudwatch",
  "res-149": "xray",
  "res-150": "cloudwatch",
  "res-151": "cloudwatch",
  "res-152": "architecture-best-practices",
  "res-153": "health-dashboard",
  "res-154": "health-dashboard",
  "res-155": "service-quotas",
  "res-156": "cloudwatch",
  "res-157": "architecture-best-practices",
  "res-158": "cloudwatch",
  "res-159": "cloudwatch",
  "res-160": "xray",
  "res-161": "health-dashboard",
  "res-162": "service-quotas",
  "res-163": "architecture-best-practices",
  "res-164": "resilience-hub",
  "res-165": "ecs",
  "res-166": "cloudwatch",
  "res-167": "cloudwatch",
  "res-168": "systems-manager",
  "res-169": "architecture-best-practices",
  "perf-27": "ebs",
  "perf-28": "ebs",
  "perf-29": "ebs",
  "perf-30": "efs",
  "perf-31": "fsx",
  "perf-32": "fsx",
  "perf-33": "s3",
  "perf-34": "ebs",
  "perf-35": "storage-gateway",
  "perf-36": "storage-gateway",
  "perf-37": "s3",
  "perf-38": "ebs",
  "perf-39": "efs",
  "perf-40": "ec2",
  "perf-41": "ec2",
  "perf-42": "ec2",
  "perf-43": "ec2-auto-scaling",
  "perf-44": "aws-local-zones",
  "perf-45": "ec2",
  "perf-46": "ec2",
  "perf-47": "elastic-beanstalk",
  "perf-48": "aws-outposts",
  "perf-49": "aws-wavelength",
  "perf-50": "vmware-cloud-on-aws",
  "perf-51": "ec2-auto-scaling",
  "perf-52": "ec2",
  "perf-53": "aurora",
  "perf-54": "aurora",
  "perf-55": "dynamodb",
  "perf-56": "dynamodb",
  "perf-57": "elasticache",
  "perf-58": "redshift",
  "perf-59": "opensearch",
  "perf-60": "neptune",
  "perf-61": "rds",
  "perf-62": "redshift",
  "perf-63": "dynamodb",
  "perf-64": "aurora",
  "perf-65": "rds",
  "perf-66": "dynamodb",
  "perf-67": "documentdb",
  "perf-68": "redshift",
  "perf-69": "elastic-load-balancing",
  "perf-70": "route-53",
  "perf-71": "direct-connect",
  "perf-72": "transit-gateway",
  "perf-73": "vpc",
  "perf-74": "cloudfront",
  "perf-75": "privatelink",
  "perf-76": "transit-gateway",
  "perf-77": "cloudfront",
  "perf-78": "route-53",
  "perf-79": "vpc",
  "perf-80": "elastic-load-balancing",
  "perf-81": "cloudfront",
  "perf-82": "athena",
  "perf-83": "kinesis-data-streams",
  "perf-84": "firehose",
  "perf-85": "msk",
  "perf-86": "lake-formation",
  "perf-87": "data-pipeline",
  "perf-88": "appflow",
  "perf-89": "data-exchange",
  "perf-90": "emr",
  "perf-91": "athena",
  "perf-92": "glue",
  "perf-93": "quick",
  "perf-94": "kinesis-data-streams",
  "perf-95": "athena",
  "perf-96": "kinesis-data-streams",
  "perf-97": "fargate",
  "perf-98": "eks",
  "perf-99": "ecr",
  "perf-100": "cloud-map",
  "perf-101": "ecs",
  "perf-102": "ecs",
  "perf-103": "eks",
  "perf-104": "eks-distro",
  "perf-105": "fargate",
  "perf-106": "ecr",
  "perf-107": "ecr",
  "perf-108": "ecs-anywhere",
  "perf-109": "lambda",
  "perf-110": "api-gateway",
  "perf-111": "step-functions",
  "perf-112": "lambda",
  "perf-113": "lambda",
  "perf-114": "lambda",
  "perf-115": "api-gateway",
  "perf-116": "api-gateway",
  "perf-117": "lambda",
  "perf-118": "api-gateway",
  "perf-119": "lambda",
  "perf-120": "serverless-application-repository",
  "perf-121": "xray",
  "perf-122": "cloudwatch",
  "perf-123": "cloudwatch",
  "perf-124": "health-dashboard",
  "perf-125": "cloudwatch",
  "perf-126": "cloudwatch",
  "perf-127": "cloudwatch",
  "perf-128": "managed-prometheus",
  "perf-129": "rekognition",
  "perf-130": "textract",
  "perf-131": "comprehend",
  "perf-132": "transcribe",
  "perf-133": "translate",
  "perf-134": "polly",
  "perf-135": "lex",
  "perf-136": "sagemaker-ai",
  "perf-137": "kinesis-video-streams",
  "perf-138": "amplify",
  "perf-139": "device-farm",
  "perf-140": "proton",
  "perf-141": "license-manager",
  "perf-142": "well-architected-tool",
  "perf-143": "transcribe",
  "perf-144": "textract",
  "perf-145": "application-discovery-service",
  "perf-146": "application-discovery-service",
  "perf-147": "application-migration-service",
  "perf-148": "datasync",
  "perf-149": "dms",
  "perf-150": "datasync",
  "perf-151": "snow-family",
  "perf-152": "transfer-family",
  "perf-153": "datasync",
  "perf-154": "snow-family",
  "perf-155": "snow-family",
  "perf-156": "application-migration-service",
  "cost-25": "billing-and-cost-management",
  "cost-26": "cost-explorer",
  "cost-27": "billing-and-cost-management",
  "cost-28": "cost-anomaly-detection",
  "cost-29": "billing-and-cost-management",
  "cost-30": "budgets",
  "cost-31": "budgets",
  "cost-32": "cost-explorer",
  "cost-33": "organizations",
  "cost-34": "trusted-advisor",
  "cost-35": "config",
  "cost-36": "cost-explorer",
  "cost-37": "cost-and-usage-report",
  "cost-38": "cost-anomaly-detection",
  "cost-39": "config",
  "cost-40": "savings-plans",
  "cost-41": "ec2",
  "cost-42": "ec2",
  "cost-43": "ec2",
  "cost-44": "ec2",
  "cost-45": "compute-optimizer",
  "cost-46": "fargate",
  "cost-47": "compute-optimizer",
  "cost-48": "ec2",
  "cost-49": "ec2",
  "cost-50": "savings-plans",
  "cost-51": "ec2",
  "cost-52": "aws-batch",
  "cost-53": "savings-plans",
  "cost-54": "savings-plans",
  "cost-55": "savings-plans",
  "cost-56": "ec2",
  "cost-57": "ec2",
  "cost-58": "savings-plans",
  "cost-59": "s3",
  "cost-60": "s3",
  "cost-61": "s3",
  "cost-62": "s3",
  "cost-63": "ebs",
  "cost-64": "ebs",
  "cost-65": "s3",
  "cost-66": "s3",
  "cost-67": "efs",
  "cost-68": "ec2",
  "cost-69": "s3",
  "cost-70": "ebs",
  "cost-71": "fsx",
  "cost-72": "efs",
  "cost-73": "ebs",
  "cost-74": "s3",
  "cost-75": "ebs",
  "cost-76": "dynamodb",
  "cost-77": "dynamodb",
  "cost-78": "dynamodb",
  "cost-79": "aurora",
  "cost-80": "redshift",
  "cost-81": "redshift",
  "cost-82": "rds",
  "cost-83": "rds",
  "cost-84": "elasticache",
  "cost-85": "aurora",
  "cost-86": "rds",
  "cost-87": "dynamodb",
  "cost-88": "vpc",
  "cost-89": "vpc",
  "cost-90": "vpc",
  "cost-91": "s3",
  "cost-92": "cloudfront",
  "cost-93": "cloudfront",
  "cost-94": "s3",
  "cost-95": "transit-gateway",
  "cost-96": "vpc",
  "cost-97": "cloudfront",
  "cost-98": "vpc",
  "cost-99": "vpc",
  "cost-100": "vpc",
  "cost-101": "vpc",
  "cost-102": "vpc",
  "cost-103": "vpc",
  "cost-104": "vpc",
  "cost-105": "billing-and-cost-management",
  "cost-106": "well-architected-tool",
  "cost-107": "cloudformation",
  "cost-108": "ec2",
  "cost-109": "lambda",
  "cost-110": "sqs",
  "cost-111": "billing-and-cost-management",
  "cost-112": "organizations",
  "cost-113": "ec2-auto-scaling",
  "cost-114": "cloudfront",
  "cost-115": "lambda",
  "cost-116": "billing-and-cost-management",
  "cost-117": "athena",
  "cost-118": "billing-and-cost-management",
  "cost-119": "site-to-site-vpn",
  "cost-120": "direct-connect",
  "cost-121": "storage-gateway",
  "cost-122": "storage-gateway",
  "cost-123": "storage-gateway",
  "cost-124": "datasync",
  "cost-125": "snow-family",
  "cost-126": "backup",
  "cost-127": "backup",
  "cost-128": "site-to-site-vpn",
  "cost-129": "direct-connect",
  "cost-130": "snow-family"
};

  const known = new Map(data.services.map((service) => [service.id, service]));
  for (const question of data.questions) {
    const serviceId = data.questionServices[question.id];
    if (!serviceId || !known.has(serviceId)) {
      throw new Error(`Missing service label for ${question.id}`);
    }
    question.service = serviceId;
  }
})();
