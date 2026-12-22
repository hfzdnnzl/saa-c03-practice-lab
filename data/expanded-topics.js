/*
 * SAA-C03 Practice Lab — expanded taxonomy (bank v2)
 * Adds the topic groups needed for the 650-question bank.
 */
(function () {
  const data = window.SAA_DATA;

  data.topics.push(
    {
      id: "sec-incident",
      domain: "security",
      name: "Incident response & findings",
      summary: "Security Hub, Detective, Artifact, findings triage, evidence and coordinated response."
    },
    {
      id: "sec-directory",
      domain: "security",
      name: "Directory & workforce identity",
      summary: "Directory Service, SAML/OIDC federation, IAM Identity Center, Cognito and STS patterns."
    },
    {
      id: "sec-data-protection",
      domain: "security",
      name: "Data protection & privacy",
      summary: "Macie, S3 exposure controls, retention, classification and least-privilege data access."
    },
    {
      id: "sec-compliance",
      domain: "security",
      name: "Compliance & audit evidence",
      summary: "Artifact, audit evidence, shared responsibility, organization trails and control mapping."
    },
    {
      id: "res-global",
      domain: "resilience",
      name: "Multi-Region & global failover",
      summary: "Route 53 health checks/failover, Global Accelerator, CloudFront and cross-Region replication."
    },
    {
      id: "res-ops",
      domain: "resilience",
      name: "Operational resilience",
      summary: "CloudWatch, X-Ray, health events, service quotas, throttling, retries and recovery testing."
    },
    {
      id: "perf-containers",
      domain: "performance",
      name: "Containers & registries",
      summary: "ECS, EKS, Fargate, ECR, ECS Anywhere, EKS Anywhere and EKS Distro."
    },
    {
      id: "perf-serverless",
      domain: "performance",
      name: "Serverless application patterns",
      summary: "Lambda, API Gateway, event sources, concurrency, cold starts and function limits."
    },
    {
      id: "perf-observability",
      domain: "performance",
      name: "Performance observability",
      summary: "CloudWatch, X-Ray, Managed Grafana, Managed Prometheus, Health Dashboard and Compute Optimizer."
    },
    {
      id: "perf-specialty",
      domain: "performance",
      name: "Specialty & recognition services",
      summary: "ML, media, front-end and other in-scope recognition-level services."
    },
    {
      id: "perf-migration",
      domain: "performance",
      name: "Migration & transfer",
      summary: "Application Discovery, Application Migration, DMS, DataSync, Snow Family and Transfer Family."
    },
    {
      id: "cost-architecture",
      domain: "cost",
      name: "Cost-aware architecture",
      summary: "Well-Architected cost pillar, unit economics, scale-to-zero, environment sizing and chargeback."
    },
    {
      id: "cost-hybrid",
      domain: "cost",
      name: "Hybrid & transfer economics",
      summary: "Direct Connect vs VPN, Storage Gateway, DataSync vs Snow, backup retention and egress."
    }
  );

  // Keep topics grouped by domain, and preserve the existing base topics first.
  const domainOrder = data.domains.map((domain) => domain.id);
  data.topics.sort((a, b) => domainOrder.indexOf(a.domain) - domainOrder.indexOf(b.domain));

  // Broadened summaries for the expanded 650-question bank.
  const summaries = {
    "sec-vpc": "Security groups, NACLs, NAT, endpoints, peering, Transit Gateway, PrivateLink and hybrid paths.",
    "sec-edge": "WAF, Shield, CloudFront origin access, secrets, network inspection and edge protection.",
    "sec-encryption": "KMS, CloudHSM, S3 encryption options, ACM and encryption across database and volume services.",
    "sec-detection": "CloudTrail, CloudWatch, Config, GuardDuty, Inspector and Macie findings.",
    "res-compute": "Containers, serverless, Auto Scaling, infrastructure as code and operational automation.",
    "perf-compute": "EC2 families, placement, ASG, Lambda, Batch, EMR, Beanstalk, Outposts, Wavelength and VMware Cloud on AWS.",
    "perf-storage": "S3, EBS, EFS, FSx, Storage Gateway, DataSync, Snow and Transfer Family performance.",
    "perf-database": "RDS, Aurora, DynamoDB, ElastiCache, Redshift, Neptune, DocumentDB, Keyspaces, OpenSearch, DAX and RDS Proxy.",
    "perf-network": "ALB, NLB, GWLB, CloudFront, Global Accelerator, Route 53 and private/hybrid connectivity.",
    "perf-data": "Athena, EMR, Glue, Kinesis, MSK, OpenSearch, Lake Formation, Redshift, Quick, Data Pipeline and AppFlow.",
    "cost-storage": "S3 storage classes and lifecycle, EBS, EFS, FSx, snapshots, backups and transfer economics.",
    "cost-network": "NAT, endpoints, CloudFront, cross-AZ traffic, peering, Transit Gateway, Direct Connect and VPN costs."
  };
  data.topics.forEach((topic) => {
    if (summaries[topic.id]) topic.summary = summaries[topic.id];
  });

  data.meta.bankVersion = "2.1.0";
  data.meta.expansionNote = "650-question bank with per-option review notes and blueprint-sized strength windows; bank v2.1.";
})();
