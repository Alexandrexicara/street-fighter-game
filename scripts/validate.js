const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('game.js', 'utf8');
const css = fs.readFileSync('style.css', 'utf8');
const ids = [...js.matchAll(/\$\('([^']+)'\)/g)].map(match => match[1]);
const missing = [...new Set(ids)].filter(id => !html.includes('id="' + id + '"') && !html.includes("id='" + id + "'"));
if (missing.length) {
  console.error('IDs ausentes no HTML:', missing.join(', '));
  process.exit(1);
}
for (const asset of ['style.css', 'game.js', 'manifest.webmanifest', 'icon.svg']) {
  if (!fs.existsSync(asset)) {
    console.error('Arquivo obrigatório ausente:', asset);
    process.exit(1);
  }
}
for (const required of ['kaio', 'brasa', 'luna', 'nyx', 'special', 'projectiles', 'finishRound', 'aiInput']) {
  if (!js.toLowerCase().includes(required.toLowerCase())) {
    console.error('Sistema/personagem não encontrado:', required);
    process.exit(1);
  }
}
if (!html.includes('data-key="j"') || !css.includes('.touch-controls')) {
  console.error('Controles touch ausentes.');
  process.exit(1);
}
console.log('Rival Arena: validação estática concluída. IDs, arquivos e sistemas principais encontrados.');
