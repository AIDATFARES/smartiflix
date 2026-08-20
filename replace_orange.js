const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.css') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Replace tailwind class 'orange' with 'primary'
    content = content.replace(/bg-orange-/g, 'bg-primary-');
    content = content.replace(/text-orange-/g, 'text-primary-');
    content = content.replace(/border-orange-/g, 'border-primary-');
    content = content.replace(/from-orange-/g, 'from-primary-');
    content = content.replace(/to-orange-/g, 'to-primary-');
    content = content.replace(/via-orange-/g, 'via-primary-');
    content = content.replace(/hover:bg-orange-/g, 'hover:bg-primary-');
    content = content.replace(/hover:text-orange-/g, 'hover:text-primary-');
    content = content.replace(/hover:border-orange-/g, 'hover:border-primary-');
    
    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Replaced orange with primary in ${filePath}`);
    }
  }
});
