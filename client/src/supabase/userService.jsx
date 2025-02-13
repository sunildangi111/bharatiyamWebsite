import { supabase } from "./supabaseClient";
import { v4 as uuidv4 } from 'uuid';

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
        const formattedUserId = uuidv4(userId);

        console.log("Fetching profile for user_id:", userId);
        console.log("Fetching profile for user_id:", userId, typeof userId);

        const isValidUUID = (uuid) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId);
        console.log(isValidUUID(userId)); // This should return true if it's a valid UUID

        const { data, error } = await supabase
            .from("userprofile")
            .select("user_id")
            .eq("user_id", userId)
            .order("created_at", { ascending: true });

        if (error) {
            console.error("Supabase error:", error.message);
            throw new Error(error.message);
        }

        console.log("Query result:", data); // Log the fetched data

        // Ensure that data is an array and handle accordingly
        if (!data || data.length === 0) {
            throw new Error("No user profile found");
        }

        return data[0]; // return the first profile from the array
    }


   async listAllUsers() {
        try {
            const { data, error } = await supabase
                .from("userprofile")
                .select("*");
    
            if (error) {
                console.error("Supabase error:", error);
                throw new Error(error.message);
            }
            console.log("Fetched data:", data);
            return data;
        } catch (error) {
            console.error("Error in listAllUsers:", error);
        }
    };

    async updateUserProfile(userId, updates) {
        const { data, error } = await supabase
            .from("userprofile")
            .update(updates)
            .eq("user_id", userId)
            .select();

        if (error) throw new Error(error.message);
        return data ? data[0] : null;
    }

    async getAuthenticatedUser() {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError) throw new Error(authError.message);
        return user;
    }
}

export const userService = new UserService();