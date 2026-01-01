"use client";

import { useState, useRef, useEffect, useCallback } from "react";

// Unicode mapping for "fake" formatting
const UNICODE_MAPS: Record<string, { [key: string]: string }> = {
  bold: {
    a: "𝐚", b: "𝐛", c: "𝐜", d: "𝐝", e: "𝐞", f: "𝐟", g: "𝐠", h: "𝐡", i: "𝐢", j: "𝐣", k: "𝐤", l: "𝐥", m: "𝐦",
    n: "𝐧", o: "𝐨", p: "𝐩", q: "𝐪", r: "𝐫", s: "𝐬", t: "𝐭", u: "𝐮", v: "𝐯", w: "𝐰", x: "𝐱", y: "𝐲", z: "𝐳",
    A: "𝐀", B: "𝐁", C: "𝐂", D: "𝐃", E: "𝐄", F: "𝐅", G: "𝐆", H: "𝐇", I: "𝐈", J: "𝐉", K: "𝐊", L: "𝐋", M: "𝐌",
    N: "𝐍", O: "𝐎", P: "𝐏", Q: "𝐐", R: "𝐑", S: "𝐒", T: "𝐓", U: "𝐔", V: "𝐕", W: "𝐖", X: "𝐗", Y: "𝐘", Z: "𝐙",
    "0": "𝟎", "1": "𝟏", "2": "𝟐", "3": "𝟑", "4": "𝟒", "5": "𝟓", "6": "𝟔", "7": "𝟕", "8": "𝟖", "9": "𝟗"
  },
  italic: {
    a: "𝘢", b: "𝘣", c: "𝘤", d: "𝘥", e: "𝘦", f: "𝘧", g: "𝘨", h: "𝘩", i: "𝘪", j: "𝘫", k: "𝘬", l: "𝘭", m: "𝘮",
    n: "𝘯", o: "𝘰", p: "𝘱", q: "𝘲", r: "𝘳", s: "𝘴", t: "𝘵", u: "𝘶", v: "𝘷", w: "𝘸", x: "𝘹", y: "𝘺", z: "𝘻",
    A: "𝘈", B: "𝘉", C: "𝘊", D: "𝘋", E: "𝘌", F: "𝘍", G: "𝘎", H: "𝘏", I: "𝘐", J: "𝘑", K: "𝘒", L: "𝘭", M: "𝘔",
    N: "𝘕", O: "𝘖", P: "𝘗", Q: "𝘘", R: "𝘙", S: "𝘚", T: "𝘛", U: "𝘜", V: "𝘝", W: "𝘞", X: "𝘟", Y: "𝘠", Z: "𝘡"
  },
  monospace: {
    a: "𝚊", b: "𝚋", c: "𝚌", d: "𝚍", e: "𝚎", f: "𝚏", g: "𝚐", h: "𝚑", i: "𝚒", j: "𝚓", k: "𝚔", l: "𝚕", m: "𝚖",
    n: "𝚗", o: "𝚘", p: "𝚙", q: "𝚚", r: "𝚛", s: "𝚜", t: "𝚝", u: "𝚞", v: "𝚟", w: "𝚠", x: "𝚡", y: "𝚢", z: "𝚣",
    A: "𝙰", B: "𝙱", C: "𝙲", D: "𝙳", E: "𝙴", F: "𝙵", G: "𝙶", H: "𝙷", I: "𝙸", J: "𝙹", K: "𝙺", L: "𝙻", M: "𝙼",
    N: "𝙽", O: "𝙾", P: "𝙿", Q: "𝚀", R: "𝚁", S: "𝚂", T: "𝚃", U: "𝚄", V: "𝚅", W: "𝚆", X: "𝚇", Y: "𝚈", Z: "𝚉",
    "0": "𝟶", "1": "𝟷", "2": "𝟸", "3": "𝟹", "4": "𝟺", "5": "𝟻", "6": "𝟼", "7": "𝟽", "8": "𝟾", "9": "𝟿"
  },
  script: {
    a: "𝒶", b: "𝒷", c: "𝒸", d: "𝒹", e: "ℯ", f: "𝒻", g: "ℊ", h: "𝒽", i: "𝒾", j: "𝒿", k: "𝓀", l: "𝓁", m: "𝓂",
    n: "𝓃", o: "ℴ", p: "𝓅", q: "𝓆", r: "𝓇", s: "𝓈", t: "𝓉", u: "𝓊", v: "𝓋", w: "𝓌", x: "𝓍", y: "𝓎", z: "𝓏",
    A: "𝒜", B: "ℬ", C: "𝒞", D: "𝒟", E: "ℰ", F: "ℱ", G: "𝒢", H: "ℋ", I: "ℐ", J: "𝒥", K: "𝒦", L: "ℒ", M: "ℳ",
    N: "𝒩", O: "𝒪", P: "𝒫", Q: "𝒬", R: "ℛ", S: "𝒮", T: "𝒯", U: "𝒰", V: "𝒱", W: "𝒲", X: "𝒳", Y: "𝒴", Z: "𝒵"
  }
};

