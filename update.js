const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\fb\\OneDrive\\Desktop\\namunferit';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // İsim güncellemeleri
  content = content.replace(/Antigravitif/g, 'Namünferit');
  content = content.replace(/antigravitif/g, 'namunferit');
  
  // Instagram linki
  content = content.replace(/href="#" aria-label="Instagram"/g, 'href="https://www.instagram.com/namunferit?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" aria-label="Instagram"');
  
  fs.writeFileSync(filePath, content, 'utf8');
});

// Renk güncellemesi (logodaki kırmızı)
const stylePath = path.join(dir, 'style.css');
let styleContent = fs.readFileSync(stylePath, 'utf8');
styleContent = styleContent.replace(/--burgundy: #7a2332;/g, '--burgundy: #C11836;');
styleContent = styleContent.replace(/--burgundy-light: #9a3346;/g, '--burgundy-light: #D92546;');
fs.writeFileSync(stylePath, styleContent, 'utf8');

console.log('Tüm güncellemeler tamamlandı.');
