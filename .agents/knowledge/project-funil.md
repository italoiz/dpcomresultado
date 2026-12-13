# Estratégia de funil orgânico (v1, dezembro/2026)

Fonte: deck "Estratégia de Funil - DP com Resultado". Resume o que o site precisa suportar nas próximas fases.

## A ideia

Ser encontrada por quem tem um problema de DP (Google, Maps, IA, Instagram/TikTok, indicação) e levar essa pessoa ao **WhatsApp**, onde a conversa vira contrato. Funil: ser encontrada → ganhar confiança → conversar → fechar.

## Portas de entrada que o site vai ter

1. **Página principal**: frase clara no topo ("O DP da sua empresa em dia, sem susto no fim do mês."), ofertas de entrada com preço ou "a partir de", foto e história da responsável, depoimentos, FAQ, botão de WhatsApp sempre visível (inclusive no celular).
2. **Artigos (blog)**: cada um responde uma pergunta que o dono digita. Resposta curta no primeiro parágrafo, títulos em forma de pergunta, assinatura com nome/foto e data de atualização visível. Fecham com convite para o WhatsApp. Primeiras pautas: fim da escala 6x1, prazo do eSocial da jornada de 42h (15/01/2027), custo real do funcionário, contrato de safra, prazo de 10 dias da rescisão, insalubridade em clínica odontológica.
3. **Materiais gratuitos (lead magnets)**: checklist da nova jornada (primeiro), calculadora do custo do funcionário, calendário de prazos do DP 2027, guia da safra. A pessoa deixa nome e WhatsApp e recebe o material na hora.
4. **Páginas de cidade**: uma para Petrolina e outra para Juazeiro, com casos reais. Nada de dezenas de páginas quase iguais por bairro (spam).

## Regras técnicas que decorrem disso

- WhatsApp é a saída única. Todo CTA usa `lib/whatsapp.ts` com a mensagem pronta dizendo de onde a pessoa veio ("Vim pelo artigo da 6x1"), para medir qual porta funciona.
- Robôs de busca e de IA liberados (`app/robots.ts`), JSON-LD em todas as páginas, `llms.txt` atualizado, sitemap com toda rota nova.
- Métricas mensais: visitas por porta, conversas no WhatsApp (a principal), diagnósticos vendidos, contratos mensais.
- Ofertas de entrada por perfil: diagnóstico da nova jornada (comércio), check-up do DP da clínica, pacote safra (fazendas), piloto de 60 dias (escritórios de contabilidade).

## Pendências da cliente

Nome e história da responsável, fotos, 3 depoimentos, 10 perguntas mais comuns, preço do diagnóstico, número do WhatsApp da empresa. Até lá, `lib/site.ts` tem `whatsapp: null` e `email: null` como placeholders.
