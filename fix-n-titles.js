const fs = require('fs');

let p = 'src/app/library/narayaneeyam/page.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/<h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors">([^<]+)<\/h3>/g, (match, title, offset) => {
    const idx = c.lastIndexOf('italic">', offset);
    let num = '1';
    if (idx !== -1) {
        num = parseInt(c.slice(idx + 8, idx + 10).replace('<', '').trim(), 10).toString();
    }
    return `<Link href="/library/narayaneeyam/${num}">
<h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors hover:underline">${title}</h3>
</Link>`;
});

fs.writeFileSync(p, c);
console.log('Fixed titles in narayaneeyam/page.tsx');
