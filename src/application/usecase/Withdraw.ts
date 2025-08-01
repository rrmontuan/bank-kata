import { UseCase } from "./Usecase";

export type WithdrawParams = {
  accountId: string
  amount: number
}

export class Withdraw implements UseCase<WithdrawParams> {
  async execute(params: WithdrawParams): Promise<void> {}
}
