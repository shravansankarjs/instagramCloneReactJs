import { useNavigate } from "react-router-dom";

export const Sidebar = () => {

    const navigate = useNavigate();

    return (
        <div className="m-3">
            <div className="d-flex flex-column gap-3 position-fixed">
                <img className="logo-text" src="src/assets/instaText.png" />
                <div><i className="bi bi-house-door"></i>Home</div>
                <div><i className="bi bi-search"></i>Search</div>
                <div><i className="bi bi-compass"></i>Explore</div>
                <div><i className="bi bi-collection-play"></i>Reels</div>
                <div><i className="bi bi-chat"></i>Messages</div>
                <div><i className="bi bi-bell-fill"></i>Notifications</div>
                <div><i className="bi bi-plus-square"></i>Create</div>
                <div onClick={() => navigate("/profile")}><i className="bi bi-person-circle"></i>Profile</div>
            </div>
            <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
                <div><i className="bi bi-threads"></i>Threads</div>
                <div><i className="bi bi-three-dots"></i>More</div>
            </div>
        </div>
)
}