import { supabase } from "./supabaseClient";

class AuthService {
    async signInWithGoogle() {
        const { data, error } = await supabase.auth.signInWithOAuth({ provider: "google" });
        if (error) throw new Error(error.message);
        console.log(data);
        return data
    }

    async signInWithEmail(email) {
        const { data, error } = await supabase.auth.signInWithOtp({
            email,
            options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw new Error(error.message);
        return data.user;
    }

    async signInWithPhone(phone) {
        const { data, error } = await supabase.auth.signInWithOtp({ phone });
        if (error) throw new Error(error.message);
        return data.user;
    }

    async signUp(email, password, phone, username, bio, collegeName) {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        });
    
        if (error) throw new Error(error.message);
        return data.user;
    }


    async verifyOtp(phone, otp) {
        const { data, error } = await supabase.auth.verifyOtp({
            phone,
            token: otp,
            type: "sms",
        });
        if (error) throw new Error(error.message);
        return data.user;
    }

    async getSession() {
        const { data } = await supabase.auth.getSession();
        return data;
    }

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw new Error(error.message);
    }

    onAuthStateChange(callback) {
        return supabase.auth.onAuthStateChange(callback);
    }

     isValidEmail(email) {
        // Regular expression for validating an email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

export const authService = new AuthService();