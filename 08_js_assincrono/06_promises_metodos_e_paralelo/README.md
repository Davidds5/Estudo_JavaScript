# ⚡ JS Assíncrono: Métodos Estáticos de Promise & Paralelismo

## 📌 Guia Rápido de Bolso

| Método | O que faz? | Quando usar? |
|---|---|---|
| `Promise.all([p1, p2])` | Executa todas em paralelo. Retorna array com os resultados. | Quando todas são obrigatórias para a tela abrir (ex: carregar usuário e permissões). Se 1 falhar, rejeita tudo. |
| `Promise.allSettled([p1, p2])` | Executa todas em paralelo. Devolve status (`fulfilled` ou `rejected`) de cada uma. | Dashboards e telas modulares: a falha de 1 widget não derruba os outros. |
| `Promise.race([p1, p2])` | Devolve a primeira que terminar (seja sucesso ou erro). | Implementação de **Timeout** de requisição em APIs lentas. |

---

## 🏃 Como rodar os testes:
```bash
node 01_promise_all_paralelo.js
node 02_promise_all_settled_dashboard.js
node 03_promise_race_timeout.js
```

