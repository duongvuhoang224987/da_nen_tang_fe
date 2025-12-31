const fs = require('fs');
const pdf = require('pdf-parse');
const pdf = require('pdf-parse');
// console.log('Keys:', Object.keys(pdf));
// console.log('Default:', pdf.default);

// Fallback: if 'pdf' is not a function, check if it has a 'default' method or similar.
// But mostly, if this fails, we will notify user.


const pdfPath = 'd:\\DCTL\\Đi Chợ Tiện Lợi Design.pdf';
const pageToRead = 9;

if (fs.existsSync(pdfPath)) {
    const dataBuffer = fs.readFileSync(pdfPath);

    pdf(dataBuffer).then(function (data) {
        // Simple pagination logic (pdf-parse returns all text, we need to try and split it)
        // Since pdf-parse text is continuous, finding exact page 9 is tricky without advanced libraries.
        // However, we can try to dump all text and look for keywords or structural hints around "Page 9" if it exists,
        // or just output the whole text and let the AI analyze the sequence.

        // Better approach for specific page with pdf-parse (limited):
        // pdf-parse provides numrender/pagerender options but they are complex to setup quickly in node script without full canvas.
        // Let's print the entire text and try to infer from context or headers if possible.
        // Or better, let's just print the total pages first to confirm.

        console.log("Total Pages:", data.numpages);

        // If we can't reliably extract just pg 9, we will dump the text and hope for markers.
        // Actually, pdf-parse documentation allows custom pagerender.

        // Let's try to get a rough text dump.
        console.log("\n--- TEXT DUMP START ---\n");
        console.log(data.text);
        console.log("\n--- TEXT DUMP END ---\n");

    }).catch(err => {
        console.error("Error parsing PDF:", err);
    });
} else {
    console.error("File not found:", pdfPath);
}
