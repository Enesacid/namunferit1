const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\fb\\OneDrive\\Desktop\\namunferit';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/© 2025 Namünferit\. Tüm hakları saklıdır\./g, '© 2026 Nâmünferit. Tüm hakları saklıdır.');
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Footer yazilari güncellendi.');
