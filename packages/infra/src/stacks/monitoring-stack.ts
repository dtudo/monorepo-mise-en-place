import { Duration, Environment, Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { MonitoringFacade } from "cdk-monitoring-constructs";
import { APP_NAME } from "../constants/app-constants";

interface MonitoringStackProps extends StackProps {
  env: Environment;
  lambda: lambda.Function;
}

export class MonitoringStack extends Stack {
  constructor(scope: Construct, id: string, props: MonitoringStackProps) {
    super(scope, id, props);

    const monitoring = new MonitoringFacade(this, `${APP_NAME}Dashboard`, {
      alarmFactoryDefaults: {
        actionsEnabled: true,
        alarmNamePrefix: APP_NAME,
      },
    });

    monitoring.monitorLambdaFunction({
      lambdaFunction: props.lambda,
      addFaultCountAlarm: {
        Warning: {
          maxErrorCount: 1,
          evaluationPeriods: 1,
          datapointsToAlarm: 1,
          period: Duration.minutes(1),
        },
        Critical: {
          maxErrorCount: 3,
          evaluationPeriods: 1,
          datapointsToAlarm: 1,
          period: Duration.minutes(1),
        },
      },
      addThrottlesCountAlarm: {
        Warning: {
          maxErrorCount: 1,
          evaluationPeriods: 1,
          datapointsToAlarm: 1,
          period: Duration.minutes(1),
        },
      },
    });
  }
}
