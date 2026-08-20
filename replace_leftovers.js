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
    
    // Replace old orange RGB with new Primary E3244D RGB
    content = content.replace(/255, 107, 0/g, '227, 36, 77');
    content = content.replace(/255,107,0/g, '227,36,77');
    
    // Also check for hex #FF6B00 and replace with #E3244D
    content = content.replace(/#FF6B00/gi, '#E3244D');
    
    // In TestimonialsSection, there is a purple rgba(92,49,153,0.12) - replace with new secondary F8687E
    content = content.replace(/92,49,153/g, '248,104,126');
    
    // WhyIPTVDoorSection has some purple-ish rgb: rgba(74,53,155) -> 248,104,126
    content = content.replace(/74,53,155/g, '248,104,126');
    
    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated leftovers in ${filePath}`);
    }
  }
});
