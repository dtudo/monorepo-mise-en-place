import { Environment, Stage, StageProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import { ServiceStack } from "../stacks/service-stack";
import { APP_NAME } from "../constants/app-constants";
import { MonitoringStack } from "../stacks/monitoring-stack";

interface AppStageProps extends StageProps {
  env: Environment;
}

export class AppStage extends Stage {
  constructor(scope: Construct, id: string, props: AppStageProps) {
    super(scope, id, props);

    const { env } = props;

    const serviceStack = new ServiceStack(this, `${APP_NAME}ServiceStack`, {
      stackName: `${APP_NAME}-ServiceStack`,
      env: env,
    });

    new MonitoringStack(this, `${APP_NAME}MonitoringStack`, {
      stackName: `${APP_NAME}-MonitoringStack`,
      env: env,
      lambda: serviceStack.lambda,
    });
  }
}
