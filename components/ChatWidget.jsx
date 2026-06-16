"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";
import { getResponse, greeting, suggestions } from "@/lib/chatbot";
import { company } from "@/lib/site";

const WA = (text) =>
  `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(text || "Hi RMark, I'd like to know more about your IP services.")}`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chips, setChips] = useState(suggestions);
  const [messages, setMessages] = useState([{ from: "bot", text: greeting }]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (raw) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setInput("");
    setMessages((m) => [...m, { from: "user", text }]);
    setTyping(true);

    setTimeout(() => {
      const res = getResponse(text);
      setTyping(false);
      setMessages((m) => [
        ...m,
        { from: "bot", text: res.answer, handoff: res.handoff || /human|agent|team|whatsapp/i.test(text) },
      ]);
      setChips(res.chips && res.chips.length ? res.chips : suggestions);
    }, 600);
  };

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Chat with RMark"}
        className="fixed bottom-5 right-5 z-[60] w-14 h-14 rounded-full bg-[var(--color-gold)] text-white grid place-items-center shadow-xl shadow-[var(--color-gold-deep)]/40 hover:bg-[var(--color-gold-deep)] transition hover:scale-105"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white" />
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-5 z-[60] w-[min(380px,calc(100vw-2.5rem))] h-[min(580px,calc(100vh-8rem))] flex flex-col card !rounded-2xl overflow-hidden shadow-2xl pop-in">
          {/* Header */}
          <div className="bg-[var(--color-ink)] text-white px-5 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--color-gold)] grid place-items-center font-serif italic text-lg">R</div>
            <div className="flex-1">
              <p className="font-semibold text-[15px] leading-tight">RMark Assistant</p>
              <p className="text-xs text-white/60 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Typically replies instantly
              </p>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[var(--color-bg)] hide-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`bubble-in max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    m.from === "user"
                      ? "bg-[var(--color-ink)] text-white rounded-br-sm"
                      : "bg-[var(--color-surface)] border border-[var(--color-line)] text-[var(--color-ink-soft)] rounded-bl-sm"
                  }`}
                >
                  {m.text}
                  {m.handoff && (
                    <a
                      href={WA(messages.findLast?.((x) => x.from === "user")?.text)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 btn btn-gold !py-2 !px-3.5 !text-[13px] w-full justify-center"
                    >
                      <Phone size={14} /> Chat on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                  <Dot /> <Dot d={0.15} /> <Dot d={0.3} />
                </div>
              </div>
            )}
          </div>

          {/* Suggestion chips */}
          {chips?.length > 0 && (
            <div className="px-3 pt-2 flex gap-2 overflow-x-auto hide-scrollbar bg-[var(--color-bg)]">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={() => send(c)}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-[var(--color-gold-light)] text-[var(--color-gold-deep)] bg-[var(--color-gold-tint)] hover:bg-[var(--color-gold)] hover:text-white transition"
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="p-3 bg-[var(--color-bg)] border-t border-[var(--color-line)] flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about trademarks, patents…"
              className="flex-1 bg-[var(--color-surface)] border border-[var(--color-line)] rounded-full px-4 py-2.5 text-sm outline-none focus:border-[var(--color-gold)]"
            />
            <button type="submit" aria-label="Send" className="w-10 h-10 shrink-0 rounded-full bg-[var(--color-gold)] text-white grid place-items-center hover:bg-[var(--color-gold-deep)] transition">
              <Send size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function Dot({ d = 0 }) {
  return (
    <span
      className="w-2 h-2 rounded-full bg-[var(--color-muted)] animate-bounce"
      style={{ animationDelay: `${d}s` }}
    />
  );
}
