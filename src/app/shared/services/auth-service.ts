import { computed, inject, Service, signal } from '@angular/core';
import { SupabaseService } from './supabase-service';
import { User } from '@supabase/supabase-js';

/**
 * Handles sign up, login and logout and keeps the current user up to date.
 */
@Service()
export class AuthService {

    supabase = inject(SupabaseService).client;

    /** The logged-in user, or null if nobody is logged in. */
    user = signal<User | null>(null);

    /**
     * Name of the logged-in user: "Guest" for guests,
     * otherwise the name from the sign-up. Empty if nobody is logged in.
     */
    userName = computed(() => {
        const user = this.user();
        if (!user) return '';
        if (user.is_anonymous) return 'Guest';
        return user.user_metadata['name'] ?? '';
    });

    /**
     * Listens to auth changes (login, logout, page reload, token refresh)
     * and keeps the user signal up to date.
     */
    constructor() {
        this.supabase.auth.onAuthStateChange((_event, session) => {
            this.user.set(session?.user ?? null);
        });
    }

    /**
     * Registers a new user and saves the name in the user metadata.
     * @param email - Email address of the new user.
     * @param password - Password of the new user.
     * @param name - Full name of the new user.
     * @returns The Supabase error, or null on success.
     */
    async signUp(email: string, password: string, name: string) {
        const { error } = await this.supabase.auth.signUp({
            email,
            password,
            options: {
                data: {name}
            },
        });
        return error;
    }

    /**
     * Logs a user in with email and password.
     * @param email - Email address of the user.
     * @param password - Password of the user.
     * @returns The Supabase error, or null on success.
     */
    async logIn(email: string, password: string) {
        const { error } = await this.supabase.auth
        .signInWithPassword({email, password});
        return error;
    }

    /**
     * Logs in as a guest without an account (anonymous sign-in).
     * @returns The Supabase error, or null on success.
     */
    async logInAsGuest() {
        const { error } = await this.supabase.auth
        .signInAnonymously();
        return error;
    }

    /**
     * Logs the current user out.
     */
    async logOut() {
        await this.supabase.auth.signOut();
    }

    /**
     * Gets the current user directly from Supabase.
     * Waits for Supabase, so it is also correct right after a page reload,
     * when the user signal may still be null for a moment.
     * @returns The Supabase response with the user, or null if nobody is logged in.
     */
    async getUser() {
        return this.supabase.auth.getUser();
    }
}
