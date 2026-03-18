# Erro "Failed to fetch" ao salvar no Keystatic

## O que acontecia

Ao adicionar 2 ou mais experiências profissionais no Perfil do Keystatic e clicar em **Salvar**, aparecia o erro genérico:

```
Failed to fetch
```

## Causas identificadas

### 1. Campos URL sem validação opcional explícita

Os campos `companyUrl` (em cada experiência), `linkedin`, `github` e `resumeUrl` usam `fields.url()` do Keystatic. Quando deixados vazios ou com valor inválido (ex: "empresa.com" sem `https://`), a validação falhava no servidor. O Keystatic exibe "Failed to fetch" para qualquer erro de API, sem mostrar a mensagem real.

**Correção:** Adicionado `validation: { isRequired: false }` em todos os campos URL opcionais.

### 2. Output mode (nota)

A opção `output: 'hybrid'` foi removida em versões recentes do Astro. Use `output: 'static'`, que agora trata rotas com `prerender: false` da mesma forma.

## Arquivos alterados

- **keystatic.config.ts**: Campos URL marcados como opcionais com `validation: { isRequired: false }`

## Como evitar o erro no futuro

1. **URLs no histórico profissional:** Use sempre URL completa com protocolo, ex: `https://asksuite.com/`
2. **Campos opcionais:** Deixe em branco se não tiver o dado; não preencha com valores parciais como `www.site.com`
3. **Ambiente:** Use `npm run dev` para editar no Keystatic; em produção, o admin só funciona com `output: 'hybrid'` ou `output: 'server'`
