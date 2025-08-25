import { App } from "aws-cdk-lib";
import { STAGES } from "./constants/app-constants";
import { AppStage } from "./stages/app-stage";

const app = new App();

for (const stage of STAGES) {
  const { stageName, region, accountId } = stage;

  new AppStage(app, stageName, {
    env: {
      account: accountId,
      region: region,
    },
    stageName: stageName,
  });
}
