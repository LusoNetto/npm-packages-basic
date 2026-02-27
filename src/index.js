import chalk from "chalk";
import logSymbols from "log-symbols";

console.log(chalk.bgBlue("Testet funcionando"));
console.log(logSymbols.success, chalk.green.bold("Servidor iniciado"));
console.log(logSymbols.error, chalk.red.bold("Falha ao iniciar o servidor"));
