import { supabase } from "./supabaseClient";

class UserService {
    async createUserProfile(userData) {
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            throw new Error("Authentication required: Unable to create profile");
        }

        if (user.id !== userData.user_id) {
            throw new Error("Unauthorized: User ID mismatch");
        }

        const { data, error } = await supabase
            .from("userprofile")
            .insert([userData])
            .select();

        if (error) throw new Error(error.message);
        return data ? data[0] : null;
    }

    async getUserProfile(userId) {
        const { data, error } = await supabase
            .from("userprofile")
            .select("*")
            .eq("user_id", userId)
            .single();

        if (error) {
            console.error("Profile fetch error:", error.message);
            throw new Error(error.message);
        }

        return data;
    }

    async listAllUsers() {
        const { data, error } = await supabase
            .from("userprofile")
            .select("*");

        if (error) throw new Error(error.message);
        return data;
    }

    async updateUserProfile(userId, updates) {
        const { data, error } = await supabase
            .from("userprofile")
            .update(updates)
            .eq("user_id", userId)
            .select();

        if (error) throw new Error(error.message);
        return data ? data[0] : null;
    }
}

export const userService = new UserService();