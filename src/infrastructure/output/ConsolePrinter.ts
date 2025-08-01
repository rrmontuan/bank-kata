import { Printer } from "../../application/output/Printer";

export class ConsolePrinter implements Printer {
  printStatement(statement: string): void {
    throw new Error('Not implemented')
  }
}