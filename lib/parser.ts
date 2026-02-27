// Polyfills for pdf-parse/pdf.js in Node.js environment
try {
    const g = global as any;
    if (typeof g.DOMMatrix === 'undefined') g.DOMMatrix = class DOMMatrix { };
    if (typeof g.ImageData === 'undefined') g.ImageData = class ImageData { };
    if (typeof g.Path2D === 'undefined') g.Path2D = class Path2D { };
} catch (e) {
    console.error('Polyfill initialization failed:', e);
}

// Import core logic directly to avoid buggy index.js side-effects in Next.js
const pdf = require('pdf-parse/lib/pdf-parse.js');

export async function parseResume(buffer: Buffer) {
    try {
        const data = await pdf(buffer);
        return data.text;
    } catch (error: any) {
        console.error('Error parsing PDF:', error);
        throw new Error(`Failed to parse resume PDF: ${error.message || error}`);
    }
}
