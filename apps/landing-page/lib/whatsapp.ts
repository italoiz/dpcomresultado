import { site } from "./site";

// Saída única do funil: todo CTA leva ao WhatsApp com a mensagem já escrita.
// A mensagem diz de onde a pessoa veio ("Vim pelo artigo da 6x1"), para a resposta
// já começar no assunto e para medir qual porta de entrada traz mais conversas.
export function whatsappUrl(
  mensagem = "Olá! Vim pelo site e queria falar sobre o DP da minha empresa.",
) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
