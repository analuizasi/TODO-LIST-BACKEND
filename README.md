Markdown# Todo List Backend — API RESTful

![Status do Projeto](https://img.shields.io/badge/Status-Em_Desenvolvimento-yellow)
![Python](https://img.shields.io/badge/Python-3.10%2B-blue?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110%2B-009688?logo=fastapi&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0%2B-red?logo=sqlalchemy&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)
![Instituição](https://img.shields.io/badge/SENAC%20Minas-UC03-orange)

---

## 1. Sumário

1. [Visão Geral do Projeto](#2-visão-geral-do-projeto)
2. [Objetivos Acadêmicos (UC03)](#3-objetivos-acadêmicos-uc03)
3. [Arquitetura e Fluxo de Funcionamento](#4-arquitetura-e-fluxo-de-funcionamento)
4. [Tecnologias Utilizadas](#5-tecnologias-utilizadas)
5. [Estrutura de Diretórios](#6-estrutura-de-diretórios)
6. [Guia de Instalação e Execução Passo a Passo](#7-guia-de-instalação-e-execução-passo-a-passo)
7. [Variáveis de Ambiente (.env)](#8-variáveis-de-ambiente-env)
8. [Documentação Interativa (Swagger UI / ReDoc)](#9-documentação-interativa-swagger-ui--redoc)
9. [Especificação das Rotas Disponíveis](#10-especificação-das-rotas-disponíveis)
10. [Segurança e Criptografia de Senhas](#11-segurança-e-criptografia-de-senhas)
11. [Padrões de Resposta e Códigos HTTP](#12-padrões-de-resposta-e-códigos-http)
12. [Boas Práticas de Versionamento (Git)](#13-boas-práticas-de-versionamento-git)
13. [Roadmap de Evolução](#14-roadmap-de-evolução)
14. [Observações Importantes e Autoria](#15-observações-importantes-e-autoria)

---

## 2. Visão Geral do Projeto

O **Todo List Backend** é uma API de gerenciamento de tarefas e usuários em desenvolvimento, construída com **Python** e **FastAPI**. O sistema foi projetado seguindo os princípios arquiteturais **REST**, fornecendo endpoints estruturados, validação automática de dados de entrada e persistência relacional local.

O projeto centraliza a lógica de negócios no servidor, garantindo que informações sensíveis (como senhas de usuários) sejam tratadas com algoritmos criptográficos seguros antes de serem armazenadas no banco de dados.

---

## 3. Objetivos Acadêmicos (UC03)

Desenvolvido como parte prática da **Unidade Curricular 03 (UC03)** no **SENAC Minas**, este repositório demonstra a aplicação real de conceitos essenciais da engenharia de software back-end:

- **Desenvolvimento de APIs Modernas:** Criação de rotas assíncronas e tipadas utilizando o ecossistema FastAPI.
- **Modelagem e Persistência de Dados:** Mapeamento Objeto-Relacional (ORM) com SQLAlchemy integrado ao banco SQLite.
- **Validação de Contratos:** Garantia de integridade dos payloads JSON recebidos e enviados através de schemas Pydantic.
- **Segurança da Informação:** Implementação de hashing seguro de senhas com `bcrypt` e proteção de credenciais via variáveis de ambiente.
- **Isolamento de Ambiente e Controle de Versão:** Uso de ambientes virtuais (`venv`) e fluxo organizado de commits com Git e GitHub.

---

## 4. Arquitetura e Fluxo de Funcionamento

A aplicação adota uma arquitetura modular separando responsabilidades entre rotas, schemas de validação, modelos de banco de dados e serviços:

```text
+-----------------------------------------------------------------------+
|                        CLIENTE / FRONT-END                            |
|           (Navegador / Swagger UI / Postman / Aplicação Web)          |
+-----------------------------------------------------------------------+
                                   |
                                   | Requisição HTTP (JSON)
                                   v
+-----------------------------------------------------------------------+
|                       CAMADA DE ROTAS (FastAPI)                       |
|      Recebe a requisição, direciona o endpoint e retorna a resposta   |
+-----------------------------------------------------------------------+
                                   |
                                   | Validação de Tipos e Campos
                                   v
+-----------------------------------------------------------------------+
|                     CAMADA DE SCHEMAS (Pydantic)                      |
|     Valida formatos (e-mail, tamanho de senha) e filtra a saída       |
+-----------------------------------------------------------------------+
                                   |
                                   | Regras de Negócio e Segurança
                                   v
+-----------------------------------------------------------------------+
|                  CAMADA DE SERVIÇOS E SEGURANÇA                       |
|      Aplica hash bcrypt na senha e executa as regras da aplicação     |
+-----------------------------------------------------------------------+
                                   |
                                   | Mapeamento ORM (SQLAlchemy)
                                   v
+-----------------------------------------------------------------------+
|                  BANCO DE DADOS RELACIONAL (SQLite)                   |
|              Persistência local no arquivo todo_list.db               |
+-----------------------------------------------------------------------+
5. Tecnologias UtilizadasA tabela abaixo detalha cada componente tecnológico empregado no desenvolvimento do projeto:Tecnologia / BibliotecaFinalidade no ProjetoPythonLinguagem de programação principal utilizada no desenvolvimento de todo o back-end.FastAPIFramework web moderno e de alta performance para construção de APIs RESTful com documentação automática.UvicornServidor ASGI leve e rápido utilizado para executar a aplicação FastAPI localmente.SQLAlchemyBiblioteca ORM (Object-Relational Mapping) para comunicação e manipulação do banco de dados via objetos Python.SQLiteBanco de dados relacional embutido, ideal para desenvolvimento local ágil sem necessidade de servidor externo.PydanticBiblioteca de validação de dados e definição de schemas baseada em type hints do Python.bcryptAlgoritmo criptográfico utilizado para gerar hashes seguros das senhas antes de salvá-las no banco.6. Estrutura de DiretóriosA organização de pastas e arquivos do repositório segue o padrão abaixo:PlaintextTODO-LIST-BACKEND/
│
├── app/                        # Pacote principal da aplicação
│   ├── __init__.py             # Inicializador do módulo
│   ├── main.py                 # Ponto de entrada da API e instância do FastAPI
│   └── ...                     # Demais módulos (models, schemas, routes, database)
│
├── frontend/                   # Arquivos referentes à interface front-end integrada
├── tests/                      # Diretório destinado aos testes automatizados
│
├── .env.example                # Modelo de arquivo de variáveis de ambiente
├── .gitignore                  # Lista de arquivos ignorados pelo Git (.env, venv, .db)
├── requirements.txt            # Lista de dependências Python do projeto
└── README.md                   # Documentação técnica completa do repositório
7. Guia de Instalação e Execução Passo a PassoSiga as instruções abaixo para clonar, configurar e rodar a API em sua máquina local.7.1. Clonar o RepositórioPowerShellgit clone [https://github.com/analuizasi/TODO-LIST-BACKEND.git](https://github.com/analuizasi/TODO-LIST-BACKEND.git)
cd TODO-LIST-BACKEND
7.2. Criar e Ativar o Ambiente VirtualNo Windows, pelo PowerShell:PowerShellpython -m venv venv
.\venv\Scripts\Activate.ps1
(Caso utilize Linux ou macOS, ative com: source venv/bin/activate)7.3. Instalar as DependênciasCom o ambiente virtual ativo, instale todos os pacotes listados no requirements.txt:PowerShellpython -m pip install --upgrade pip
python -m pip install -r requirements.txt
7.4. Configurar as Variáveis de Ambiente e Banco de DadosSe ainda não existir o arquivo .env na raiz do projeto, copie o arquivo de modelo .env.example:PowerShellCopy-Item .env.example .env
A configuração inicial utiliza o SQLite localmente, gerando automaticamente o arquivo todo_list.db na execução.7.5. Iniciar o Servidor da APIExecute o servidor de desenvolvimento com recarregamento automático (--reload):PowerShellpython -m uvicorn app.main:app --reload
O terminal indicará que o servidor está rodando em http://127.0.0.1:8000.8. Variáveis de Ambiente (.env)O projeto utiliza um arquivo .env local para gerenciar configurações sensíveis sem expô-las no código-fonte. O modelo base disponível em .env.example contempla parâmetros como:Snippet de código# Exemplo de configuração local
DATABASE_URL=sqlite:///./todo_list.db
SECRET_KEY=sua_chave_secreta_aqui
DEBUG=True
9. Documentação Interativa (Swagger UI / ReDoc)O FastAPI gera automaticamente interfaces interativas para visualização e teste de todos os endpoints diretamente pelo navegador. Com o servidor rodando, acesse:Swagger UI (Interativo): http://127.0.0.1:8000/docsReDoc (Documentação Limpa): http://127.0.0.1:8000/redoc10. Especificação das Rotas DisponíveisAbaixo estão detalhados os endpoints atualmente implementados na API:10.1. Verificação de Status da APIMétodo: GETEndpoint: /Descrição: Verifica se a API está online e respondendo corretamente às requisições.Resposta Esperada (200 OK):JSON{
  "message": "API Todo List funcionando!"
}
10.2. Cadastro de Novo UsuárioMétodo: POSTEndpoint: /usuariosDescrição: Realiza o cadastro de um novo usuário no banco de dados, aplicando validação nos campos enviados e criptografando a senha.Exemplo de Corpo da Requisição (Request Body):JSON{
  "nome": "Ana luiza",
  "email": "analuiza@example.com",
  "senha": "senha123"
}
Exemplo de Resposta de Sucesso (201 Created ou 200 OK):JSON{
  "id": 1,
  "nome": "Ana luiza",
  "email": "analuiza@example.com"
}
11. Segurança e Criptografia de SenhasPara proteger as credenciais dos usuários contra vazamentos e acessos indevidos:Armazenamento com Hash (bcrypt): A senha enviada em texto plano ("senha123") nunca é salva diretamente no banco de dados. Ela passa por um processo de hashing com salt utilizando a biblioteca bcrypt.Proteção na Resposta (Response Schema): Os schemas de saída do Pydantic são configurados para nunca expor a senha original nem o seu hash no JSON retornado pela API.Isolamento de Arquivos Sensíveis: O arquivo .gitignore bloqueia o envio de arquivos confidenciais ou locais para o repositório remoto.12. Padrões de Resposta e Códigos HTTPA API segue a semântica padrão do protocolo HTTP para comunicar o resultado de cada operação:Código HTTPStatusSignificado na Aplicação200OKRequisição processada com sucesso (ex: rota GET /).201CreatedNovo recurso (usuário) criado e salvo no banco com sucesso.400Bad RequestErro de regra de negócio (ex: tentativa de cadastrar um e-mail já existente).422Unprocessable EntityErro de validação nos dados enviados (ex: campo obrigatório ausente ou formato de e-mail inválido).500Internal Server ErrorFalha inesperada no processamento interno do servidor.13. Boas Práticas de Versionamento (Git)Para manter o histórico do repositório limpo e atualizado após alterações no código:PowerShell# 1. Verificar arquivos modificados
git status

# 2. Adicionar alterações para commit
git add .

# 3. Registrar commit com mensagem descritiva
git commit -m "feat: descreva sua alteração aqui"

# 4. Enviar alterações para o GitHub
git push origin main
14. Roadmap de EvoluçãoFuncionalidades planejadas para as próximas etapas de desenvolvimento do sistema:[x] Configuração inicial do projeto com FastAPI e SQLAlchemy.[x] Endpoint de verificação de saúde da API (GET /).[x] Endpoint de cadastro de usuários (POST /usuarios) com hash bcrypt.[ ] Implementação de autenticação e login com geração de token JWT.[ ] Criação do CRUD completo de tarefas (GET, POST, PUT, DELETE /tarefas) vinculado ao usuário autenticado.[ ] Ampliação da suíte de testes automatizados na pasta tests/.15. Observações Importantes e AutoriaArquivos Ignorados: O arquivo .env e o banco de dados local todo_list.db não devem ser enviados ao GitHub, pois contêm configurações e dados locais de cada máquina.Escopo Atual: Este projeto encontra-se em desenvolvimento contínuo; o cadastro de usuários já está funcional com segurança, preparando a base para a implementação completa da autenticação e do gerenciamento de tarefas.Desenvolvido por: Ana Luiza (@analuizasi)Curso / Unidade: SENAC Minas — UC03Repositório: github.com/analuizasi/TODO-LIST-BACKEND