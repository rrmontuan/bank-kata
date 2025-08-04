import { Printer } from "../../application/output/Printer";

export class ConsolePrinter implements Printer {
  printLine(line: string): void {
    console.log(line)
  }
}