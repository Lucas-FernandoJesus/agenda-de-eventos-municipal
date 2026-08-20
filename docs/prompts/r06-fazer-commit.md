## Prompt R06 — FAZER COMMIT

~~~text
FAZER COMMIT

Esta chamada constitui autorização explícita para preparar o checkpoint, criar o commit e fazer push exclusivamente para `origin/main`. Não espere uma segunda autorização.

1. Leia os critérios de aceitação e o estado atual em `docs/PROGRESS.md`;
2. Confirme que a branch atual é `main`, que ela acompanha `origin/main` e que o remoto esperado está configurado. Se não estiver, pare sem trocar branch nem alterar o remoto;
3. Inspecione `git status`, o diff completo e os arquivos não rastreados;
4. Preserve e exclua do commit qualquer alteração não relacionada;
5. Execute `npm run check:context`, typecheck, lint, testes, build e outras verificações existentes que forem aplicáveis. Se alguma falhar, não faça commit nem push;
6. Confirme que não há segredos, arquivos `.env` reais, logs, artefatos ou credenciais indevidas;
7. Se houver banco ou ingestão, revise RLS, autorização, proveniência, idempotência e dados sensíveis aplicáveis;
8. Atualize `docs/PROGRESS.md` com um checkpoint fiel, inclusive se a entrega estiver parcial, registrando concluído, pendências, verificações e próximo passo;
9. Adicione ao índice do Git somente os arquivos intencionais e confirme o diff staged;
10. Crie uma mensagem curta em português no formato `tipo(escopo): descrição`;
11. Faça o commit normalmente. Não use `--no-verify`, `--amend` ou comandos destrutivos;
12. Faça `git push origin main`. Nunca use `--force` ou `--force-with-lease` nesta rotina;
13. Confirme que `main` e `origin/main` estão sincronizadas, informe hash curto, mensagem e `git status` final;
14. Se o push falhar, preserve o commit local, informe o erro e pare sem reescrever o histórico.
~~~