const POPULAR_EMOJIS = [
  "😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "🥲", "😊",
  "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙",
  "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎",
  "🥸", "🤩", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁",
  "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠",
  "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥",
  "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶", "😐", "😑", "😬",
  "🙄", "😯", "😦", "😧", "😮", "😲", "🥱", "😴", "🤤", "😪",
  "😵", "🤐", "🥴", "🤢", "🤮", "🤧", "😷", "🤒", "🤕", "🤑",
  "👋", "🤚", "🖐️", "✋", "🖖", "👌", "🤌", "🤏", "✌️", "🤞",
  "🤟", "🤘", "🤙", "👈", "👉", "👆", "🖕", "👇", "☝️", "👍",
  "👎", "✊", "👊", "🤛", "🤜", "👏", "🙌", "👐", "🤲", "🤝",
  "🙏", "✍️", "💅", "🤳", "💪", "🧠", "🦴", "👀", "👁️", "🫦",
  "👄", "💋", "❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍",
  "🤎", "💔", "❤️‍🔥", "❤️‍🩹", "❣️", "💕", "💞", "💓", "💗", "💖",
  "💘", "💝", "🔥", "✨", "🌟", "💫", "💥", "💯", "💢", "💨"
];

export default function TwitterPage() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // History State
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Initialize history
  useEffect(() => {
    if (history.length === 0) {
        setHistory([""]);
        setHistoryIndex(0);
    }
  }, []);

  const saveToHistory = useCallback((newText: string) => {
    const currentHistory = history.slice(0, historyIndex + 1);
    const updatedHistory = [...currentHistory, newText];
    if (updatedHistory.length > 50) updatedHistory.shift();
    setHistory(updatedHistory);
    setHistoryIndex(updatedHistory.length - 1);
  }, [history, historyIndex]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  // Debounce save for typing
  useEffect(() => {
    const timeout = setTimeout(() => {
        if (text !== history[historyIndex]) {
            saveToHistory(text);
        }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [text, historyIndex, saveToHistory, history]);

  const undo = () => {
    if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setText(history[newIndex]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setText(history[newIndex]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      if (e.shiftKey) {
        redo();
      } else {
        undo();
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        redo();
    }
  };

  const insertEmoji = (emoji: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Force save current state
    if (text !== history[historyIndex]) {
        saveToHistory(text);
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const newText = text.substring(0, start) + emoji + text.substring(end);
    setText(newText);
    
    // Save new state
    const currentHistory = history.slice(0, historyIndex + 1);
    const updatedHistory = [...currentHistory, newText];
    if (updatedHistory.length > 50) updatedHistory.shift();
    setHistory(updatedHistory);
    setHistoryIndex(updatedHistory.length - 1);

    // Restore focus and cursor
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + emoji.length, start + emoji.length);
    }, 0);
  };

  const applyFormat = (type: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    
    if (start === end) return;

    if (text !== history[historyIndex]) {
        saveToHistory(text);
    }

    const selectedText = text.substring(start, end);
    const map = UNICODE_MAPS[type];
    
    if (!map) return;

    const formattedText = selectedText.split("").map(char => map[char] || char).join("");
    const newText = text.substring(0, start) + formattedText + text.substring(end);
    
    setText(newText);
    
    const currentHistory = history.slice(0, historyIndex + 1);
    const updatedHistory = [...currentHistory, newText];
    if (updatedHistory.length > 50) updatedHistory.shift();
    setHistory(updatedHistory);
    setHistoryIndex(updatedHistory.length - 1);

    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, start + formattedText.length);
    }, 0);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const LONG_POST_LIMIT = 25000;
  const isOverLimit = text.length > LONG_POST_LIMIT;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">
            Post Formatter
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
            Format your long-form X (Twitter) posts with bold, italic, and more.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 h-[75vh]">
            {/* MAIN EDITOR AREA */}
            <div className="flex-grow bg-white dark:bg-zinc-900 shadow-xl rounded-2xl border border-gray-200 dark:border-zinc-800 flex flex-col overflow-hidden">
                {/* Toolbar */}
                <div className="flex items-center gap-2 p-2 border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900/50 overflow-x-auto">
                    {/* History Controls */}
                    <button onClick={undo} disabled={historyIndex <= 0} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-zinc-300 disabled:opacity-30 transition-opacity" title="Undo (Ctrl+Z)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>
                    </button>
                    <button onClick={redo} disabled={historyIndex >= history.length - 1} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-zinc-300 disabled:opacity-30 transition-opacity" title="Redo (Ctrl+Y)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/></svg>
                    </button>
                    
                    <div className="h-6 w-px bg-gray-300 dark:bg-zinc-700 mx-1"></div>

                    <button onClick={() => applyFormat("bold")} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-zinc-700 font-bold text-gray-700 dark:text-zinc-300 min-w-[40px]" title="Bold">
                        B
                    </button>
                    <button onClick={() => applyFormat("italic")} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-zinc-700 italic text-gray-700 dark:text-zinc-300 min-w-[40px]" title="Italic">
                        I
                    </button>
                    <button onClick={() => applyFormat("monospace")} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-zinc-700 font-mono text-sm text-gray-700 dark:text-zinc-300 min-w-[40px]" title="Monospace">
                        &lt;/&gt;
                    </button>
                    <button onClick={() => applyFormat("script")} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-zinc-700 font-serif italic text-gray-700 dark:text-zinc-300 min-w-[40px]" title="Script">
                        Sc
                    </button>
                </div>

                {/* Text Area */}
                <textarea
                    ref={textareaRef}
                    className="w-full flex-grow p-6 bg-transparent border-none focus:ring-0 text-gray-900 dark:text-zinc-100 resize-none text-lg leading-relaxed font-sans"
                    placeholder="Write your masterpiece here..."
                    value={text}
                    onChange={handleTextChange}
                    onKeyDown={handleKeyDown}
                />

                {/* Footer / Status Bar */}
                <div className="bg-gray-50 dark:bg-zinc-900/50 p-4 border-t border-gray-200 dark:border-zinc-800 flex justify-between items-center">
                    <span className={`text-sm font-medium ${isOverLimit ? "text-red-500" : "text-gray-400"}`}>
                        {text.length} / {LONG_POST_LIMIT} characters
                    </span>

                    <button
                        onClick={copyToClipboard}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-black hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all"
                    >
                        {copied ? "Copied!" : "Copy Text"}
                    </button>
                </div>
            </div>

            {/* RIGHT SIDEBAR: EMOJIS */}
            <div className="md:w-64 flex-shrink-0 bg-white dark:bg-zinc-900 shadow-xl rounded-2xl border border-gray-200 dark:border-zinc-800 flex flex-col overflow-hidden">
                <div className="p-3 border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900/50">
                    <h3 className="text-sm font-semibold text-gray-700 dark:text-zinc-300 text-center">Emojis</h3>
                </div>
                <div className="flex-grow overflow-y-auto p-2">
                    <div className="grid grid-cols-5 gap-1">
                        {POPULAR_EMOJIS.map((emoji) => (
                            <button
                                key={emoji}
                                onClick={() => insertEmoji(emoji)}
                                className="aspect-square hover:bg-gray-100 dark:hover:bg-zinc-800 rounded flex items-center justify-center text-xl transition-colors"
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}
