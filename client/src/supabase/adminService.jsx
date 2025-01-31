import { supabase } from "./supabaseClient";

class AdminService {
    async verifyAdmin(username, password) {
        if (!username || !password) {
            throw new Error("Username and password are required");
        }

        const { data, error } = await supabase
            .from('admin')  
            .select('username, password')
            .eq('username', username)
            .eq('password', password)
            .single();

        if (error) {
            throw new Error("Authentication failed");
        }

        return !!data;
    }
}

export const adminService = new AdminService();
