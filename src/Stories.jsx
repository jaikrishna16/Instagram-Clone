import { useEffect, useState } from "react";

function Stories() {
    const [stories, setStories] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/stories")
            .then(res => res.json())
            .then(data => setStories(data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div>
            {stories.length > 0 ? (
                <div className="d-flex gap-3 p-3 stories-container">
                    {stories.map((story) => (
                        <div key={story.id} className="text-center">
                            <div className="story-ring">
                                <img
                                    src={story.profilePic}
                                    alt={story.username}
                                    className="profile-pic"
                                />
                            </div>
                            <div className="mt-1">
                                {story.username}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div>No Stories</div>
            )}
        </div>
    );
}

export default Stories;