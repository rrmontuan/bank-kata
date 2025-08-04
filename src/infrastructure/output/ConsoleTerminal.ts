import { Console } from "../../application/output/Console";

export class ConsoleTerminal implements Console {
  printLine(line: string): void {
    console.log(line)
  }
}