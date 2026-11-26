"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Settings,
  RefreshCw,
  Key,
  Check,
  ExternalLink,
  Copy,
  BookOpen
} from "lucide-react";
import { Message } from "@/lib/types";

interface ChatbotWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  initialQuery?: string;
}

const GROQ_MODELS = [
  { id: "openai/gpt-oss-120b", name: "GPT OSS 120B (High Reasoning - Recommended)" },
  { id: "openai/gpt-oss-20b", name: "GPT OSS 20B (Super Fast)" },
  { id: "openai/gpt-oss-safeguard-20b", name: "GPT OSS Safeguard 20B" },
  { id: "qwen/qwen3.8-27b", name: "Qwen 3.8 27B" },
];

const SUGGESTED_QUESTIONS = [
  "What is the Bhakti Sastri course syllabus?",
  "What are the admission requirements?",
  "Tell me about accommodation & prasadam at MI",
  "How to get a recommendation letter?",
  "Can I study Bhakti Vaibhava online?",
  "What is the ISKCON Disciple Course (IDC)?",
];

const WELCOME_MESSAGE: Message = {
  id: "welcome-1",
  role: "assistant",
  content: `Hare Krishna! 🙏 Welcome to the **Mayapur Institute for Higher Education & Training** AI Assistant.

I am here to guide you with:
• **Sastric Courses**: Bhakti Sastri, Bhakti Vaibhava, Bhaktivedanta, IDC, TTC, Upaniṣads
• **Admissions & Prerequisites**: 16 rounds, 4 regulative principles, recommendation letters
• **Campus Life**: Ashram accommodation, prasadam, daily schedule in Sri Dham Mayapur
• **Upcoming Batches**: Dates, fees, and enrollment guidelines

How may I assist your devotional study today?`,
  createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
};

