#!/usr/bin/env node
const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('Informe o tipo (feature/hotfix/bugfix): ', tipo => {
  rl.question('Informe o squad: ', squad => {
    rl.question('Informe o JIRA ID: ', jira => {
      rl.question('Informe a descrição: ', desc => {
        const branch = `${tipo}/${squad}-${jira}-${desc.replace(/\s+/g, '-')}`;
        console.log(`Branch sugerida: ${branch}`);
        rl.close();
      });
    });
  });
});
