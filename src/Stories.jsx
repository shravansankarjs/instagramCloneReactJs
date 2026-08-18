import { useNavigate } from "react-router-dom";
import { useFetch } from "./CustomHooks/useFetch";

export const Stories = () => {

    const [stories, storiesError] = useFetch("http://localhost:3000/stories");

    const navigate = useNavigate();

    return (
        <div className="d-flex">
            {
                stories != null && stories.length > 0 ? (
                stories.map((story) => (
                    <div key={story.id} className="mx-1" onClick={() => navigate(`/story/${story.id}/${stories.length}`)}>
                        <div className="gradient-border mx-1">
                            <img className= "story-dp rounded-circle" src={story.user.userAvatar} alt="dp"></img>
                        </div>
                        <p className="text-truncate" style={{width: "50px"}}>{story.user.username}</p>
                    </div>
                ))) :
                (<div>Loading...</div>)
            }
        </div>
    )
};