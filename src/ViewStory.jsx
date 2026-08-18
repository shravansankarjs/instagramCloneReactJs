import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useFetch } from "./CustomHooks/useFetch";


export const ViewStory = () => {

    const {id, tot} = useParams();
    const [story, storyError] = useFetch(`http://localhost:3000/stories/${id}`);
    
    const navigate = useNavigate();

    if(id > tot || id < 1) {
        navigate('/');
    }

    return (
        <div>
            {
                story &&
                    <div className ="d-flex justify-content-center align-items-center">
                        <Link to={`/story/${Number(id) - 1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
                        <img src={story.imageUrl} alt="post"/>
                        <Link to={`/story/${Number(id) + 1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
                    </div>
            }
        </div>
    );
};