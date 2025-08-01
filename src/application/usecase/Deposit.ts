import { UseCase } from "./Usecase";

export type DepositParams = {
  accountId: string
  amount: number
}

export class Deposit implements UseCase<DepositParams> {
  async execute(params: DepositParams): Promise<void> {}
}
