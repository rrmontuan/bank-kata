import { UseCase } from "./Usecase";

export type PrintStatementParams = {
  accountId: string
}

export class PrintStatement implements UseCase<PrintStatementParams> {
  async execute(params: PrintStatementParams): Promise<void> {}
}
