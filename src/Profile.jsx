import { useEffect, useState } from "react";
import axios from 'axios';

export const Profile = () => {

    const [profile, setProfile] = useState(null);
    const [followers, setFollowers] = useState(null);
    const [unfollowed, setUnfollowed] = useState(0);

    useEffect(() => {
        axios.get('http://localhost:3000/profile')
        .then(response => {
            setProfile(response.data);
        }).catch(err => console.log(err));

        axios.get('http://localhost:3000/followers')
        .then(response => {
            setFollowers(response.data);
            console.log(response.data);
        }).catch(err => console.log(err));
    }, [unfollowed]);

    const profileChangeHandler = (e) => {
        console.log(e.target.value);
        setProfile((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }

    const updateProfileHandler = async () => {
        axios.put('http://localhost:3000/profile', profile)
        .then(console.log("Updated"))
        .catch(err => console.log(err));
    }

    const unfollowHandler = async (id) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert('unfollowed'))
        .then(setUnfollowed(!unfollowed))
        .catch(err => console.log(err));
    }

    return (
        <div>
            {profile ? (
                <div className="m-5"> 
                    <img className="profile rounded-circle" src={profile.userAvatar} alt="profile"></img>
                    <h5>{profile.username}</h5>

                    <input type="text"
                        value={profile.username}
                        name="username"
                        className="form-control my-4"
                        onChange={profileChangeHandler}
                    />
                    <input type="text"
                        value={profile.userAvatar}
                        name="userAvatar"
                        className="form-control"
                        onChange={profileChangeHandler}
                    />

                    <button className="btn btn-primary my-4" onClick={updateProfileHandler}>Update</button>
                </div>
                ) :
                <div>Loading</div>
            }

            {followers ? 
                followers.map((follower) => 
                        <div key={follower.id} className="d-flex my-2 m-5">
                            {follower.username}
                            <button className="btn btn-secondary ms-auto" onClick={()=>{unfollowHandler(follower.id)}}>Un Follow</button>
                        </div>
                    )
                 : (
                    <div>Loading Followers</div>
                )
            }
        </div>
    );
}