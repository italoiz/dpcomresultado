import { COLORS, FONT } from "../tokens.js";

/** Stylesheet of the brand book, built only from the brand tokens. */
export const BOOK_CSS = `
*{box-sizing:border-box}
body{margin:0;background:${COLORS.linho};color:${COLORS.noite};font-family:${FONT.stack};font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:${COLORS["cobre-texto"]}}
code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.85em;background:${COLORS.areia};border-radius:4px;padding:1px 5px}
figcaption code,.swatch code{align-self:flex-start;overflow-wrap:anywhere}
pre{background:${COLORS.noite};color:${COLORS.areia};border-radius:12px;padding:16px 20px;overflow-x:auto;font-size:14px;line-height:1.5}
pre code{background:none;padding:0;color:inherit}
h1,h2,h3{letter-spacing:-.02em;line-height:1.1;margin:0}
h1{font-size:clamp(40px,6vw,64px);font-weight:800}
h2{font-size:34px;font-weight:800;margin-bottom:12px}
h3{font-size:19px;font-weight:700;margin:32px 0 12px}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
.cover{background:${COLORS.noite};color:#FFFFFF;padding:64px 0 40px}
.cover p{color:${COLORS["ardosia-clara"]};max-width:660px;font-size:18px}
.cover .signature{color:${COLORS["cobre-claro"]};font-weight:700}
nav{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:28px;font-size:14px;font-weight:600}
nav a{color:${COLORS["cobre-claro"]};text-decoration:none}
.section{padding:56px 0;border-bottom:1px solid ${COLORS.areia}}
.intro{color:${COLORS.ardosia};max-width:740px;margin:0 0 24px;font-size:17px}
.note{color:${COLORS.ardosia};font-size:14px;max-width:740px}
.grid{display:grid;gap:16px}
.grid.two{grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
.grid.three{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.grid.five{grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}
.tile{margin:0;background:#FFFFFF;border:1px solid ${COLORS.areia};border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:14px;overflow:hidden}
figcaption{display:flex;flex-direction:column;gap:4px;font-size:14px;color:${COLORS.ardosia}}
figcaption strong{color:${COLORS.noite};font-size:15px}
.stage{border-radius:12px;min-height:150px;display:flex;align-items:center;justify-content:center;padding:24px;position:relative}
.stage.dark{background:${COLORS.noite}}
.stage.light{background:${COLORS.linho}}
.stage.sand{background:${COLORS.areia}}
.stage.copper{background:${COLORS.cobre}}
.clearspace{outline:1px dashed ${COLORS.cobre};outline-offset:12px}
.wrong .stage::after{content:"";position:absolute;inset:12px;background:linear-gradient(to top right,transparent calc(50% - 1.5px),#C0392B calc(50% - 1.5px),#C0392B calc(50% + 1.5px),transparent calc(50% + 1.5px));opacity:.85;pointer-events:none}
.swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,190px),1fr));gap:14px}
.swatch{display:flex;flex-direction:column;gap:2px;font-size:13px;color:${COLORS.ardosia}}
.swatch .chip{height:72px;border-radius:12px;border:1px solid ${COLORS.areia};margin-bottom:6px}
.swatch strong{color:${COLORS.noite};font-size:15px}
.proportion{display:flex;height:40px;border-radius:10px;overflow:hidden;border:1px solid ${COLORS.areia}}
.proportion span{display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}
.gradient{height:56px;border-radius:12px}
.type-list{display:flex;flex-direction:column;gap:12px}
.type-row{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:24px;align-items:center;background:#FFFFFF;border:1px solid ${COLORS.areia};border-radius:16px;padding:18px 20px}
.type-row p{margin:0;overflow-wrap:anywhere}
.type-meta{display:flex;flex-direction:column;gap:2px;font-size:13px;color:${COLORS.ardosia}}
.type-meta strong{color:${COLORS.noite};font-size:15px}
@media (max-width:640px){.type-row{grid-template-columns:1fr}}
ul.rules{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;max-width:760px}
.example{border-left:4px solid ${COLORS.cobre};background:#FFFFFF;border-radius:0 12px 12px 0;padding:14px 18px;margin:0}
.example.bad{border-left-color:${COLORS["ardosia-clara"]};color:${COLORS.ardosia}}
table{width:100%;border-collapse:collapse;font-size:14px;display:block;overflow-x:auto}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid ${COLORS.areia};vertical-align:top}
th{color:${COLORS.ardosia};font-weight:600}
footer{padding:32px 0 56px;color:${COLORS.ardosia};font-size:13px}
@media print{.section{break-inside:avoid-page}nav{display:none}}
`;
