'use client';

import { useState, useRef } from 'react';
import { ImportedHtml } from '@/types/editor';

interface HtmlImportProps {
  onHtmlImported: (html: ImportedHtml) => void;
}

/**
 * HtmlImport - Component for importing HTML files or pasting HTML content
 * Follows Single Responsibility Principle
 */
export function HtmlImport({ onHtmlImported }: HtmlImportProps) {
  const [htmlContent, setHtmlContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.html') && !file.name.endsWith('.htm')) {
      alert('Please select an HTML file (.html or .htm)');
      return;
    }

    setIsLoading(true);
    try {
      const content = await file.text();
      await processHtml(content);
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Error reading the file. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasteHtml = async () => {
    if (!htmlContent.trim()) {
      alert('Please enter some HTML content');
      return;
    }

    setIsLoading(true);
    try {
      await processHtml(htmlContent);
    } catch (error) {
      console.error('Error processing HTML:', error);
      alert('Error processing HTML. Please check your content.');
    } finally {
      setIsLoading(false);
    }
  };

  const processHtml = async (content: string) => {
    // Simple client-side sanitization (DOMPurify will be used in production)
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    const sanitized = tempDiv.innerHTML;

    const importedHtml: ImportedHtml = {
      content,
      sanitized
    };

    onHtmlImported(importedHtml);
    setHtmlContent('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const loadSampleHtml = () => {
    const sampleHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Sample Poster</title>
<style>
body { margin: 0; padding: 0; }
.poster {
width: 720px; height: 720px; position: relative;
background: #f3f4f6; overflow: hidden; font-family: sans-serif;
}
.title {
position: absolute; top: 80px; left: 40px;
font-size: 48px; font-weight: bold; color: #111827;
}
.subtitle {
position: absolute; top: 160px; left: 40px;
font-size: 20px; color: #374151;
}
.hero {
position: absolute; bottom: 0; right: 0; width: 380px; height: 380px;
object-fit: cover; border-top-left-radius: 16px;
}
</style>
</head>
<body>
<div class="poster">
<h1 class="title">Summer Sale</h1>
<p class="subtitle">Up to <strong>50% off</strong> on select items!</p>
<img class="hero" src="https://images.unsplash.com/photo-1520975922284-7bcd4290b0e1?q=80&w=1200&auto=format&fit=crop" alt="Model" />
</div>
</body>
</html>`;
    
    processHtml(sampleHtml);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4 items-center">
        <input
          ref={fileInputRef}
          type="file"
          accept=".html,.htm"
          onChange={handleFileUpload}
          className="hidden"
          id="html-file-input"
        />
        <label
          htmlFor="html-file-input"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer transition-colors"
        >
          Upload HTML File
        </label>
        
        <button
          onClick={loadSampleHtml}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          Load Sample
        </button>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Or paste HTML content:
        </label>
        <textarea
          value={htmlContent}
          onChange={(e) => setHtmlContent(e.target.value)}
          placeholder="Paste your HTML content here..."
          className="w-full h-32 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
        />
        <button
          onClick={handlePasteHtml}
          disabled={isLoading || !htmlContent.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Processing...' : 'Import HTML'}
        </button>
      </div>
    </div>
  );
}