export default function ChatbotWidget({ isOpen, onToggle, initialQuery }: ChatbotWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedModel, setSelectedModel] = useState("openai/gpt-oss-120b");
  const [userApiKey, setUserApiKey] = useState("");
  const [tempApiKey, setTempApiKey] = useState("");
  const [hasCopied, setHasCopied] = useState<string | null>(null);
  const [showTeaser, setShowTeaser] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Load saved API Key and preferred model from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedKey = localStorage.getItem("mi_groq_api_key") || "";
      const savedModel = localStorage.getItem("mi_groq_model") || "";
      
      if (savedKey) {
        setUserApiKey(savedKey);
        setTempApiKey(savedKey);
      }
      
      // Auto-migrate from any old llama model to gpt-oss model
      if (savedModel && !savedModel.includes("llama")) {
        setSelectedModel(savedModel);
      } else {
        setSelectedModel("openai/gpt-oss-120b");
        localStorage.setItem("mi_groq_model", "openai/gpt-oss-120b");
      }
    }
  }, []);

  // Handle external query trigger (e.g. from course card buttons)
  useEffect(() => {
    if (initialQuery && initialQuery.trim() !== "") {
      setInput(initialQuery);
      if (!isOpen) onToggle();
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [initialQuery]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setUserApiKey(tempApiKey.trim());
    if (typeof window !== "undefined") {
      localStorage.setItem("mi_groq_api_key", tempApiKey.trim());
      localStorage.setItem("mi_groq_model", selectedModel);
    }
    setShowSettings(false);
  };

  const handleClearChat = () => {
    if (confirm("Are you sure you want to reset the conversation?")) {
      setMessages([
        {
          ...WELCOME_MESSAGE,
          id: `welcome-${Date.now()}`,
          createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setHasCopied(id);
    setTimeout(() => setHasCopied(null), 2000);
  };

  const sendMessage = async (contentToSend?: string) => {
    const text = (contentToSend || input).trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    const assistantMsgId = `assistant-${Date.now()}`;
    const placeholderAssistant: Message = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages([...newMessages, placeholderAssistant]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(userApiKey ? { "x-groq-api-key": userApiKey } : {}),
        },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          model: selectedModel,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        let errorMsg = errorData.message || "Failed to communicate with AI server.";

        if (errorData.error === "API_KEY_REQUIRED") {
          errorMsg = `Groq API Key is required to chat. Please click the ⚙️ Settings icon at the top of this chat and enter your Groq API key or set GROQ_API_KEY in .env.local.`;
        }

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? { ...msg, content: `⚠️ ${errorMsg}`, error: true }
              : msg
          )
        );
        setIsLoading(false);
        return;
      }

      // Read SSE stream
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith("data: ")) {
              const payload = trimmed.slice(6);
              if (payload === "[DONE]") break;
              try {
                const parsed = JSON.parse(payload);
                if (parsed.text) {
                  accumulated += parsed.text;
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantMsgId ? { ...msg, content: accumulated } : msg
                    )
                  );
                }
              } catch {
                // ignore
              }
            }
          }
        }
      }
    } catch (err: any) {
      console.error("Streaming error:", err);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                content: "⚠️ An error occurred while generating a response. Please check your network or Groq API key.",
                error: true,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const modelDisplayName = selectedModel.includes("120b")
    ? "GPT OSS 120B"
    : selectedModel.includes("20b")
    ? "GPT OSS 20B"
    : selectedModel.replace("openai/", "");

  return (
    <>
      {/* Floating Launcher Button on Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50 flex items-end flex-col gap-3">
        {/* Teaser Bubble */}
        {!isOpen && showTeaser && (
          <div className="relative bg-white text-stone-800 px-4 py-2.5 rounded-2xl shadow-xl border border-amber-200/90 text-xs sm:text-sm font-medium animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-[240px]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTeaser(false);
              }}
              className="absolute -top-1.5 -right-1.5 bg-stone-200 hover:bg-stone-300 text-stone-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px]"
            >
              ✕
            </button>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="leading-snug">
                Hare Krishna! Have questions about <strong>Bhakti Sastri</strong> or admissions?
              </p>
            </div>
            {/* Triangle pointer */}
            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-amber-200/90 rotate-45" />
          </div>
        )}

        {/* The Action Button */}
        <button
          onClick={onToggle}
          className={`relative group flex items-center justify-center rounded-full p-4 shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            isOpen
              ? "bg-[#7B1113] text-white rotate-90"
              : "bg-gradient-to-r from-amber-600 via-amber-700 to-[#7B1113] text-white animate-pulse-glow"
          }`}
          aria-label={isOpen ? "Close Mayapur Institute Chat" : "Open Mayapur Institute Chat"}
        >
          {isOpen ? (
            <X className="w-6 h-6 transition duration-200" />
          ) : (
            <div className="flex items-center gap-2">
              <Bot className="w-7 h-7 text-amber-200" />
              <span className="hidden md:inline-block font-semibold text-sm pr-1">
                Ask MI Assistant
              </span>
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white" />
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Chat Window Modal / Drawer */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[95vw] sm:w-[440px] h-[640px] max-h-[85vh] bg-[#FCFDFD] rounded-3xl shadow-2xl border border-amber-200/80 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#7B1113] via-[#8B1417] to-amber-800 text-white p-4 shadow-md flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white/10 border border-amber-300/40 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-amber-200" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#7B1113]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif font-bold text-sm text-white leading-tight">
                    Mayapur Institute Assistant
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-amber-200/90">
                  <span className="font-semibold text-amber-300">Groq ({modelDisplayName})</span>
                  <span>•</span>
                  <span className="text-emerald-300">Online</span>
                </div>
              </div>
            </div>

            {/* Header Action Icons */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-1.5 rounded-full hover:bg-white/15 transition text-amber-200 ${
                  showSettings ? "bg-white/20 text-white" : ""
                }`}
                title="Chatbot & Groq Settings"
                aria-label="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={handleClearChat}
                className="p-1.5 rounded-full hover:bg-white/15 transition text-amber-200"
                title="Restart Conversation"
                aria-label="Reset"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={onToggle}
                className="p-1.5 rounded-full hover:bg-white/15 transition text-amber-200"
                title="Close Window"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Settings Overlay Drawer */}
          {showSettings && (
            <div className="bg-amber-50/95 border-b border-amber-200 p-4 space-y-3 text-xs animate-in slide-in-from-top-2 duration-150 shrink-0">
              <div className="flex items-center justify-between font-bold text-amber-950">
                <span className="flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-amber-700" />
                  Groq Model & API Key Configuration
                </span>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-stone-500 hover:text-stone-800"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                    Select Groq LLM Model:
                  </label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-600"
                  >
                    {GROQ_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[11px] font-semibold text-stone-700">
                      Groq API Key (Optional Override):
                    </label>
                    <a
                      href="https://console.groq.com/keys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-amber-700 hover:underline flex items-center gap-0.5"
                    >
                      Console <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <input
                    type="password"
                    placeholder="gsk_..."
                    value={tempApiKey}
                    onChange={(e) => setTempApiKey(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-600 font-mono"
                  />
                  <p className="text-[10px] text-stone-500 mt-1">
                    Stored in localStorage or loaded from .env.local.
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowSettings(false)}
                    className="px-3 py-1 bg-stone-200 hover:bg-stone-300 rounded-md text-stone-700 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-[#7B1113] hover:bg-[#5E0B0D] text-white rounded-md font-medium"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Quick Questions Strip */}
          <div className="bg-[#FAF7F0] border-b border-amber-200/50 px-3 py-2 overflow-x-auto no-scrollbar shrink-0 flex items-center gap-1.5 text-[11px]">
            <span className="text-stone-400 font-bold uppercase tracking-wider shrink-0 text-[10px] pl-1">
              Ask:
            </span>
            {SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(q)}
                disabled={isLoading}
                className="shrink-0 bg-white hover:bg-amber-100 text-stone-700 hover:text-amber-900 border border-amber-200/80 px-2.5 py-1 rounded-full transition shadow-xs disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs sm:text-sm">
            {messages.map((message) => {
              const isAssistant = message.role === "assistant";
              return (
                <div
                  key={message.id}
                  className={`flex gap-2.5 ${isAssistant ? "justify-start" : "justify-end"}`}
                >
                  {isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0 text-[#7B1113] mt-1 shadow-xs">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`space-y-1 max-w-[85%] ${isAssistant ? "items-start" : "items-end"}`}>
                    <div
                      className={`p-3.5 rounded-2xl shadow-sm text-xs sm:text-[13px] leading-relaxed relative group ${
                        isAssistant
                          ? message.error
                            ? "bg-rose-50 text-rose-900 border border-rose-200"
                            : "bg-white text-stone-800 border border-stone-200/80 rounded-tl-sm"
                          : "bg-gradient-to-r from-amber-700 to-[#7B1113] text-white rounded-tr-sm"
                      }`}
                    >
                      {/* Message Content Rendered with Paragraph Breaks */}
                      <div className="space-y-2 whitespace-pre-wrap">
                        {message.content ? (
                          message.content.split("\n\n").map((para, i) => (
                            <p key={i}>
                              {para.split("\n").map((line, j) => (
                                <React.Fragment key={j}>
                                  {line.includes("**") ? (
                                    <span
                                      dangerouslySetInnerHTML={{
                                        __html: line
                                          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                                          .replace(/•/g, "&bull;"),
                                      }}
                                    />
                                  ) : (
                                    line
                                  )}
                                  {j < line.length - 1 && <br />}
                                </React.Fragment>
                              ))}
                            </p>
                          ))
                        ) : (
                          <div className="flex items-center gap-1.5 text-stone-400 py-1">
                            <span className="w-2 h-2 rounded-full bg-amber-600 animate-bounce" />
                            <span
                              className="w-2 h-2 rounded-full bg-amber-600 animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            />
                            <span
                              className="w-2 h-2 rounded-full bg-amber-600 animate-bounce"
                              style={{ animationDelay: "0.4s" }}
                            />
                          </div>
                        )}
                      </div>

                      {/* Copy Action Button */}
                      {isAssistant && message.content && (
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition">
                          <button
                            onClick={() => handleCopy(message.content, message.id)}
                            className="p-1 rounded bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-800"
                            title="Copy reply"
                          >
                            {hasCopied === message.id ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 px-1 text-[10px] text-stone-400">
                      <span>{message.createdAt}</span>
                    </div>
                  </div>

                  {!isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-[#7B1113] text-amber-200 flex items-center justify-center shrink-0 mt-1 shadow-xs">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box Footer */}
          <div className="p-3 bg-white border-t border-stone-200/80 shrink-0 space-y-2">
            <div className="relative flex items-center bg-[#FAF8F5] border border-amber-300/80 rounded-2xl focus-within:ring-2 focus-within:ring-amber-600/40 focus-within:border-amber-600 transition shadow-inner">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Bhakti Sastri, eligibility, fees, campus..."
                rows={1}
                disabled={isLoading}
                className="w-full bg-transparent resize-none py-3 pl-4 pr-12 text-xs sm:text-sm text-stone-800 placeholder-stone-400 focus:outline-none max-h-28"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 p-2 rounded-xl bg-[#7B1113] hover:bg-[#5E0B0D] text-white disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[10px] text-stone-400 px-1">
              <span>Mayapur Institute Official AI Guide</span>
              <span className="flex items-center gap-1 text-amber-800 font-medium">
                <Sparkles className="w-3 h-3 text-amber-600" />
                Groq ({modelDisplayName})
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
