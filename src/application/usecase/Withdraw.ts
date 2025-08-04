import { Transaction } from "../../domain/entity/Transaction";
import { AccountRepository } from "../repository/AccountRepository";
import { TransactionRepository } from "../repository/TransactionRepository";
import { UseCase } from "./Usecase";

export type WithdrawParams = {
  accountId: string
  amount: number
}

export class Withdraw implements UseCase<WithdrawParams> {
  constructor(private accountRepository: AccountRepository, private transactionRepository: TransactionRepository) {}

  async execute(params: WithdrawParams): Promise<void> {
    const account = await this.accountRepository.findById(params.accountId)

    if(!account) {
      throw new Error('Account not found')
    }

    const transaction = new Transaction(account.getId(), -params.amount, new Date())

    this.transactionRepository.save(transaction)
  }
}
