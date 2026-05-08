const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('src/app');
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let modified = false;
  
  // Find style="..."
  const regex = /style=\"([^\"]+)\"/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const styleStr = match[1];
    const props = styleStr.split(';').filter(s => s.trim()).map(s => {
      const [k, v] = s.split(':');
      const camelK = k.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
      return `${camelK}: "${v.trim().replace(/'/g, '')}"`;
    });
    const newStyle = `style={{ ${props.join(', ')} }}`;
    content = content.replace(match[0], newStyle);
    modified = true;
  }
  
  if (modified) {
    fs.writeFileSync(f, content);
    console.log('Fixed style in', f);
  }
});
