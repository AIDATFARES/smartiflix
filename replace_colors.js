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
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Replace hex
    content = content.replace(/#7000FF/g, '#E3244D');
    content = content.replace(/#7000ff/g, '#E3244D');
    content = content.replace(/#FF00BD/g, '#F8687E');
    content = content.replace(/#ff00bd/g, '#F8687E');
    
    // Replace rgba spaces
    content = content.replace(/112, 0, 255/g, '227, 36, 77');
    content = content.replace(/112,0,255/g, '227,36,77');
    
    content = content.replace(/255, 0, 189/g, '248, 104, 126');
    content = content.replace(/255,0,189/g, '248,104,126');
    
    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated RGB colors in ${filePath}`);
    }
  }
});
