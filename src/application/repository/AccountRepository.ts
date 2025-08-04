import { Account } from "../../domain/entity/Account"

export interface AccountRepository {
  save(account: Account): Promise<void>
  findById(id: string): Promise<Account | null>
}
