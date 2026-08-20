const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'src');
const otherDirs = [
    path.join(__dirname, 'public'),
];

const replacements = [
    { from: /argontv\.shop/g, to: 'smartiflix4k.site' },
    { from: /ArgonTV/g, to: 'Smartiflix' },
    { from: /ARGONTV/g, to: 'SMARTIFLIX' },
    { from: /argontv/g, to: 'smartiflix' },
    { from: /Argontv/g, to: 'Smartiflix' },
];

function processDirectory(directory) {
    if (!fs.existsSync(directory)) return;
    
    const files = fs.readdirSync(directory);
    for (const file of files) {
        const fullPath = path.join(directory, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            processDirectory(fullPath);
        } else if (stat.isFile() && !file.match(/\.(png|jpe?g|webp|gif|svg|ico)$/i)) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;

            for (const { from, to } of replacements) {
                if (content.match(from)) {
                    content = content.replace(from, to);
                    modified = true;
                }
            }

            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated: ${fullPath}`);
            }
        }
    }
}

processDirectory(targetDir);
otherDirs.forEach(processDirectory);

console.log('Brand renaming completed in source files.');
