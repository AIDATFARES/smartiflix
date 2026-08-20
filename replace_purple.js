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
    
    // Replace purple tailwind classes with secondary
    content = content.replace(/purple-500/g, 'secondary-500');
    content = content.replace(/purple-400/g, 'secondary-400');
    
    // Replace indigo rgba (79,70,229) with new primary rgba (227,36,77)
    content = content.replace(/79,70,229/g, '227,36,77');
    content = content.replace(/79, 70, 229/g, '227, 36, 77');
    
    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Cleaned up purple/indigo in ${filePath}`);
    }
  }
});
