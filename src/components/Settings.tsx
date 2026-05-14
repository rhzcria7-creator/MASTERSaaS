import { useState } from 'react';
import { Link2, User } from 'lucide-react';
import BorderGlow from './react-bits/BorderGlow';
import { useAuth } from '../contexts/AuthContext';

export const Settings = () => {
    const { profile, updateUserProfile } = useAuth();
    const [linktree, setLinktree] = useState(profile?.linktreeUrl || '');
    const [name, setName] = useState(profile?.email || ''); // Assuming email for now as name placeholder
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        setSuccess(false);
        await updateUserProfile({ linktreeUrl: linktree });
        setSaving(false);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };
    
    return (
        <div className="p-6 md:p-10 max-w-4xl mx-auto flex flex-col gap-8">
            <h2 className="text-4xl font-serif italic font-black text-white/90">Configurações</h2>
            
            <section className="grid md:grid-cols-2 gap-6">
                <BorderGlow className="p-6 bg-zinc-900/50">
                    <div className="flex items-center gap-4 mb-4 text-primary">
                        <User size={24} />
                        <h3 className="text-xl font-bold">Perfil</h3>
                    </div>
                </BorderGlow>
                
                <BorderGlow className="p-6 bg-zinc-900/50">
                    <div className="flex items-center gap-4 mb-4 text-primary">
                        <Link2 size={24} />
                        <h3 className="text-xl font-bold">Linktree</h3>
                    </div>
                    <input 
                        type="text" 
                        value={linktree}
                        onChange={(e) => setLinktree(e.target.value)}
                        placeholder="linktr.ee/seuusuario"
                        className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none"
                    />
                    <button 
                        onClick={handleSave}
                        className={`mt-4 w-full text-white font-bold py-2 rounded-lg transition-all ${success ? 'bg-green-600 hover:bg-green-700' : 'bg-primary hover:bg-primary/90'}`}
                        disabled={saving}
                    >
                        {saving ? 'Salvando...' : success ? 'Salvo com sucesso!' : 'Salvar Linktree'}
                    </button>
                </BorderGlow>
            </section>
        </div>
    );
};
