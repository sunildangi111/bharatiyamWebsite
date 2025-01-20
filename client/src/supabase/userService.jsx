import { supabase } from "./supabaseClient";
import { v4 as uuidv4 } from 'uuid';

class UserService {
    async createUserProfile(userData) {
        const { data, error } = await supabase
            .from("userprofile")
            .insert([userData]);

        if (error) throw new Error(error.message);
        return data;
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

        if (!data || data.length === 0) {
            throw new Error("No user profile found");
        }

        return data[0]; // Return the first profile
    }



    async updateUserProfile(userId, updates) {
        const { data, error } = await supabase
            .from("users")
            .update(updates)
            .eq("id", userId);

        if (error) throw new Error(error.message);
        return data;
    }
}

export const userService = new UserService();
