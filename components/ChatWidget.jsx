"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { getResponse, greeting, suggestions } from "@/lib/chatbot";
import { LogoMark } from "./Logo";
import { company } from "@/lib/site";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const WA = (text) =>
  `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(text || "Hi TrademarkIndia, I would like to know more about your IP services.")}`;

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
        { from: "bot", text: res.answer, handoff: res.handoff || /human|agent|team|whatsapp/i.test(text), q: text },
      ]);
      setChips(res.chips && res.chips.length ? res.chips : suggestions);
    }, 600);
  };

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Chat with TrademarkIndia"}
        className="fixed bottom-20 lg:bottom-5 right-5 z-[60] w-15 h-15 w-[60px] h-[60px] rounded-full grid place-items-center transition hover:scale-105"
        style={{ background: "linear-gradient(135deg, var(--color-gold-light), var(--color-gold-deep))", boxShadow: "0 12px 36px -8px rgba(212,175,55,0.6)" }}
      >
        {!open && <span className="absolute inset-0 rounded-full ping-ring" style={{ background: "rgba(212,175,55,0.4)" }} />}
        <span className="relative text-[#161200]">{open ? <X size={26} /> : <MessageCircle size={26} />}</span>
        {!open && <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[var(--color-bg)]" />}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-[8.5rem] lg:bottom-24 right-5 z-[60] w-[min(390px,calc(100vw-2.5rem))] h-[min(600px,calc(100vh-11rem))] lg:h-[min(600px,calc(100vh-8rem))] flex flex-col rounded-3xl overflow-hidden shadow-2xl pop-in grad-border">
          {/* Header */}
          <div className="px-5 py-4 flex items-center gap-3 border-b border-[var(--color-line)] bg-[var(--color-panel-2)]">
            <div className="relative w-11 h-11 rounded-full grid place-items-center bg-[var(--color-bg)] border border-[rgba(212,175,55,0.4)]"><LogoMark className="w-7 h-7" /></div>
            <div className="flex-1">
              <p className="font-semibold text-[15px] leading-tight text-[var(--color-ink)]">TrademarkIndia Assistant</p>
              <p className="text-xs text-[var(--color-muted)] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Typically replies instantly
              </p>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[var(--color-bg)] hide-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`bubble-in max-w-[82%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    m.from === "user"
                      ? "text-[#161200] rounded-br-md font-medium"
                      : "bg-[var(--color-panel)] border border-[var(--color-line)] text-[var(--color-ink-soft)] rounded-bl-md"
                  }`}
                  style={m.from === "user" ? { background: "linear-gradient(135deg, var(--color-gold-light), var(--color-gold))" } : undefined}
                >
                  {m.text}
                  {m.handoff && (
                    <a
                      href={WA(m.q)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 btn btn-gold !py-2 !px-3.5 !text-[13px] w-full justify-center"
                    >
                      <WhatsAppIcon size={14} /> Chat on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-[var(--color-panel)] border border-[var(--color-line)] rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
                  <Dot /> <Dot d={0.15} /> <Dot d={0.3} />
                </div>
              </div>
            )}
          </div>

          {/* Suggestion chips */}
          {chips?.length > 0 && (
            <div className="px-3 pt-2.5 flex gap-2 overflow-x-auto hide-scrollbar bg-[var(--color-bg)]">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={() => send(c)}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-[rgba(212,175,55,0.3)] text-[var(--color-gold-light)] bg-[var(--color-gold-tint)] hover:bg-[var(--color-gold)] hover:text-[#161200] transition"
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="p-3 bg-[var(--color-bg)] border-t border-[var(--color-line)] flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about trademarks, patents..."
              className="flex-1 bg-[var(--color-panel)] border border-[var(--color-line)] rounded-full px-4 py-2.5 text-sm text-[var(--color-ink)] outline-none focus:border-[var(--color-gold)] placeholder:text-[var(--color-muted)]"
            />
            <button type="submit" aria-label="Send" className="w-10 h-10 shrink-0 rounded-full grid place-items-center text-[#161200] transition hover:scale-105" style={{ background: "linear-gradient(135deg, var(--color-gold-light), var(--color-gold-deep))" }}>
              <Send size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function Dot({ d = 0 }) {
  return <span className="w-2 h-2 rounded-full bg-[var(--color-muted)] animate-bounce" style={{ animationDelay: `${d}s` }} />;
}
