import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authService } from "../supabase/authService";
import { setUser } from "../store/userAuthSlice";
import { supabase } from "../supabase/client"; // Initialize Supabase client

const UserProfileForm = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.userAuth.user);
    const [userData, setUserData] = useState(null);
    const [name, setName] = useState("");
    const [bio, setBio] = useState("");
    const [address, setAddress] = useState("");
    const [photo, setPhoto] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const checkUserExists = async () => {
            // Fetch user data based on user ID
            const { data, error } = await supabase
                .from("users")
                .select("*")
                .eq("user_id", user.id)
                .single();

            if (error) {
                console.log("Error fetching user:", error.message);
                return;
            }

            if (data) {
                setUserData(data); // User exists
            }
        };

        if (user) {
            checkUserExists();
        }
    }, [user]);

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setLoading(true);

        const { data, error } = await supabase.storage
            .from("profile-photos")
            .upload(`${user.id}/${file.name}`, file, {
                cacheControl: "3600",
                upsert: false,
            });

        if (error) {
            setLoading(false);
            console.error("Error uploading photo:", error.message);
            return;
        }

        const photoUrl = supabase.storage
            .from("profile-photos")
            .getPublicUrl(data.path).publicURL;
        setPhoto(photoUrl);

        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase.from("users").upsert({
                user_id: user.id,
                name,
                bio,
                photo_url: photo,
                tickets,
                address,
            });

            if (error) {
                console.error("Error saving user data:", error.message);
                setLoading(false);
                return;
            }

            // User data has been saved, proceed to the main page
            setLoading(false);
            // Redirect to the main page or handle routing here
        } catch (error) {
            console.error("Unexpected error:", error);
            setLoading(false);
        }
    };

    if (userData) {
        // User already exists, navigate to the main page or display a message
        return <div>User profile exists. Proceed to main page.</div>;
    }

    return (
        <div className="p-4 max-w-md mx-auto">
            <h2 className="text-xl font-bold mb-4">Complete Your Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                />
                <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                />
                <div>
                    {photo && <img src={photo} alt="Profile" className="w-24 h-24 rounded-full" />}
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save Profile"}
                </button>
            </form>
        </div>
    );
};

export default UserProfileForm;
