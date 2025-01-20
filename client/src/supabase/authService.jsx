import { supabase } from "./supabaseClient";

class AuthService {
    async signInWithGoogle() {
        const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
        if (error) throw new Error(error.message);
    }

    async signInWithEmail(email) {
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw new Error(error.message);
    }

    async signInWithPhone(phone) {
        const { error } = await supabase.auth.signInWithOtp({ phone });
        if (error) throw new Error(error.message);
    }

    async verifyOtp(phone, otp) {
        const { error } = await supabase.auth.verifyOtp({
            phone,
            token: otp,
            type: "sms",
        });
        if (error) throw new Error(error.message);
    }


    async getSession() {
        const { data } = await supabase.auth.getSession();
        return data.session;
    }

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw new Error(error.message);
    }

    onAuthStateChange(callback) {
        return supabase.auth.onAuthStateChange(callback);
    }
}

export const authService = new AuthService();
