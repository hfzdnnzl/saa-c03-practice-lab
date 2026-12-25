# Cloud sign-in and history sync

This folder contains both the static hosting stack and the AWS backend for the
SAA-C03 Practice Lab.

```text
Browser
  ├─ Cognito Hosted UI (authorization code + PKCE)
  └─ API Gateway HTTP API ── Cognito JWT authorizer
       └─ Lambda ── DynamoDB (per-user attempts)
```

The frontend lives in S3 behind CloudFront. The backend adds a private,
per-user cloud copy of attempt history; the browser keeps a local cache for
offline use.

## Deployment permissions

Do not attach `AdministratorAccess`. Create the deployment IAM user with the
project-scoped policy in `cloud/deployer-policy.json` instead.

1. IAM → Policies → **Create policy** → **JSON**.
2. Paste the contents of `cloud/deployer-policy.json`.
3. Name it `saa-c03-lab-deployer-policy` and create it.
4. Attach it to the `saa-c03-lab-deploy` IAM user.
5. Enable MFA for that user. Create an access key only if you deploy from a
   local CLI; CloudShell does not need one.

This policy limits the deployer to the services used by this project:
CloudFormation, S3, CloudFront, Cognito, API Gateway, Lambda and DynamoDB. IAM
actions are limited to project role names (`saa-c03-practice-lab-*`), and
`PassRole` is limited to Lambda. It still deliberately allows CloudFormation to
create the Lambda execution role, so keep the user dedicated to this lab and
enable MFA.

The resource prefixes assume the documented stack names:
`saa-c03-practice-lab-site` for hosting and `saa-c03-practice-lab` for the
backend. If you choose different stack names, update the role and bucket ARN
prefixes in the policy first.

For stricter separation of duties, a CloudFormation service role can be used so
the deployer user does not hold resource-create permissions at all. The
project-scoped policy is the easiest safe starting point for this practice lab.

## 1. Deploy the static site

Skip this step if you already have an S3 bucket and CloudFront distribution.
Otherwise run:

```bash
aws cloudformation deploy \
  --stack-name saa-c03-practice-lab-site \
  --template-file cloud/site-template.yaml \
  --region ap-southeast-1
```

Then read the hosting outputs:

```bash
aws cloudformation describe-stacks \
  --stack-name saa-c03-practice-lab-site \
  --region ap-southeast-1 \
  --query "Stacks[0].Outputs" \
  --output table
```

You need `SiteBucketName`, `DistributionId` and `SiteUrl`. The site is private
behind CloudFront; do not enable public S3 access or S3 static website hosting.
`SiteUrl` ends with `/`, for example `https://dxxxxxxxx.cloudfront.net/`.

For a custom domain, add the alternate domain name and ACM certificate to the
distribution after the stack is created, then add that origin to the backend
stack parameters in the next step.

## 2. Deploy the backend

Deploy `template.yaml` with CloudFormation. Pass the exact URL where the app
will be opened and the browser origins that will call the API:

```bash
aws cloudformation deploy \
  --stack-name saa-c03-practice-lab \
  --template-file cloud/template.yaml \
  --capabilities CAPABILITY_IAM \
  --region ap-southeast-1 \
  --parameter-overrides \
    CallbackUrls="https://YOUR_CLOUDFRONT_DOMAIN/,http://localhost:8765/" \
    CorsOrigins="https://YOUR_CLOUDFRONT_DOMAIN,http://localhost:8765"
```

Requirements and notes:

- `CallbackUrls` must contain the exact app URL, including any path. The app
  uses the site root (`window.location.origin + "/"`), so register the root URL.
  CloudFront's default root object must be `index.html`.
- `CorsOrigins` must contain the origin only: no trailing path and no trailing
  slash. Add the custom domain here too if you use one.
- AWS requires HTTPS for every callback URL except `localhost`.
- If you use a custom domain, deploy with both the CloudFront origin and the
  custom-domain origin. Re-deploy the stack after adding a new domain.
- The stack creates a globally unique Cognito domain using the AWS account ID:
  `saa-c03-lab-<account-id>.auth.<region>.amazoncognito.com`.
- Cognito's default email sender is limited. Configure an SES identity/domain
  for a public production application.

The backend stack creates:

- a Cognito user pool with email sign-up/sign-in;
- a public app client using the authorization-code flow with PKCE and no
  client secret;
