import React, { useState, useEffect, useRef, useMemo } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import { ChatMessage, UserProfile } from "../types";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, ChevronLeft, Search, Paperclip, CheckCheck, Check, Smile, UserCircle } from "lucide-react";

interface ChatOverlayProps {
  activeTab: string;
}

export const ChatOverlay: React.FC<ChatOverlayProps> = ({ activeTab }) => {
  const { user, profile } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Se o usuário estiver na aba cheia de Chat, não exibe o overlay para evitar duplicidade
  if (activeTab === "chat" || !user) return null;

  // Carregar lista de usuários para escolher
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .neq("id", user.id);
        if (!error && data) {
          setUsers(data);
        }
      } catch (e) {
        console.warn("Falha ao buscar usuários no overlay de chat:", e);
      }
    };
    fetchUsers();
  }, [user.id]);

  // Carregar mensagens quando uma conversa for selecionada
  useEffect(() => {
    if (!selectedUserId || !user.id) {
      setMessages([]);
      return;
    }

    const fetchMessages = async () => {
      setLoadingMessages(true);
      try {
        const { data, error } = await supabase
          .from("messages")
          .select("*")
          .or(`and(sender_id.eq.${user.id},recipient_id.eq.${selectedUserId}),and(sender_id.eq.${selectedUserId},recipient_id.eq.${user.id})`)
          .order("created_at", { ascending: true })
          .limit(50);

        if (!error && data) {
          setMessages(data);
        }
      } catch (e) {
        console.warn("Falha ao carregar mensagens no overlay:", e);
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchMessages();

    // Inscrever em atualizações em tempo real para as mensagens
    const channel = supabase
      .channel(`overlay_chat_${selectedUserId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
        },
        (payload) => {
          const msg = payload.new as ChatMessage;
          const isRelevant = 
            (msg.sender_id === user.id && msg.recipient_id === selectedUserId) ||
            (msg.sender_id === selectedUserId && msg.recipient_id === user.id);
          
          if (isRelevant) {
            setMessages(prev => {
              if (prev.some(m => m.id === msg.id)) return prev;
              return [...prev, msg];
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedUserId, user.id]);

  // Rolar para baixo nas mensagens
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, selectedUserId]);

  // Função para enviar mensagem
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim() || !selectedUserId || !user.id) return;

    const text = newMessage.trim();
    setNewMessage("");

    // Inserção otimista local
    const tempId = "temp-" + Date.now();
    const optimisticMsg: ChatMessage = {
      id: tempId,
      sender_id: user.id,
      recipient_id: selectedUserId,
      content: text,
      is_private: false,
      created_at: new Date().toISOString()
    };
    setMessages(prev => [...prev, optimisticMsg]);

    try {
      const { error } = await supabase
        .from("messages")
        .insert({
          sender_id: user.id,
          recipient_id: selectedUserId,
          content: text
        });

      if (error) {
        console.error("Erro ao enviar mensagem no overlay:", error);
        // Remove otimista se falhar
        setMessages(prev => prev.filter(m => m.id !== tempId));
      }
    } catch (err) {
      console.warn("Falha ao salvar no Supabase:", err);
    }
  };

  const selectedProfile = useMemo(() => {
    return users.find(u => u.id === selectedUserId);
  }, [users, selectedUserId]);

  const filteredUsers = useMemo(() => {
    return users.filter(u => 
      (u.full_name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.cargo || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.setor || "").toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end pointer-events-none select-none">
      
      {/* Janela de Chat Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="w-80 sm:w-96 h-[480px] bg-white rounded-3xl border-t-4 border-t-[#F29222] border-x border-b border-emerald-800/15 shadow-2xl flex flex-col overflow-hidden mb-4 pointer-events-auto select-text"
          >
            {/* Header da Janela de Chat */}
            <div className="px-4 py-3 bg-[#FAF9F6] border-b border-slate-100 flex items-center justify-between select-none shrink-0 relative">
              {selectedUserId ? (
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    onClick={() => setSelectedUserId("")}
                    className="p-1 hover:bg-slate-200/60 rounded-lg text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="size-8 rounded-full bg-emerald-50 border border-emerald-100/50 flex items-center justify-center font-bold text-xs text-[#075618] shrink-0">
                      {(selectedProfile?.full_name || "IA")[0].toUpperCase()}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-black text-slate-800 truncate">
                        {selectedProfile?.full_name || "Colega Cedro"}
                      </span>
                      <span className="text-[9px] text-[#075618] font-bold uppercase tracking-wider truncate">
                        {selectedProfile?.cargo || "Colaborador"}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="size-2 bg-[#F29222] rounded-full animate-pulse shadow-sm shadow-[#F29222]/30" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                    Mensagens Rápidas
                  </span>
                </div>
              )}

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-slate-200/50 text-slate-400 hover:text-slate-600 rounded-lg transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Corpo da Janela */}
            <div className="flex-1 min-h-0 flex flex-col bg-white">
              {selectedUserId ? (
                /* MODO: Conversa Ativa */
                <>
                  <div 
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-slate-50/50"
                  >
                    {loadingMessages ? (
                      <div className="flex items-center justify-center h-full">
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider animate-pulse">Carregando mensagens...</span>
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center px-4">
                        <div className="size-10 rounded-full bg-emerald-50 border border-emerald-150 flex items-center justify-center text-[#075618] mb-2">
                          <MessageSquare size={16} />
                        </div>
                        <p className="text-[11px] font-extrabold text-slate-800 uppercase tracking-wide">Sem mensagens ainda</p>
                        <p className="text-[10px] text-slate-400 mt-1 max-w-[200px]">Inicie o diálogo enviando uma mensagem direta abaixo.</p>
                      </div>
                    ) : (
                      messages.map((msg) => {
                        const isMe = msg.sender_id === user.id;
                        return (
                          <div 
                            key={msg.id} 
                            className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                          >
                            <div className={`max-w-[80%] rounded-2xl p-3 shadow-3xs relative text-xs ${
                              isMe 
                                ? "bg-[#075618] text-white rounded-br-none" 
                                : "bg-white border border-slate-200 text-slate-800 rounded-bl-none"
                            }`}>
                              <p className="leading-relaxed whitespace-pre-wrap font-medium">{msg.content}</p>
                              <div className={`flex items-center justify-end gap-1 mt-1 text-[9px] ${isMe ? "text-emerald-200" : "text-slate-400"}`}>
                                <span>
                                  {msg.created_at ? new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}
                                </span>
                                {isMe && (
                                  msg.id.startsWith("temp-") ? (
                                    <Check size={10} />
                                  ) : (
                                    <CheckCheck size={10} />
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Input de Envio de Mensagem */}
                  <form 
                    onSubmit={handleSendMessage} 
                    className="p-2 border-t border-slate-100 flex items-center gap-1.5 bg-[#FAF9F6] shrink-0"
                  >
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Sua mensagem..."
                      className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#075618] transition-colors font-semibold shadow-2xs"
                    />
                    <button
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="size-8.5 rounded-xl bg-[#075618] hover:bg-[#03440c] text-white flex items-center justify-center disabled:opacity-40 disabled:hover:bg-[#075618] transition-all cursor-pointer shrink-0"
                    >
                      <Send size={14} />
                    </button>
                  </form>
                </>
              ) : (
                /* MODO: Listagem de Usuários / Contatos */
                <div className="flex-1 flex flex-col min-h-0">
                  {/* Caixa de Busca */}
                  <div className="p-3 border-b border-slate-100 shrink-0">
                    <div className="relative">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Buscar colega no laboratório..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-50 pl-8.5 pr-3 py-1.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-[#075618] font-semibold transition-all"
                      />
                    </div>
                  </div>

                  {/* Lista de Contatos */}
                  <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar bg-slate-50/20">
                    {filteredUsers.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <UserCircle size={28} className="text-slate-300" />
                        <p className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wide mt-1">Ninguém encontrado</p>
                      </div>
                    ) : (
                      filteredUsers.map((u) => (
                        <button
                          key={u.id}
                          onClick={() => setSelectedUserId(u.id)}
                          className="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-100/70 text-left transition-colors cursor-pointer group"
                        >
                          <div className="size-9 rounded-full bg-emerald-50 border border-emerald-100/50 flex items-center justify-center font-bold text-xs text-[#075618] shrink-0">
                            {(u.full_name || "IA")[0].toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-black text-slate-800 group-hover:text-[#075618] transition-colors truncate">
                              {u.full_name || "Colega Cedro"}
                            </h4>
                            <p className="text-[10px] text-slate-400 font-semibold truncate leading-tight mt-0.5">
                              {u.cargo || "Profissional"} &bull; {u.setor || "NIT"}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão Flutuante (Bubble Trigger) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto select-none size-14 rounded-full bg-[#075618] hover:bg-[#03440c] text-white flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 border-2 border-white cursor-pointer relative z-[100] transition-all group duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Chat de Comunicação"
      >
        <MessageSquare size={22} className="transition-transform group-hover:rotate-6 duration-300" />
        
        {/* Pulsating badge indicator */}
        <span className="absolute top-0.5 right-0.5 size-3 bg-[#F29222] rounded-full border border-white animate-pulse" />
      </motion.button>
    </div>
  );
};
