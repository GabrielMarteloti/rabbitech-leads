# RabbITech Leads

Tela de cadastro e listagem de leads do sistema interno de gestão de clientes da RabbITech (Teste Técnico – Semana 2).
Feita em **React 19 + Vite + TypeScript**, consumindo a API fornecida no desafio (`rabbitech-api/`).

## Funcionalidades

- Listagem de leads paginada pelo servidor (10 por página), do mais recente para o mais antigo.
- Filtro por status (Todos, Novo, Em contato, Convertido), aplicado no servidor e voltando para a página 1 a cada troca.
- Estado de carregando sem a lista "piscar" vazia: a página anterior continua na tela, esmaecida, até a nova chegar.
- Estado de erro com botão **Tentar de novo** (a API falha de propósito em cerca de 10% das chamadas).
- Trocar o filtro ou a página várias vezes seguidas nunca deixa na tela o resultado de uma consulta anterior.
- Cadastro de lead com validação de campos obrigatórios e formato de e-mail.
- Mensagens de erro da API (ex.: e-mail já cadastrado) exibidas ao usuário; uma falha no cadastro não apaga o que foi digitado.
- Após cadastrar, a listagem volta para a página 1 e mostra o lead novo no topo.

## Prints

| Listagem paginada (com o lead recém-cadastrado no topo) | Filtro por status |
|---|---|
| ![Listagem](docs/prints/listagem.png) | ![Filtro](docs/prints/filtro.png) |

| Carregando: a página anterior continua na tela, esmaecida | Erro da API (500 proposital) com nova tentativa |
|---|---|
| ![Carregando](docs/prints/carregando.png) | ![Erro na listagem](docs/prints/erro-listagem.png) |

| Validação do formulário | Mensagem de erro da API (400), com os dados preservados |
|---|---|
| ![Validação](docs/prints/validacao.png) | ![Erro da API](docs/prints/erro-api.png) |

**Troca rápida do filtro: as requisições antigas são canceladas e só a última resposta chega à tela.**
Esta imagem foi gerada por um script de teste automatizado (Playwright), executando este mesmo código contra a API em modo lento.

![Requisições canceladas](docs/prints/requisicoes-canceladas.png)

## Requisitos

- Node.js **20.19 ou superior dentro da versão 20**, **22.13 ou superior**, ou **24 ou superior** (exigência do Vite 8 e do ESLint 10; as versões 21 e 22.0 a 22.12 não funcionam). O projeto foi desenvolvido e testado no Node 26.
- Git, para clonar o repositório.
- A API do desafio (`rabbitech-api/`), que não faz parte deste repositório.

Para conferir a versão do Node: `node -v`.

## Como executar

**1. Suba a API** (em um terminal, dentro da pasta onde a API foi extraída):

```bash
cd rabbitech-api
node src/server.js
```

A API não tem dependências, então não precisa de `npm install`. Ela sobe em `http://localhost:3001`; para conferir, abra `http://localhost:3001/health`. Deixe esse terminal aberto.

**2. Clone e rode o projeto** (em outro terminal):

```bash
git clone https://github.com/GabrielMarteloti/rabbitech-leads.git
cd rabbitech-leads
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`; se essa porta estiver ocupada, o Vite usa outra, como a 5174, e tudo continua funcionando).

**Se algo der errado:**

