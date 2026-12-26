import React from "react";
import { useAuth } from "../auth/hooks/useauth";
import { useNavigate } from "react-router-dom";
import './col.scss'
function Logout({id}) {
    const { handlelogout, loading } = useAuth();
    const navigate = useNavigate()

    const handleclick = async () => {
        try {
            await handlelogout()
            navigate("/login")
        }
        catch (error) {
            console.log("logout failed:", error)
        }
    }
    return (
        <button id={id} onClick={handleclick} disabled={loading}>
            {loading ? "Logging out..." : "Logout"}
        </button>
    )
}

export default Logout