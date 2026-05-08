const fs = require('fs');

function convertHtmlToJsx(inputFile, outputFile, startMarker, endMarker) {
    let html = fs.readFileSync(inputFile, 'utf8');
    
    let bodyContent = '';
    if (startMarker && endMarker) {
        if (!html.includes(startMarker) || !html.includes(endMarker)) {
            console.warn(`Markers not found in ${inputFile}. Trying to extract between <main> or <header> and <footer>`);
            if (html.includes('<main>')) {
                bodyContent = html.split('<main>')[1].split('</main>')[0];
            } else if (html.includes('</header>')) {
                bodyContent = html.split('</header>')[1].split('<footer')[0];
            } else {
                bodyContent = html;
            }
        } else {
            bodyContent = html.split(startMarker)[1].split(endMarker)[0];
        }
    } else if (html.includes('</header>')) {
        bodyContent = html.split('</header>')[1].split('<footer')[0];
    } else {
        bodyContent = html;
    }

    // React conversions
    let jsx = bodyContent;
    jsx = jsx.replace(/class=/g, 'className=');
    jsx = jsx.replace(/for=/g, 'htmlFor=');
    
    // Close unclosed tags
    jsx = jsx.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
    jsx = jsx.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');
    jsx = jsx.replace(/<br([^>]*?)(?<!\/)>/g, '<br$1 />');
    jsx = jsx.replace(/<hr([^>]*?)(?<!\/)>/g, '<hr$1 />');
    
    // Fix inline styles
    jsx = jsx.replace(/style="font-variation-settings:\s*'FILL'\s*1;"/g, 'style={{ fontVariationSettings: "\\\'FILL\\\' 1" }}');
    jsx = jsx.replace(/style="font-variation-settings:\s*'FILL'\s*0;"/g, 'style={{ fontVariationSettings: "\\\'FILL\\\' 0" }}');
    // If any other simple styles
    jsx = jsx.replace(/style="display:\s*none;"/g, 'style={{ display: "none" }}');

    // Fix comments
    jsx = jsx.replace(/<!--(.*?)-->/gs, '{/* $1 */}');

    let content = `import Link from "next/link";\nimport Image from "next/image";\n\nexport default function Page() {\n  return (\n    <>\n      ${startMarker ? '{/* ' + startMarker.replace(/<!--|-->/g, '') + ' */}' : ''}\n      ${jsx}\n    </>\n  );\n}`;
    
    fs.writeFileSync(outputFile, content);
    console.log(`Converted ${inputFile} to ${outputFile}`);
}

// Convert Home
convertHtmlToJsx(
    '../home_stotra_dhwani/code.html', 
    'src/app/page.tsx', 
    '<!-- Hero Section -->', 
    '<!-- Footer -->'
);

// Convert About
fs.mkdirSync('src/app/about', { recursive: true });
convertHtmlToJsx(
    '../about_us_stotra_dhwani/code.html', 
    'src/app/about/page.tsx', 
    '<!-- Hero Section -->', 
    '<!-- Footer -->'
);

// Convert Contact (using 1 as default)
fs.mkdirSync('src/app/contact', { recursive: true });
convertHtmlToJsx(
    '../contact_us_stotra_dhwani_1/code.html', 
    'src/app/contact/page.tsx', 
    '<!-- Hero Section -->', 
    '<!-- Footer -->'
);

// Convert Library
fs.mkdirSync('src/app/library', { recursive: true });
convertHtmlToJsx(
    '../shloka_library_stotra_dhwani/code.html', 
    'src/app/library/page.tsx', 
    '<!-- Hero Section -->', 
    '<!-- Footer -->'
);

// Convert Join
fs.mkdirSync('src/app/join', { recursive: true });
convertHtmlToJsx(
    '../join_class_registration/code.html', 
    'src/app/join/page.tsx', 
    '<!-- Registration Form Section -->', 
    '<!-- Footer -->'
);

// Convert Vishnu Sahasranamam
fs.mkdirSync('src/app/library/vishnu-sahasranamam', { recursive: true });
convertHtmlToJsx(
    '../vishnu_sahasranamam_shloka_details/code.html', 
    'src/app/library/vishnu-sahasranamam/page.tsx', 
    '<!-- Shloka Header/Hero -->', 
    '<!-- Footer -->'
);

// Convert Narayaneeyam
fs.mkdirSync('src/app/library/narayaneeyam', { recursive: true });
convertHtmlToJsx(
    '../narayaneeyam_100_dasakams/code.html', 
    'src/app/library/narayaneeyam/page.tsx', 
    '<!-- Hero Section -->', 
    '<!-- Footer -->'
);

// Convert Narayaneeyam All Dasakams
fs.mkdirSync('src/app/library/narayaneeyam/all-dasakams', { recursive: true });
convertHtmlToJsx(
    '../narayaneeyam_all_dasakams/code.html', 
    'src/app/library/narayaneeyam/all-dasakams/page.tsx', 
    '<!-- Hero Section -->', 
    '<!-- Footer -->'
);

// Convert Narayaneeyam Dasakam Detail
fs.mkdirSync('src/app/library/narayaneeyam/[dasakamId]', { recursive: true });
convertHtmlToJsx(
    '../narayaneeyam_dasakam_detail_view/code.html', 
    'src/app/library/narayaneeyam/[dasakamId]/page.tsx', 
    '<!-- Shloka Detail Hero -->', 
    '<!-- Footer -->'
);

console.log("All files converted.");
