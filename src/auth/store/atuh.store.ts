import type { User } from '@/interfaces/user.interface';
import { create } from 'zustand'
import { loginAction } from '../actions/login.action';
import { checkAuthAction } from '../actions/check-auth';
import { registerAction } from '../actions/register.action';

type AuthStatus = 'authenticated' | 'checking' | 'not-authenticated';

type AuthState = {
    //properties
    user: User | null,
    token: string | null,
    authStatus: AuthStatus,
    //getters
    isAdmin: ()=> boolean,

    //actions
    login: (email:string, password:string) => Promise<boolean>
    logout: () => void
    register: (fullName:string, email:string, password:string) => Promise<boolean>
    checkAuthStatus: () => Promise<boolean>
};

export const useAuthStore = create<AuthState>()((set, get) => ({

    //implementacion del store

    user: null,
    token: null,
    authStatus: 'checking',

    //gettets

    isAdmin: () => {
        const roles = get().user?.roles || [];
        return roles.includes('admin');
    },

    login: async (email:string, password:string) => {
        console.log({email, password});
        try {
            const data = await loginAction(email, password);
            set({user: data.user, token: data.token, authStatus: 'authenticated'});
            localStorage.setItem('token', data.token);
            return true;
            
        } catch {
            set({user: null, token: null, authStatus: 'not-authenticated'});
            localStorage.removeItem('token');
            return false;        
        }

    },

    logout: () => {
        set({user: null, token: null, authStatus: 'not-authenticated'});
        localStorage.removeItem('token');
    },
    register: async (fullName, email, password) => {
        try {
            const data = await registerAction(fullName, email, password);
            set({user: data.user, token: data.token, authStatus: 'authenticated'});
            localStorage.setItem('token', data.token);
            return true;
        } catch {
            set({user: null, token: null, authStatus: 'not-authenticated'});
            localStorage.removeItem('token');
            return false;        
        }
    },
    checkAuthStatus: async () => {
        try {
            const {user, token } = await checkAuthAction();
            set({user, token, authStatus: 'authenticated'});
            return true;
        } catch {
            set({user: undefined, token:undefined, authStatus: 'not-authenticated'});
            return false;
        }
    }
}))