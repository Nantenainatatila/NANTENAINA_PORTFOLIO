import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import FormattedText from "./FormattedText";
import "./ChatAssistant.css";

const API_URL = import.meta.env.VITE_CHAT_API_URL;

const suggestions = [
  "Présente son parcours",
  "Quels sont ses projets ?",
  "Quelles technologies maîtrise-t-il ?",
  "Peut-il travailler sur une API REST ?",
];

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "model",
      text: "Bonjour ! Je suis l'assistant de Nantenaina. Je peux vous présenter son parcours, ses projets et ses compétences, ou répondre à des questions techniques sur le développement web. Que souhaitez-vous savoir ?",
    },
  ]);
  const messagesRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const box = messagesRef.current;
    box?.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    // Sur téléphone, on attend que le visiteur touche le champ avant d'ouvrir le clavier
    if (isOpen && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [isOpen]);

  // Téléphone : le panneau suit la zone réellement visible quand le clavier s'affiche
  useEffect(() => {
    const view = window.visualViewport;
    if (!isOpen || !view) return;
    const root = document.documentElement;
    const update = () => {
      const keyboard = Math.max(0, window.innerHeight - view.height - view.offsetTop);
      root.style.setProperty("--chat-height", `${view.height}px`);
      root.style.setProperty("--chat-bottom", `${keyboard}px`);
      const box = messagesRef.current;
      if (box) box.scrollTop = box.scrollHeight;
    };
    update();
    view.addEventListener("resize", update);
    view.addEventListener("scroll", update);
    return () => {
      view.removeEventListener("resize", update);
      view.removeEventListener("scroll", update);
      root.style.removeProperty("--chat-height");
      root.style.removeProperty("--chat-bottom");
    };
  }, [isOpen]);

  async function sendMessage(value = input) {
    const text = value.trim();
    if (!text || isLoading) return;

    if (!API_URL) {
      setError("L'assistant n'est pas encore configuré. L'URL du Worker manque dans VITE_CHAT_API_URL.");
      return;
    }

    const nextMessages = [...messages, { role: "user", text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((message) => message.role === "user" || message.role === "model")
            .slice(-10)
            .map(({ role, text: messageText }) => ({ role, text: messageText })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Le service IA est temporairement indisponible.");
      }
      if (!data.reply) throw new Error("Gemini n'a pas retourné de réponse. Réessayez.");

      setMessages((current) => [...current, { role: "model", text: data.reply }]);
    } catch (requestError) {
      setError(requestError.message || "Impossible de joindre l'assistant. Vérifiez votre connexion.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <>
      {!isOpen && (
        <button
          className="chat-launcher"
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Ouvrir l'assistant IA"
          title="Discuter avec l'assistant IA"
        >
          <MessageCircle size={25} />
          <span className="chat-launcher__dot" />
        </button>
      )}

      {isOpen && (
        <section className="chat-panel chat-panel--expanded" aria-label="Assistant IA" aria-live="polite">
          <header className="chat-header">
            <div className="chat-header__identity">
              <span className="chat-header__avatar"><Bot size={23} /></span>
              <span>
                <strong>Assistant de Nantenaina</strong>
                <small><span className="chat-status-dot" /> En ligne avec Gemini</small>
              </span>
            </div>
            <button className="chat-icon-button" type="button" onClick={() => setIsOpen(false)} aria-label="Fermer le chat">
              <X size={21} />
            </button>
          </header>

          <div className="chat-messages" aria-label="Conversation" ref={messagesRef}>
            <div className="chat-intro"><Sparkles size={14} /> Posez-moi vos questions</div>
            {messages.map((message, index) => (
              <div className={`chat-message chat-message--${message.role}`} key={`${index}-${message.role}`}>
                {message.role === "model" && <span className="chat-message__avatar"><Bot size={16} /></span>}
                <div className="chat-bubble">
                  {message.role === "model" ? <FormattedText text={message.text} /> : message.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="chat-message chat-message--model">
                <span className="chat-message__avatar"><Bot size={16} /></span>
                <p className="chat-bubble chat-typing"><i /><i /><i /></p>
              </div>
            )}
            {error && <p className="chat-error" role="alert">{error}</p>}
            {messages.length === 1 && !isLoading && (
              <div className="chat-suggestions">
                {suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)}>{suggestion}</button>
                ))}
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Écrivez votre question..."
              aria-label="Votre message"
              maxLength={1000}
              disabled={isLoading}
            />
            <button type="submit" disabled={!input.trim() || isLoading} aria-label="Envoyer le message">
              <Send size={18} />
            </button>
          </form>
          <p className="chat-disclaimer">Les réponses IA peuvent contenir des erreurs. Pour contacter Nantenaina directement, utilisez la section Contact.</p>
        </section>
      )}
    </>
  );
}