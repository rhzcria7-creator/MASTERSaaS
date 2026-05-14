import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

export type UserPlan = 'free' | 'pro' | 'max' | 'none';
export type UserRole = 'user' | 'admin';

export interface UserProfile {
  email: string;
  role: UserRole;
  plan: UserPlan;
  linktreeUrl?: string;
  createdAt: any;
  updatedAt: any;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserPlan: (plan: UserPlan) => Promise<void>;
  updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  signInWithGoogle: async () => {},
  signInWithEmail: async () => {},
  signUpWithEmail: async () => {},
  logout: async () => {},
  updateUserPlan: async () => {},
  updateUserProfile: async () => {},
  error: null,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            setProfile(userDoc.data() as UserProfile);
          } else {
            // First time login
            const newProfile: UserProfile = {
              email: currentUser.email || '',
              role: 'user',
              plan: 'none',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            };
            await setDoc(doc(db, 'users', currentUser.uid), newProfile);
            setProfile(newProfile);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}`);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleAuth = async (authAction: () => Promise<any>) => {
    try {
      setError(null);
      await authAction();
    } catch (e: any) {
      console.error(e);
      const errorCode = e.code || '';
      let errorMsg = e.message || 'Falha na autenticação';
      
      if (errorCode === 'auth/operation-not-allowed' || errorMsg.includes('auth/operation-not-allowed')) {
        errorMsg = 'Este método de login não está ativado. Vá até o painel do Firebase > Authentication > Sign-in method e ative Email/Password ou Google.';
      } else if (errorCode === 'auth/invalid-credential' || errorMsg.includes('auth/invalid-credential')) {
        errorMsg = 'Email ou senha incorretos.';
      } else if (errorCode === 'auth/email-already-in-use' || errorMsg.includes('auth/email-already-in-use')) {
        errorMsg = 'Este email já está sendo usado. Tente fazer login em vez de criar conta.';
      } else if (errorCode === 'auth/user-not-found' || errorMsg.includes('auth/user-not-found')) {
        errorMsg = 'Usuário não encontrado.';
      } else if (errorCode === 'auth/wrong-password' || errorMsg.includes('auth/wrong-password')) {
        errorMsg = 'Senha incorreta.';
      } else if (errorCode === 'auth/too-many-requests' || errorMsg.includes('auth/too-many-requests')) {
        errorMsg = 'Muitas tentativas de login malsucedidas. Tente novamente mais tarde.';
      }
      setError(errorMsg);
    }
  };

  const signInWithGoogle = () => handleAuth(async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  });

  const signInWithEmail = (email: string, pass: string) => handleAuth(async () => {
    await signInWithEmailAndPassword(auth, email, pass);
  });

  const signUpWithEmail = (email: string, pass: string) => handleAuth(async () => {
    await createUserWithEmailAndPassword(auth, email, pass);
  });

  const logout = async () => {
    await signOut(auth);
  };

  const updateUserPlan = async (plan: UserPlan) => {
    if (!user || !profile) return;
    try {
      setLoading(true);
      await updateDoc(doc(db, 'users', user.uid), {
        plan,
        updatedAt: serverTimestamp(),
      });
      const updatedDoc = await getDoc(doc(db, 'users', user.uid));
      if (updatedDoc.exists()) {
        setProfile(updatedDoc.data() as UserProfile);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    } finally {
      setLoading(false);
    }
  };

  const updateUserProfile = async (data: Partial<UserProfile>) => {
    if (!user || !profile) return;
    try {
      setLoading(true);
      await updateDoc(doc(db, 'users', user.uid), {
        ...data,
        updatedAt: serverTimestamp(),
      });
      const updatedDoc = await getDoc(doc(db, 'users', user.uid));
      if (updatedDoc.exists()) {
        setProfile(updatedDoc.data() as UserProfile);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signInWithGoogle, signInWithEmail, signUpWithEmail, logout, updateUserPlan, updateUserProfile, error }}>
      {children}
    </AuthContext.Provider>
  );
};