- a DynamoDB table keyed by `userId` + `attemptId`;
- a Lambda function with table-level IAM permissions;
- an API Gateway HTTP API protected by a Cognito JWT authorizer.

## 3. Write the frontend config

From the app folder, run:

```bash
./cloud/write-frontend-config.sh saa-c03-practice-lab ap-southeast-1
```

This reads the CloudFormation outputs and writes `data/cloud-config.js`. You can
also copy the stack outputs manually. The generated config contains only public
values (region, user pool ID, app client ID, hosted-UI domain and API URL).
Never put a client secret in this static app.

Re-deploy the static site after this file changes.

## 4. Deploy the static app

Upload the app files to S3 and invalidate CloudFront. Do not exclude `data/`
and make sure the new `data/cloud-config.js` is included. After the GitHub
Actions pipeline below is set up, a push to `main` does this automatically.

```bash
aws s3 sync . "s3://YOUR_BUCKET" --delete \
  --exclude ".DS_Store" --exclude "*.md" --exclude "*.zip" \
  --exclude "cloud/*"

aws s3 cp index.html "s3://YOUR_BUCKET/index.html" \
  --content-type "text/html; charset=utf-8" --cache-control "no-cache"

aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 5. Automatic deployment from GitHub

`.github/workflows/deploy.yml` runs on every push to `main` (and can be run
manually with `workflow_dispatch`). It uses GitHub OIDC to assume
`saa-c03-practice-lab-github-deploy`, syncs the static app to S3, sets the
no-cache header on `index.html`, and creates a CloudFront invalidation. No AWS
access keys are stored in GitHub.

One-time setup for a new account or fork:

1. Deploy `cloud/github-actions-role.yaml`. Creating the GitHub OIDC provider
   needs `iam:CreateOpenIDConnectProvider`; the day-to-day deployment user is
   intentionally not given that permission. Run this step from an identity that
   has it (or temporarily attach `cloud/github-actions-bootstrap-policy.json` to
   the deployment user, then remove it afterwards):

```bash
aws cloudformation deploy \
  --stack-name saa-c03-practice-lab-github-role \
  --template-file cloud/github-actions-role.yaml \
  --capabilities CAPABILITY_NAMED_IAM \
  --region ap-southeast-1
```

   If the AWS account already has the GitHub OIDC provider, pass
   `OIDCProviderArn=arn:aws:iam::<account-id>:oidc-provider/token.actions.githubusercontent.com`
   to `--parameter-overrides` so CloudFormation uses it instead of creating one.

   GitHub includes immutable numeric owner and repository IDs in the OIDC `sub`
   claim. The template accepts them as `GitHubOwnerId` and `GitHubRepoId` and
   trusts both the ID-based and legacy subject forms for the configured branch.
   The defaults in this repository are the current IDs for
   `hfzdnnzl/saa-c03-practice-lab`; update both if you fork or transfer the repo.

2. Copy the role ARN and set the four GitHub repository variables:

```bash
ROLE_ARN=$(aws cloudformation describe-stacks \
  --stack-name saa-c03-practice-lab-github-role \
  --region ap-southeast-1 \
  --query "Stacks[0].Outputs[?OutputKey=='GitHubDeployRoleArn'].OutputValue | [0]" \
  --output text)

gh variable set AWS_REGION --body ap-southeast-1 --repo hfzdnnzl/saa-c03-practice-lab
gh variable set SITE_BUCKET --body saa-c03-practice-lab-site-sitebucket-2p6e1xh1wmuy --repo hfzdnnzl/saa-c03-practice-lab
gh variable set CLOUDFRONT_DISTRIBUTION_ID --body E2EP0DN013N77 --repo hfzdnnzl/saa-c03-practice-lab
gh variable set AWS_DEPLOY_ROLE_ARN --body "$ROLE_ARN" --repo hfzdnnzl/saa-c03-practice-lab
```

3. Push to `main`. The workflow is skipped until `AWS_DEPLOY_ROLE_ARN` is set.
   Then it runs automatically. The workflow also accepts `workflow_dispatch`.

The deployment role is trusted only for
`repo:hfzdnnzl/saa-c03-practice-lab:ref:refs/heads/main` and can only list/read
the site bucket, update its objects, and invalidate the one CloudFront
distribution. IAM OIDC provider handling is account-level; avoid giving the
day-to-day deployment user permission to change identity providers.

### If GitHub OIDC token validation fails

If the workflow reports `Could not assume role with OIDC: The web identity token
provided could not be validated`, check the account's GitHub OIDC provider. It
must exist and its Client ID list must include `sts.amazonaws.com`:

```bash
PROVIDER_ARN=arn:aws:iam::<account-id>:oidc-provider/token.actions.githubusercontent.com
aws iam get-open-id-connect-provider \
  --open-id-connect-provider-arn "$PROVIDER_ARN" \
  --query '{ClientIDList:ClientIDList,ThumbprintList:ThumbprintList}'
