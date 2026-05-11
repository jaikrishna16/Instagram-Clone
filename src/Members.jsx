import { useEffect, useState } from "react";

function Members() {
    const [stories, setStories] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/stories")
            .then(res => res.json())
            .then(data => setStories(data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="members-outer-shell">
            <div className="d-flex justify-content-between align-items-center w-100 mb-4">
                <span className="sidebar-header-title">Suggested for you</span>
                <span className="sidebar-see-all-btn">See All</span>
            </div>

            <div className="d-flex flex-column gap-4 w-100">
                {stories.map((story) => (
                    <div key={story.id} className="suggestion-row-item d-flex align-items-center justify-content-between w-100">
                        <div className="d-flex align-items-center">
                            <div className="sidebar-profile-circle">
                                <img src={story.profilePic} alt={story.username} />
                            </div>
                            <div className="ms-3 d-flex flex-column">
                                <span className="sidebar-username-text">{story.username}</span>
                                <span className="sidebar-suggested-label">Suggested for you</span>
                            </div>
                        </div>
                        <span className="sidebar-follow-link">Follow</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Members;