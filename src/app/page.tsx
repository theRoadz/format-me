"use client";

import { useState, useMemo } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const transformedText = useMemo(() => {
    if (!text) return "";
    
    // This regex finds Markdown links: [text](url)
    return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, p1, p2) => {
      let url = p2.trim();
      
      // Attempt to extract from Google redirect if present
      try {
        if (url.includes("google.com/search?q=") || url.includes("google.com/url?q=")) {
          const urlObj = new URL(url);
          const q = urlObj.searchParams.get("q");
          if (q && q.startsWith("http")) {
            url = q;
          }
        }
      } catch (e) {
        // Fallback if URL parsing fails
        if (url.startsWith("https://www.google.com/search?q=")) {
          url = url.replace("https://www.google.com/search?q=", "");
        } else if (url.startsWith("https://www.google.com/url?q=")) {
          url = url.replace("https://www.google.com/url?q=", "");
        }
        try {
          url = decodeURIComponent(url);
        } catch (err) {
          // ignore decode error
        }
      }

      const displayValue = p1.trim();
      
      // If the text inside [ ] is the same as the URL, just return the URL
      // Otherwise, return "text url"
      return displayValue === url ? url : `${displayValue} ${url}`;
    });
  }, [text]);

  const copyToClipboard = async () => {
    if (!transformedText) return;
    try {
      await navigator.clipboard.writeText(transformedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-100 sm:text-4xl">
            Link Formatter
          </h1>
          <p className="mt-3 text-lg text-gray-500 dark:text-zinc-400">
            Paste Markdown text to strip bracketed hyperlinks into plain text.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Input Side */}
          <div className="bg-white dark:bg-zinc-900 shadow-sm rounded-xl p-6 border border-gray-200 dark:border-zinc-800">
            <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-2">
              Paste Text Here
            </label>
            <textarea
              rows={15}
              className="block w-full rounded-lg border-gray-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-4 font-mono"
              placeholder="5. Trust Wallet... [https://...](https://...)"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          {/* Output Side */}
          <div className="bg-white dark:bg-zinc-900 shadow-sm rounded-xl p-6 border border-gray-200 dark:border-zinc-800 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300">
                Cleaned Result
              </label>
              {transformedText && (
                <button
                  onClick={copyToClipboard}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  {copied ? "Copied!" : "Copy Result"}
                </button>
              )}
            </div>
            <textarea
              readOnly
              rows={15}
              className="block w-full flex-grow rounded-lg border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 dark:text-zinc-300 shadow-sm sm:text-sm p-4 font-mono cursor-default"
              value={transformedText}
              placeholder="Result will appear here..."
            />
          </div>
        </div>
        
        <footer className="mt-8 text-center text-sm text-gray-400">
          Hyperlink Stripper Tool
        </footer>
      </div>
    </div>
  );
}
