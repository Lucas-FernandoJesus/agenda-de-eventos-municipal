# Preparação do ambiente local no Windows

Este é o roteiro único para continuar o projeto em outro computador Windows, inclusive no computador de casa. A preparação abaixo usa somente o Supabase local: ela não cria, liga, altera nem publica nada no projeto Supabase remoto.

## Antes de trocar de computador

Um clone novo recebe apenas o que já estiver no repositório remoto. Arquivos modificados apenas neste computador não aparecem em casa.

Neste computador, a sequência pendente é:

1. reiniciar o Windows para concluir a ativação do WSL e da Plataforma de Máquina Virtual;
2. abrir o Docker Desktop e aguardar o engine ficar disponível;
3. executar a validação local do banco descrita na seção [Validar o Supabase local](#validar-o-supabase-local);
4. repetir as verificações do frontend;
5. atualizar o checkpoint fiel em `docs/PROGRESS.md`;
6. revisar `git status` e `git diff`;
7. usar a chamada `FAZER COMMIT`, que constitui autorização explícita para revisar, criar o commit e fazer push somente para `origin/main`.

Antes do commit e do push, clonar `main` em casa ainda recuperará somente o Prompt 05. Não use `--no-verify` para contornar o hook de checkpoint.

## Pré-requisitos no computador de casa

Instale:

- [Git for Windows](https://git-scm.com/download/win);
- [Node.js](https://nodejs.org/) `22.22.0` ou mais recente — de preferência uma versão LTS;
- [Docker Desktop para Windows](https://docs.docker.com/desktop/setup/install/windows-install/), usando o backend WSL 2.

O Node `22.22.0` é o mínimo exigido pela versão atual do React Router. Não é necessário instalar a Supabase CLI globalmente: `npm ci` instalará no projeto a versão fixada no `package-lock.json`.

Para uso pessoal ou educacional, o Docker Desktop normalmente não exige assinatura paga; confirme os critérios vigentes na [página oficial de assinatura](https://www.docker.com/pricing/faq/).

### Preparar Windows, WSL 2 e Docker

1. Confirme no Gerenciador de Tarefas, em **Desempenho > CPU**, que **Virtualização** aparece como habilitada. Se estiver desabilitada, ela precisa ser ativada no BIOS/UEFI.
2. Instale o Docker Desktop com a opção de WSL 2.
3. Se o instalador informar que o WSL está ausente ou desatualizado, abra o PowerShell como administrador e execute:

   ```powershell
   wsl --install --no-distribution
   wsl --update
   ```

4. Reinicie o Windows quando solicitado.
5. Abra o Docker Desktop e aguarde a indicação de que o engine está em execução.

Confirme o ambiente em um terminal novo:

```powershell
git --version
node --version
npm --version
wsl --version
docker version
```

`docker version` deve mostrar tanto o cliente quanto o servidor. Se mostrar apenas o cliente, o engine ainda não está pronto.

## Obter o projeto

Em um clone novo:

```powershell
git clone https://github.com/Lucas-FernandoJesus/agenda-de-eventos-municipal.git
cd agenda-de-eventos-municipal
npm ci
npm run setup:hooks
```

`npm ci` respeita exatamente o lockfile e é a opção reprodutível para um clone limpo. O comando de hooks deve ser executado uma vez em cada clone.

Se o projeto já estiver clonado, primeiro confirme que não há trabalho local que possa ser sobrescrito:

```powershell
git status
git pull --ff-only
npm ci
npm run setup:hooks
```

Não prossiga com o `pull` se `git status` mostrar alterações que você ainda precisa preservar.

## Validar o Supabase local

Mantenha o Docker Desktop aberto e execute, na raiz do projeto:

```powershell
npm run supabase:start
npm run supabase:db:reset
npm run supabase:test:db
```

Resultado esperado nesta etapa:

- o ambiente local inicia sem ligação com o remoto;
- o reset aplica `supabase/migrations/20260820000100_create_categories.sql` em um banco limpo;
- os 19 testes pgTAP de categorias passam.

Na primeira execução, a CLI baixa imagens do Docker; isso pode levar alguns minutos e requer internet e espaço em disco. A saída também pode mostrar chaves exclusivas do ambiente local. Não copie essas chaves para o Git, para o frontend ou para mensagens públicas.

## Verificar frontend e build

Execute todas as verificações disponíveis:

```powershell
npm run check:context
npm run typecheck
npm run lint
npm run test
npm run build
```

Depois, inicie a aplicação:

```powershell
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`, e confira pelo menos o catálogo, eventos realizados, um detalhe válido, um detalhe inexistente e a página 404.

O frontend ainda usa dados fictícios locais. Portanto, não é necessário criar `.env.local` nesta etapa. O arquivo `.env.example` contém apenas os nomes das futuras variáveis públicas.

## Encerrar o ambiente

Interrompa o Vite com `Ctrl+C` e pare os containers locais:

```powershell
npm run supabase:stop
```

## Comandos que não devem ser usados nesta etapa

Não execute:

- `npm run supabase:init`, porque `supabase/config.toml` já existe;
- `supabase login`;
- `supabase link`;
- `supabase db push`;
- comandos com `--linked`;
- qualquer comando que use `service role key` no frontend.

A ligação e qualquer alteração do projeto Supabase remoto exigem uma atividade separada e autorização explícita.

## Solução rápida de problemas

- **Docker não é reconhecido após a instalação:** reinicie o Windows e abra um terminal novo.
- **Docker mostra somente o cliente:** abra o Docker Desktop e aguarde o engine.
- **WSL ou Plataforma de Máquina Virtual pendente:** conclua a atualização e reinicie; habilitar o recurso sem reiniciar não basta.
- **Virtualização desabilitada:** ative-a no BIOS/UEFI antes de tentar iniciar o engine.
- **Porta ocupada:** feche outra instância local do Supabase ou o serviço que esteja usando as portas configuradas em `supabase/config.toml`; não altere as portas sem registrar a decisão.
- **Teste do banco falha:** preserve toda a saída, pare o ambiente com `npm run supabase:stop` e registre o erro em `docs/PROGRESS.md` antes de alterar migrações.

## Critério de ambiente pronto

O computador de casa está preparado quando:

- o commit mais recente com o Prompt 06 já existe no remoto;
- `npm ci` termina sem alterar o lockfile;
- os hooks estão ativados;
- o orçamento de contexto passa;
- Docker e WSL 2 estão disponíveis;
- o reset local conclui;
- os 19 testes pgTAP passam;
- typecheck, lint, os testes do frontend e o build passam.
