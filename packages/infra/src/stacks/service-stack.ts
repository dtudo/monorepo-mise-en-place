import { Duration, Environment, Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import { APP_NAME } from "../constants/app-constants";
import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { ManagedPolicy, Role, ServicePrincipal } from "aws-cdk-lib/aws-iam";
import path from "path";

interface ServiceStackProps extends StackProps {
  env: Environment;
}

export class ServiceStack extends Stack {
  public readonly lambda: Function;

  constructor(scope: Construct, id: string, props: ServiceStackProps) {
    super(scope, id, props);

    const lambdaRole = new Role(this, `${APP_NAME}LambdaRole`, {
      roleName: `${APP_NAME}LambdaRole`,
      assumedBy: new ServicePrincipal("lambda.amazonaws.com"),
      managedPolicies: [
        ManagedPolicy.fromAwsManagedPolicyName("service-role/AWSLambdaBasicExecutionRole"),
      ],
    });

    this.lambda = new Function(this, `${APP_NAME}Lambda`, {
      functionName: `${APP_NAME}Lambda`,
      runtime: Runtime.NODEJS_22_X,
      handler: "index.handler",
      code: Code.fromAsset(path.dirname(require.resolve("@monorepo-mise-en-place/lambda"))),
      timeout: Duration.seconds(5),
      role: lambdaRole,
    });
  }
}
