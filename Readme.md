# High Concurrency Booking - Load Tests (K6)

![K6](https://img.shields.io/badge/k6-%237D64FF.svg?style=for-the-badge&logo=k6&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Docker Compose](https://img.shields.io/badge/Docker%20Compose-%232496ED.svg?style=for-the-badge&logo=docker&logoColor=white)

Este repositório contém a suíte de **Testes de Carga e Stress** para o projeto [**High Concurrency Booking API**](https://github.com/ViniciusAlves03/high-concurrency-booking-api).

O objetivo é validar a resiliência, a estabilidade e a latência da API sob cenários de tráfego extremo, simulando situações reais de alta demanda, como a abertura de vendas para um grande show.

Utilizamos o **Grafana k6** para orquestrar e executar os testes, garantindo métricas precisas e reprodutíveis.

## ✨ Cenários de Teste

* **Spike Test (Explosão de Tráfego):**
    * Objetivo: Simular milhares de usuários tentando comprar o mesmo ingresso simultaneamente em uma janela curta de tempo.
    * Executor: ramping-arrival-rate (Foca em atingir uma taxa de requisições por segundo).
    * Validações:
        * Taxa de erro inferior a 5%.
        * 95% das requisições respondidas em menos de 2 segundos.

    * Fluxo: Aquecimento -> Pico Súbito -> Sustentação -> Resfriamento.

## 🚀 Tecnologias Utilizadas

* **Core:** Grafana k6 (JavaScript)
* **Orquestração:** Docker Compose
* **Ambiente:** Execução isolada em containers

## 📋 Pré-requisitos

Para executar os testes, você não precisa instalar o k6 na sua máquina, apenas:

* **Docker** e **Docker Compose** instalados.

* A API **High Concurrency Booking API** deve estar rodando (localmente ou em um servidor).

## ⚙️ Instalação e Execução

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/ViniciusAlves03/high-concurrency-booking-k6.git
    cd high-concurrency-booking-k6
    ```

2. **Configure a variável de ambiente:**
   Crie um arquivo `.env` na raiz do projeto, baseado no `.env.example`. Você pode usar o seguinte comando:
    ```bash
    cp .env.example .env
    ```

    O k6 precisa saber onde sua API está rodando. Por padrão, ele está configurado para acessar uma API rodando na máquina hospedeira (host) através do Docker.
    ```bash
    API_URL=http://host.docker.internal:8080
    ```

3. **Executar o Teste:**
    Com a API rodando, execute o comando abaixo na raiz deste repositório:
    ```bash
    docker compose up -d --build
    ```
    Isso irá:
    * Subir o container do k6.
    * Executar o script spike-test.js.
    * Os logs do teste podem ser observados usando o comando:
        ```bash
        docker-compose logs -f k6
        ```

## 🏗️ Estrutura do Projeto

```sh
high-concurrency-booking-k6/
├── scripts/
│   └── spike-test.js    # Script principal do teste de pico
├── .env                 # Variáveis de ambiente
└── docker-compose.yaml  # Configuração do container k6 e redes
```

## Interpretando os Resultados

Ao final da execução, o k6 exibirá um resumo. Fique atento a estas métricas:
* `http_req_duration` (p95): O tempo que 95% das requisições levaram para retornar. Para APIs assíncronas, esperamos valores baixos (< 200ms).
* `http_req_failed`: Deve ser 0.00% ou muito próximo disso.
* `checks`: Verifica se a API retornou o status code esperado (202 Accepted).

---

## 🧑‍💻 Autor <a id="autor"></a>

<p align="center">Desenvolvido por Vinícius Alves <strong><a href="https://github.com/ViniciusAlves03">(eu)</a></strong>.</p>

---
