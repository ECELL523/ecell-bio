SITE ECELL + PAINEL ADMINISTRATIVO
==================================

Arquivos:
  index.html        → o site (link da bio)
  admin.html        → o painel (seusite.vercel.app/admin.html)
  config.js         → onde você cola os dados do Supabase
  dados-padrao.js   → dados iniciais (usados até o painel ser salvo a 1ª vez)
  setup.sql         → cria a tabela no Supabase

PASSO A PASSO (uma vez só, ~10 minutos)
---------------------------------------
1) Crie uma conta grátis em https://supabase.com e clique em "New project".
   Dê o nome "ecell", crie uma senha do banco e escolha a região "South America (São Paulo)".

2) No projeto: menu "SQL Editor" → "New query" → cole o conteúdo de setup.sql → "Run".

3) Crie o login do painel:
   Menu "Authentication" → "Users" → "Add user" → "Create new user"
   → coloque o e-mail e a senha de quem vai administrar → marque "Auto Confirm User".
   (Pode criar mais de um usuário, um para cada pessoa.)

4) Bloqueie cadastros de estranhos:
   "Authentication" → "Sign In / Providers" → desligue "Allow new users to sign up".

5) Pegue as chaves: "Project Settings" → "API"
   copie "Project URL" e a chave "anon public" e cole em config.js:
       url: "https://xxxx.supabase.co",
       anonKey: "eyJ...."

6) Suba a pasta inteira na Vercel (pode substituir o projeto app-bio-ecell).

7) Abra seusite.vercel.app/admin.html, entre com o e-mail/senha do passo 3
   e clique em SALVAR uma vez para enviar os dados atuais ao banco.

USO NO DIA A DIA
----------------
- Abra /admin.html → clique na unidade → altere nomes/números → SALVAR.
- Número sempre com 55 + DDD + número. Ex.: 5565999990000
- O botão 💬 ao lado de cada número abre o WhatsApp para testar.
- "+ Adicionar vendedor / número" cria um contato novo.
- ↑ ↓ mudam a ordem; ✕ apaga (clique 2 vezes para confirmar).
- "+ Nova unidade / botão" cria um botão novo na tela inicial.
- O site atualiza na hora para todos os clientes. Não precisa mexer na Vercel de novo.
