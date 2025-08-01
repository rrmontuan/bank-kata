import { UseCase } from "./Usecase";

export type CreateAccountParams = {
  holder: string
}

export type CreateAccountResult = {
  id: string
}

export class CreateAccount implements UseCase<CreateAccountParams, CreateAccountResult> {
  async execute(params: CreateAccountParams): Promise<CreateAccountResult> {
    return { id: '123' }
  }
}
