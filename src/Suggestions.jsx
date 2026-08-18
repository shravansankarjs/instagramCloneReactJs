import { useEffect, useState } from "react"
import axios from 'Axios'
import { useFetch } from "./CustomHooks/useFetch";

export const Suggestions = () => {

    const [profile, profileError] = useFetch("http://localhost:3000/profile");
    const [suggestions, suggestionsError] = useFetch("http://localhost:3000/suggestions");
    
    const followHandler = async (id, username) => {
        console.log(id);
        axios.post('http://localhost:3000/followers', {
            "id": id,
            "username": username
        }).then(alert('followed'))
        .catch(err => console.log(err));
    }

    return (
        <div>
            <div className="suggestions w-75 m-3">
                { profile && !profileError ?
                    <div className="d-flex">
                        <img className="dp rounded-circle" src={profile.userAvatar} alt="profile"></img>
                        <h5>{profile.username}</h5>
                        <small className="ms-auto text-primary">Switch</small>
                    </div>
                    : <p>Loading...</p>
                }

                <div className="d-flex">
                    <p>Suggested for you</p>
                    <b className="ms-auto">See All</b>
                </div>

                {suggestions && suggestions.length > 0 ? (
                    <div> 
                        {suggestions.map((suggestion) => 
                            <div key={suggestion.id}>
                                <div className="d-flex">
                                    <img className="dp rounded-circle" src={suggestion.userAvatar} alt="suggestedprofile"></img>
                                    <h5>{suggestion.username}</h5>
                                    <a className="text-primary ms-auto" onClick={()=>{ followHandler(suggestion.id, suggestion.username)}}>Follow</a>
                                </div>
                            </div>
                        )}
                    </div>
                    ) :
                    (
                        <div>
                            Loading
                        </div>
                    )
                }
            </div>
        </div>
    );
};