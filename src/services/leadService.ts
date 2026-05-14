import { db } from '../lib/firebase';
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc, query, where, orderBy, serverTimestamp, onSnapshot } from 'firebase/firestore';

export interface Lead {
  id: string;
  name: string;
  phase: string;
  createdAt: any;
  userId: string;
}

export const getLeads = async (userId: string) => {
  if (!userId) return [];
  const q = query(
    collection(db, 'leads'),
    where('userId', '==', userId)
  );
  try {
    const snapshot = await getDocs(q);
    const leads = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead));
    return leads.sort((a, b) => {
      const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return timeB - timeA;
    });
  } catch (error) {
    console.error("Firestore error in getLeads:", error);
    return [];
  }
};

export const subscribeToLeads = (userId: string, callback: (leads: Lead[]) => void) => {
  if (!userId) {
    callback([]);
    return () => {};
  }
  const q = query(
    collection(db, 'leads'),
    where('userId', '==', userId)
  );
  return onSnapshot(q, (snapshot) => {
    const leads = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead));
    leads.sort((a, b) => {
      const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return timeB - timeA;
    });
    callback(leads);
  }, (error) => {
    console.error("Firestore error in subscribeToLeads:", error);
    callback([]);
  });
};

export const addLead = async (userId: string, lead: Omit<Lead, 'id' | 'createdAt' | 'userId'>) => {
  return await addDoc(collection(db, 'leads'), {
    ...lead,
    userId,
    createdAt: serverTimestamp(),
  });
};

export const updateLead = async (leadId: string, updates: Partial<Lead>) => {
  return await updateDoc(doc(db, 'leads', leadId), updates);
};

export const deleteLead = async (leadId: string) => {
  return await deleteDoc(doc(db, 'leads', leadId));
};
