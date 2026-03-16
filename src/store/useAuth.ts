import { create } from 'zustand';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

interface AuthState {
  user: User | null;
  role: 'admin' | 'user' | null;
  isAuthReady: boolean;
  isAuthModalOpen: boolean;
  setUser: (user: User | null) => void;
  setRole: (role: 'admin' | 'user' | null) => void;
  setAuthReady: (isReady: boolean) => void;
  toggleAuthModal: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  role: null,
  isAuthReady: false,
  isAuthModalOpen: false,
  setUser: (user) => set({ user }),
  setRole: (role) => set({ role }),
  setAuthReady: (isReady) => set({ isAuthReady: isReady }),
  toggleAuthModal: () => set((state) => ({ isAuthModalOpen: !state.isAuthModalOpen })),
}));

let unsubscribeRole: (() => void) | null = null;

// Initialize auth listener
onAuthStateChanged(auth, async (user) => {
  useAuth.getState().setUser(user);
  
  if (unsubscribeRole) {
    unsubscribeRole();
    unsubscribeRole = null;
  }

  if (user) {
    // Ensure user document exists in Firestore
    const userRef = doc(db, 'users', user.uid);
    try {
      const userDoc = await getDoc(userRef);
      if (!userDoc.exists()) {
        const userData: Record<string, any> = {
          uid: user.uid,
          createdAt: new Date().toISOString(),
          role: 'user' // Default role
        };
        
        if (user.email) userData.email = user.email;
        if (user.phoneNumber) userData.phoneNumber = user.phoneNumber;
        if (user.displayName) userData.displayName = user.displayName;

        await setDoc(userRef, userData);
      }
      
      // Listen to user document for role changes
      unsubscribeRole = onSnapshot(userRef, (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          useAuth.getState().setRole(data.role || 'user');
        }
      });
      
    } catch (error) {
      console.error('Error ensuring user document:', error);
    }
  } else {
    useAuth.getState().setRole(null);
  }
  
  useAuth.getState().setAuthReady(true);
});
