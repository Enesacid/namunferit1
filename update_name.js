const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\fb\\OneDrive\\Desktop\\namunferit';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') || f.endsWith('.js') || f.endsWith('.css'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Sadece 'ü' harfi içeren orijinal metinleri şapkalı 'â' ile değiştiriyoruz.
  // URL'lerdeki veya klasör isimlerindeki (u ile yazılan) namunferit kelimelerine dokunmuyoruz.
  let newContent = content.replace(/Namünferit/g, 'Nâmünferit');
  newContent = newContent.replace(/namünferit/g, 'nâmünferit');
  newContent = newContent.replace(/NAMÜNFERİT/g, 'NÂMÜNFERİT');
  
  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
  }
});

console.log('Tüm Namünferit kelimeleri Nâmünferit olarak güncellendi.');
