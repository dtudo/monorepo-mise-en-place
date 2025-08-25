import { Account } from "../enums/account";
import { Region } from "../enums/region";
import { Stage } from "../enums/stage";

export interface StageProps {
  stageName: Stage;
  region: Region;
  accountId: Account;
}
