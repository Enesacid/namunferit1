const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\fb\\OneDrive\\Desktop\\namunferit';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Menüdeki yazı şeklindeki logoyu görsel logoyla değiştir
  content = content.replace(/<a href="index\.html" class="nav-logo">Namünferit<\/a>/g, '<a href="index.html" class="nav-logo"><img src="images/logo.png" alt="Namünferit" style="height: 40px; width: auto; object-fit: contain;"></a>');
  
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Menüdeki logo yazısı görsele dönüştürüldü.');
