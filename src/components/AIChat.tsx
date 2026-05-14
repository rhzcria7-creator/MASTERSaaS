import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { addLead } from '../services/leadService';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import BorderGlow from './react-bits/BorderGlow';

type Message = {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    isLeadDetected?: boolean;
};

export const AIChat = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: 'Olá! Sou seu assistente de inteligência. Se você precisar, posso extrair leads a partir de conversas. Basta me falar: "Crie um lead para a Maria da empresa Acme"'
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || !user) return;
        const currentInput = input;
        setInput('');
        
        const userMessage: Message = { id: Date.now().toString(), role: 'user', content: currentInput };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const apiMessages = [
                { role: 'system', content: 'Você é um assistente de inteligência em um CRM. Responda educadamente em português. Se o usuário pedir para criar um lead (fornecendo nome, empresa ou ambos), você deve EXTRAIR esses dados e RETORNAR ESTE EXATO FORMATO JSON, SOZINHO: {"type":"lead","name":"NOME AQUI","company":"EMPRESA AQUI"}. Caso contrário, apenas aja como um assistente normal.' },
                ...messages.map(m => ({ role: m.role, content: m.content })),
                { role: 'user', content: currentInput }
            ];

            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: apiMessages })
            });

            if (!res.ok) throw new Error("Erro de rede");
            const data = await res.json();
            const aiMessageContent = data.choices?.[0]?.message?.content || 'Desculpe, ocorreu um problema no processamento.';
            
            // Check if it's a JSON string meant for lead detection
            let isLeadDetected = false;
            let finalMsgContent = aiMessageContent;
            
            try {
                if (aiMessageContent.includes('"type":"lead"') || aiMessageContent.includes('"type": "lead"')) {
                    const parsed = JSON.parse(aiMessageContent);
                    if (parsed.type === "lead") {
                        await addLead(user.uid, {
                            name: parsed.name || "Lead Sem Nome",
                            phase: parsed.company ? `Prospect em ${parsed.company}` : "Descoberta",
                        });
                        isLeadDetected = true;
                        finalMsgContent = `🟢 Lead criado com sucesso no CRM: **${parsed.name}** ${parsed.company ? `(${parsed.company})` : ''}. Vá até a aba "Studio" para ver seus leads ativos.`;
                    }
                }
            } catch(e) {
                // Not JSON or parse failed, treat as normal text
            }

            setMessages(prev => [...prev, {
                id: Date.now().toString(),
                role: 'assistant',
                content: finalMsgContent,
                isLeadDetected
            }]);

        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, {
                id: Date.now().toString(),
                role: 'assistant',
                content: '⚠️ Ocorreu um erro de conexão com a IA.'
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto px-6 py-10 pb-44 h-full flex flex-col"
        >
            <div className="mb-6">
                <h2 className="text-4xl italic font-serif font-medium text-white tracking-tighter mb-2">Studio Intelligence</h2>
                <p className="text-[11px] font-bold text-primary uppercase tracking-[0.3em]">AI COMMAND CENTER</p>
            </div>
            
            <BorderGlow className="flex-1 overflow-hidden min-h-[400px]">
                <div className="flex flex-col h-full bg-zinc-950/40 backdrop-blur-md rounded-2xl relative">
                    <div className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
                        <AnimatePresence>
                            {messages.map((m) => (
                                <motion.div 
                                    key={m.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : ''}`}
                                >
                                    {m.role === 'assistant' && (
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 text-primary">
                                            <Bot size={20} />
                                        </div>
                                    )}
                                    <div className={`p-4 rounded-2xl max-w-[80%] ${
                                        m.role === 'user' 
                                            ? 'bg-white/10 text-white' 
                                            : m.isLeadDetected
                                                ? 'bg-green-500/10 border border-green-500/20 text-green-100'
                                                : 'bg-zinc-900 border border-white/5 text-white/80'
                                    }`}>
                                        <p className="text-sm font-medium leading-relaxed">{m.content}</p>
                                    </div>
                                    {m.role === 'user' && (
                                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-white/50">
                                            <User size={20} />
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                            {isLoading && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
                                     <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 text-primary">
                                            <Loader2 size={20} className="animate-spin" />
                                     </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="p-4 bg-zinc-900/50 border-t border-white/5 backdrop-blur-lg">
                        <div className="flex items-center gap-3 bg-zinc-950 rounded-xl border border-white/10 p-2">
                            <input 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Digite um comando para a inteligência..."
                                className="flex-1 bg-transparent border-none text-white focus:ring-0 text-sm px-4 outline-none placeholder:text-white/30"
                            />
                            <button 
                                onClick={handleSend}
                                disabled={isLoading || !input.trim()}
                                className="bg-primary/20 hover:bg-primary/40 text-primary p-3 rounded-lg flex items-center justify-center cursor-target transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </BorderGlow>
        </motion.div>
    );
};
