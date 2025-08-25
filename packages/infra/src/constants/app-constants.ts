import { Account } from "../enums/account";
import { Region } from "../enums/region";
import { Stage } from "../enums/stage";
import { StageProps } from "../types/stage-props";

export const APP_NAME = "MonorepoLinterWrapper";

export const STAGES: StageProps[] = [
  {
    stageName: Stage.BETA,
    region: Region.US_EAST_1,
    accountId: Account.BETA,
  },
  {
    stageName: Stage.GAMMA,
    region: Region.US_EAST_1,
    accountId: Account.GAMMA,
  },
  {
    stageName: Stage.PROD,
    region: Region.US_EAST_1,
    accountId: Account.PROD,
  },
];
