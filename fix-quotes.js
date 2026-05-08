const fs = require('fs');

function fixFile(p) {
    if (!fs.existsSync(p)) return;
    let c = fs.readFileSync(p, 'utf8');
    c = c.replace(/"The classes are so well structured\. I can now chant with meaning and devotion\. It has brought a sense of peace to my daily morning routine that I never thought possible\."/g, '&quot;The classes are so well structured. I can now chant with meaning and devotion. It has brought a sense of peace to my daily morning routine that I never thought possible.&quot;');
    c = c.replace(/"My kids love the shloka sessions\. It has improved their memory and confidence\. The way the teacher explains the stories behind each shloka makes it very engaging\."/g, '&quot;My kids love the shloka sessions. It has improved their memory and confidence. The way the teacher explains the stories behind each shloka makes it very engaging.&quot;');
    c = c.replace(/"The goal of Stotra Dhwani was never just about teaching verses; it was about reclaiming our internal peace\. In the vibration of a single Shloka, there is a path to clarity that the modern world often obscures\. I invite you to join us in this journey of resonance and discovery\."/g, '&quot;The goal of Stotra Dhwani was never just about teaching verses; it was about reclaiming our internal peace. In the vibration of a single Shloka, there is a path to clarity that the modern world often obscures. I invite you to join us in this journey of resonance and discovery.&quot;');
    
    // Catch-all for standalone quotes in JSX text nodes (naive approach, handles known issues)
    c = c.replace(/>\s*"/g, '> &quot;');
    c = c.replace(/"\s*</g, '&quot; <');
    
    fs.writeFileSync(p, c);
}

fixFile('src/app/page.tsx');
fixFile('src/app/about/page.tsx');
