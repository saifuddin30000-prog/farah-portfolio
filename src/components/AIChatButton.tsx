"use client";
import { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";

export default function AIChatButton() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: "assistant", content: "Hi! I'm Farah's AI assistant. Ask me anything about her skills or projects!" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, something went wrong." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <div className={`glass-card w-80 md:w-96 rounded-2xl mb-4 overflow-hidden shadow-2xl transition-all duration-300 origin-bottom-right ${
          isChatOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}>
        <div className="bg-[var(--primary)] text-white px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 font-semibold"><MessageSquare size={18} /> AI Assistant</div>
          <button onClick={() => setIsChatOpen(false)}><X size={18} /></button>
        </div>

        <div className="h-72 overflow-y-auto p-4 space-y-4 bg-[var(--bg-main)]">
           {messages.map((m, i) => (
             <div key={i} className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
               <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 ${m.role === "user" ? "bg-gray-600" : "bg-[var(--primary)]"}`}>
                  {m.role === "user" ? "U" : <MessageSquare size={14} />}
               </div>
               <div className={`p-3 rounded-2xl text-sm ${
                 m.role === "user" ? "bg-gray-700 text-white rounded-tr-none" : "bg-[#14090c] border border-[var(--border-color)] rounded-tl-none text-[var(--text-main)]"
               }`}>
                 {m.content}
               </div>
             </div>
           ))}
           {isLoading && <div className="text-xs text-[var(--text-muted)] animate-pulse">AI is typing...</div>}
        </div>

        <form onSubmit={handleChatSubmit} className="p-3 bg-[#14090c] border-t border-[var(--border-color)]">
          <div className="flex items-center gap-2 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl px-3 py-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about my skills..." className="flex-1 bg-transparent border-none outline-none text-sm text-[var(--text-main)] placeholder-[var(--text-muted)]" />
            <button type="submit" disabled={isLoading} className="text-[var(--primary)] hover:opacity-70 p-1 disabled:opacity-50">
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>

      <button onClick={() => setIsChatOpen(!isChatOpen)} className="w-14 h-14 bg-[var(--primary)] rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-all">
        <MessageSquare size={24} />
      </button>
    </div>
  );
}