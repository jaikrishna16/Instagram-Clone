import React from "react";
import Stories from "./Stories";
import Posts from "./Posts";

function Feed(){
    return(
        <div className="feed">
            <div className="sto"><Stories/></div>
            <div ><Posts/></div>
        </div>
    )
}

export default Feed