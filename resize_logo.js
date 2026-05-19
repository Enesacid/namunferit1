const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\fb\\OneDrive\\Desktop\\namunferit';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/height: 48px;/g, 'height: 90px;');
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Logo boyutu büyütüldü.');
