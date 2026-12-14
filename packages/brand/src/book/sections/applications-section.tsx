import { FORMATS } from "../../tokens.js";
import { Section } from "./section.js";

const FORMAT_LABELS: Record<keyof typeof FORMATS, [string, string]> = {
  instagramFeed: [
    "Feed do Instagram (4:5)",
    "Formato padrão de post e carrossel.",
  ],
  instagramSquare: ["Post quadrado", "Quando a peça precisa ser 1:1."],
  vertical: [
    "Stories, Reels e TikTok",
    "Texto dentro da área segura, legenda ligada.",
  ],
  instagramAvatar: ["Foto de perfil", "Avatar com brilho."],
  slides: ["Apresentações (16:9)", "Decks e propostas, exportados em PDF."],
  openGraph: ["Prévia de link", "Imagem que aparece ao compartilhar o site."],
};

/** Chapter 6: formats and where the brand shows up. */
export function ApplicationsSection() {
  return (
    <Section
      id="aplicacoes"
      intro="Onde a marca aparece e em que medida. Todos os formatos vêm de FORMATS em @repo/brand/tokens."
      title="Formatos e aplicações"
    >
      <table>
        <thead>
          <tr>
            <th>Formato</th>
            <th>Medida</th>
            <th>Uso</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(FORMATS).map(([key, { height, width }]) => {
            const [label, use] = FORMAT_LABELS[key as keyof typeof FORMATS];
            return (
              <tr key={key}>
                <td>{label}</td>
                <td>
                  {width} × {height}
                </td>
                <td>{use}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3>Instagram</h3>
      <ul className="rules">
        <li>
          Nome do perfil “DP com Resultado”; o descritor abre a bio. Link direto
          para o WhatsApp com mensagem pronta.
        </li>
        <li>
          Feed alternando Noite, Linho e Areia como uma grade; cobre como fundo
          uma vez a cada nove posts. Fonte da regra sempre no rodapé.
        </li>
        <li>Destaques com capas iguais em Azul Noite e ponto cobre.</li>
      </ul>
      <h3>Papelaria e documentos</h3>
      <ul className="rules">
        <li>
          Cartão 90 × 50 mm, couché fosco 300 g: frente com logo horizontal e p
          em hot stamping cobre; verso Azul Noite com contatos e o símbolo
          sangrando no canto.
        </li>
        <li>Assinatura de e-mail com nome, descritor, telefone, @ e site.</li>
      </ul>
    </Section>
  );
}