| Sintoma | Causa provável |
|---|---|
| A tela mostra "Não foi possível conectar à API" | A API não está rodando, ou não está na porta 3001 |
| Aparece "Falha temporária no servidor. Tente novamente." de vez em quando | É a falha proposital da API (cerca de 10% das chamadas); use **Tentar de novo** |
| `npm install` ou `npm run dev` reclama da versão do Node | Atualize o Node para uma das versões em [Requisitos](#requisitos) |
| A API não sobe e mostra `EADDRINUSE` | A porta 3001 já está em uso por outro programa |

**Outros comandos:**

| Comando | O que faz |
|---|---|
| `npm run build` | Verifica os tipos (`tsc -b`) e gera a versão de produção |
| `npm run lint` | Roda o ESLint |
| `npx tsc -b` | Só a verificação de tipos |

> O endereço da API está em `src/api/leads.ts` (`API_URL = 'http://localhost:3001'`). Se a API for iniciada em outra porta (variável `PORT`), é preciso ajustar essa constante.
>
> A tela foi feita para funcionar com a API no modo padrão, **com** as falhas. Para testar sem as falhas propositais:
> - Linux/macOS: `npm run start:estavel` (na pasta da API);
> - Windows (PowerShell): `$env:FAIL_RATE=0; node src/server.js` (o script `start:estavel` usa sintaxe de Linux/macOS e não funciona no Windows). A variável continua valendo naquele terminal; para voltar ao modo padrão, abra um terminal novo.

## Estrutura

```
src/
├── api/leads.ts                 Chamadas HTTP à API (listar e cadastrar) e tratamento do envelope { data } / { error }
├── types/lead.ts                Tipos do modelo Lead, da página de resultados e do novo lead
├── hooks/useLeads.ts            Busca da listagem: carregando, erro, nova tentativa e cancelamento de respostas antigas
├── utils/validarLead.ts         Validação do formulário (função pura)
├── components/
│   ├── FormularioLead.tsx       Formulário de cadastro
│   ├── FiltroStatus.tsx         Select de status
│   ├── TabelaLeads.tsx          Tabela de leads
│   ├── Paginacao.tsx            Botões Anterior / Próxima e totais
│   └── MensagemErro.tsx         Mensagem de erro com botão "Tentar de novo"
├── App.tsx                      Junta os componentes e guarda página e filtro
└── index.css                    Estilos (CSS puro)
```

## Decisões técnicas

**Sem bibliotecas além da stack definida.** As únicas dependências de execução são `react` e `react-dom`. As requisições usam o `fetch` nativo, e o cancelamento usa `AbortController`. Bibliotecas como Axios ou React Query resolveriam parte do problema, mas a especificação não pede e o `fetch` atende a todos os requisitos com um código que dá para explicar linha por linha.

**Camada de API isolada (`src/api/leads.ts`).** Os componentes nunca chamam `fetch` diretamente. A função `requisitar` abre o envelope da API: devolve `data` em caso de sucesso e, em caso de `error`, lança um `ApiError` com o status HTTP, o código e a **mensagem enviada pelo servidor**. É assim que a mensagem do erro 400 chega à tela. Falha de conexão (API desligada) vira uma mensagem própria. Os parâmetros da URL são montados com `URLSearchParams`, que codifica o status `Em contato` (com espaço) e omite o `status` quando o filtro é "Todos".

**Respostas atrasadas não sobrescrevem as recentes (`src/hooks/useLeads.ts`).** Cada busca tem seu próprio `AbortController`. Quando a página, o filtro ou a tentativa mudam, a função de limpeza do `useEffect` cancela a requisição anterior (aparece como *canceled* na aba Network). Além disso, antes de atualizar o estado, o código confere `signal.aborted`, então uma resposta que chegue depois do cancelamento é ignorada.

**Carregando sem a lista piscar.** O hook guarda separadamente os últimos dados que deram certo e qual foi a última busca concluída. Cada busca tem uma chave (`página | status | tentativa`); se a chave atual ainda não foi concluída, a tela está carregando. Os dados antigos não são apagados no início de uma nova busca: a tabela fica esmaecida até a nova página chegar. Em caso de erro, a tabela antiga é escondida, para não exibir dados de outra consulta como se fossem da atual.

**Por que o `carregando` é calculado em vez de usar `setCarregando(true)` no efeito.** O ESLint do projeto (`eslint-plugin-react-hooks`) inclui a regra `react-hooks/set-state-in-effect`, que reprova alterar estado de forma síncrona dentro de um `useEffect`, porque isso causa renderizações extras. Calcular o estado a partir da chave atende à regra.

**Filtro volta para a página 1.** A página atual pode não existir no novo filtro (ex.: "Convertido" tem só uma página). Mudar o status e a página na mesma função faz o React agrupar as duas atualizações, gerando uma única busca.

**Validação em duas camadas.**
- No formulário, antes de enviar: campos obrigatórios e formato de e-mail. A expressão regular do e-mail é a mesma usada pela API, para o formulário não aceitar algo que o servidor recusaria.
- Na API: regras que só o servidor conhece, como e-mail já cadastrado. A mensagem devolvida é exibida no formulário.

**O formulário só é limpo quando o cadastro dá certo.** Os campos são controlados pelo estado do React; em caso de erro (400, 500 ou API fora do ar), só a mensagem muda. O botão fica desabilitado durante o envio, para evitar cadastro duplicado por clique duplo. Tentar de novo após um 500 é seguro: na API, a falha proposital acontece antes de gravar o lead.

**Tipagem.** O projeto não usa `any`. Os erros capturados são tratados como `unknown` e verificados com `instanceof Error`. Os valores vindos dos `<select>` são convertidos para os tipos `StatusLead` e `Origem` com `find` na lista de valores válidos, em vez de forçar o tipo com `as`.

**Estilização.** CSS puro em um único arquivo (`index.css`), suficiente para o tamanho da tela.

## Como testei

Testes manuais no navegador, com a API no modo padrão (os números abaixo são os da API recém-iniciada; cadastrar leads altera os totais):

- Listagem: 42 leads em 5 páginas; botões desabilitados na primeira e na última página.
- Filtro: Novo (18), Em contato (19), Convertido (5); a partir da página 3, ao trocar o filtro, a tela volta para a página 1.
- Corrida: com a API lenta, troca rápida de filtros; a tela termina sempre no último filtro escolhido e as requisições anteriores aparecem como canceladas (ver print acima).
- Erros: falha proposital (500) e API desligada mostram a mensagem e o botão "Tentar de novo".
- Cadastro: envio vazio, e-mail inválido, e-mail duplicado (mensagem da API), API desligada (dados preservados) e cadastro com sucesso (lead novo no topo, total atualizado).

## Limitações e próximos passos

- Não há testes automatizados no repositório; os testes foram manuais. O script usado para gerar a print das requisições canceladas não faz parte do projeto.
- O endereço da API está fixo no código; poderia vir de uma variável de ambiente (`VITE_API_URL`).
- O telefone é validado só como obrigatório, sem máscara nem formato.
- Os leads cadastrados ficam na memória da API e somem quando ela é reiniciada (comportamento da API fornecida).

## Uso de IA

**Ferramentas:** Claude (Anthropic), em chat. O código foi colocado e executado no VSCode.

**Em quais partes:** usei o Claude como guia durante todo o projeto. Ele me ajudou a entender o contrato da API a partir do README dela, a organizar o trabalho em etapas (uma por commit) e gerou o código de cada etapa junto com a explicação de cada trecho. Também me ajudou a resolver problemas de ambiente e erros que apareceram no caminho, como a instalação do Node, o terminal aberto na pasta errada e um estilo que não estava sendo aplicado. Eu colei o código no VSCode, testei cada etapa no navegador com a API e fiz os commits. As prints da seção "Prints" foram tiradas por mim, exceto a das requisições canceladas, que foi gerada pelo Claude com um script de teste automatizado rodando o mesmo código.

Esse tipo de projeto (criação de telas e consumo de API no front-end) não é a área que eu mais gosto, então tive um pouco mais de dificuldade do que teria em outros tipos de trabalho, mas nada que atrapalhasse demais o desenvolvimento.

**Exemplo de sugestão corrigida:** a primeira versão do hook de listagem, sugerida pelo Claude, ligava o "carregando" com `setCarregando(true)` dentro do `useEffect`. O ESLint do projeto reprovou esse código pela regra `react-hooks/set-state-in-effect`, porque alterar estado dentro do efeito causa renderizações extras. A solução foi trocar para um estado calculado a partir de uma chave da consulta, que é a versão que está no projeto.
