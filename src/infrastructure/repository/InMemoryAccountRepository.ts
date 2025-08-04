import { AccountRepository } from "../../application/repository/AccountRepository";
import { Account } from "../../domain/entity/Account";

export class InMemoryAccountRepository implements AccountRepository {
  private accounts: Account[] = []

  async save(account: Account): Promise<void> {
    this.accounts.push(account)
  }

  async findById(id: string): Promise<Account | null> {
    return this.accounts.find(account => account.getId() === id) || null
  }
}
