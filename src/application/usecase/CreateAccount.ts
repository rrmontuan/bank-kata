import { Account } from "../../domain/entity/Account";
import { AccountRepository } from "../repository/AccountRepository";
import { UseCase } from "./Usecase";

export type CreateAccountParams = {
  holder: string
}

export type CreateAccountResult = {
  id: string
}

export class CreateAccount implements UseCase<CreateAccountParams, CreateAccountResult> {
  constructor(private readonly accountRepository: AccountRepository) {}

  async execute(params: CreateAccountParams): Promise<CreateAccountResult> {
    const account = Account.create(params.holder)

    await this.accountRepository.save(account)

    return { id: account.getId() }
  }
}
