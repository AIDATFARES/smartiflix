const fs = require('fs');
const path = require('path');

function getFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  const list = fs.readdirSync(dir);
  for (let file of list) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFiles(filePath, files);
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      files.push(filePath);
    }
  }
  return files;
}

const allFiles = [...getFiles(path.join(__dirname, 'src/app')), ...getFiles(path.join(__dirname, 'src/components'))];

let report = '';

for (const file of allFiles) {
  const content = fs.readFileSync(file, 'utf8');
  // Simple regex to match <h1...><h6... 
  // We want to capture the tag name and text if possible, but JSX can have children.
  // We'll just capture the opening tag line.
  const lines = content.split('\n');
  const headings = [];
  lines.forEach((line, index) => {
    const match = line.match(/<(h[1-6])/i);
    if (match) {
      headings.push(`  L${index + 1}: ${line.trim()}`);
    }
  });
  
  if (headings.length > 0) {
    report += `\nFILE: ${file.replace(__dirname, '')}\n`;
    report += headings.join('\n') + '\n';
  }
}

fs.writeFileSync('heading_report.txt', report, 'utf8');
console.log('Report saved to heading_report.txt');
