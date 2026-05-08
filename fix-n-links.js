const fs = require('fs');

let p = 'src/app/library/narayaneeyam/page.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/<a className="flex items-center gap-3 text-on-surface font-label-sm hover:text-secondary transition-colors" href="#">([\s\S]*?)<\/a>/g, (match, inner, offset) => {
    // Check if it's the Watch Video link
    if (inner.includes('play_circle')) {
        // Find the Dasakam number which is enclosed in <span className="... italic">01</span>
        // Let's just find the closest previous "italic">XX</span>
        const idx = c.lastIndexOf('italic">', offset);
        let num = '1';
        if (idx !== -1) {
            num = c.slice(idx + 8, idx + 10).replace('<', '').trim();
            // Convert '01' to '1'
            num = parseInt(num, 10).toString();
        }
        return `<Link className="flex items-center gap-3 text-on-surface font-label-sm hover:text-secondary transition-colors" href="/library/narayaneeyam/${num}">${inner}</Link>`;
    }
    return match;
});

c = c.replace(
    '<button className="bg-secondary-fixed text-on-secondary-fixed px-6 py-2 rounded-full font-label-sm hover:brightness-110 transition-all">Explore Full Dasakam</button>',
    '<Link href="/library/narayaneeyam/38" className="bg-secondary-fixed text-on-secondary-fixed px-6 py-2 rounded-full font-label-sm hover:brightness-110 transition-all inline-block">Explore Full Dasakam</Link>'
);

fs.writeFileSync(p, c);
console.log('Fixed links in narayaneeyam/page.tsx');