```

If it does not exist, create it:

```bash
aws iam create-open-id-connect-provider \
  --url https://token.actions.githubusercontent.com \
  --client-id-list sts.amazonaws.com \
  --thumbprint-list 6938fd4d98bab03faadb97b34396831e3780aea1
```

If it exists but is missing the AWS STS client ID:

```bash
aws iam add-client-id-to-open-id-connect-provider \
  --open-id-connect-provider-arn "$PROVIDER_ARN" \
  --client-id sts.amazonaws.com
```

These are account-level IAM actions; use an administrator/root identity (or
temporarily attach `cloud/github-actions-bootstrap-policy.json` and remove it
afterward). Then re-run the workflow.

If the token validates but AWS returns `Not authorized to perform
sts:AssumeRoleWithWebIdentity`, compare the role's `sub` condition with the
token. GitHub now includes owner/repo IDs in the subject, for example
`repo:owner@owner-id/repo@repo-id:ref:refs/heads/main`; make sure
`GitHubOwnerId` and `GitHubRepoId` match.

## 6. Use it

- Click **Sign in** in the top bar. Cognito Hosted UI handles sign-in, sign-up,
  password recovery and email verification.
- After sign-in, the app merges cloud history with the local cache for that
  account and uploads local-only attempts.
- Guest mode still works. If guest attempts existed before sign-in, the app
  offers to move them into the account. It also offers a **Move guest attempts**
  button in Data.
- Clearing history while signed in clears both the local account cache and the
  cloud history.
- Signing in on another browser downloads the same cloud history.

## Troubleshooting a failed site deployment

If a stack ends in `ROLLBACK_COMPLETE`, CloudFormation cannot update it in place.
Delete the failed stack and deploy it again after fixing the template:

```bash
aws cloudformation delete-stack --stack-name saa-c03-practice-lab-site --region ap-southeast-1
aws cloudformation wait stack-delete-complete --stack-name saa-c03-practice-lab-site --region ap-southeast-1
aws cloudformation deploy --stack-name saa-c03-practice-lab-site --template-file cloud/site-template.yaml --region ap-southeast-1
```

The original `site-template.yaml` used an unsupported CloudFront `Arn` attribute
for the OAC bucket policy. The current template builds the ARN from the
distribution ID instead.

## Local development

Use any HTTP server, including Python's static server:

```bash
python3 -m http.server 8765
```

Use `http://localhost:8765/` as the callback URL and
`http://localhost:8765` as the CORS origin, then run the app through that URL.
Sign-in requires a secure context (`https://` or `localhost`).

## Security notes

- The app uses Amazon Cognito's OAuth authorization-code flow with PKCE.
- API Gateway validates Cognito access tokens; Lambda derives the user ID from
  the JWT `sub` claim and only reads/writes that user's DynamoDB partition.
- Access, ID and refresh tokens are stored in browser `localStorage` so the
  session survives a refresh. This is common for a self-contained static SPA,
  but a production app with higher XSS exposure should use an httpOnly-cookie
  session and a server-side token exchange.
- The Cognito app client has no client secret, and CORS is limited to the
  origins passed to the stack.
- The template uses Cognito's default email sender. Configure SES for
  production sign-up volume.

## Clean up

```bash
aws cloudformation delete-stack --stack-name saa-c03-practice-lab --region ap-southeast-1
```

The user pool, API, Lambda, IAM role and DynamoDB table are removed with the
stack.

If you created the optional hosting stack and want to remove it too, empty the
S3 bucket first because the bucket is versioned, then delete the stack. Also
delete the GitHub Actions role stack if you no longer need automatic deploys:

```bash
aws cloudformation delete-stack --stack-name saa-c03-practice-lab-github-role --region ap-southeast-1
```


```bash
aws s3 rm "s3://YOUR_BUCKET" --recursive
aws cloudformation delete-stack --stack-name saa-c03-practice-lab-site --region ap-southeast-1
```
