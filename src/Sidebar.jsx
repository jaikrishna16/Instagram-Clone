import React from "react";
import logo from "./assets/instagram-text.png";

function Sidebar(){
    return(
        <div>
            <img className="logo" src={logo} alt="logo" />
            <div className="sbitems">
                <div className="ha" ><i class="bi bi-house-door-fill"></i>   Home</div>
                <div className="ha"><i class="bi bi-search"></i>   Search</div>
                <div className="ha"><i class="bi bi-compass"></i>    Explore</div>
                <div className="ha"><i class="bi bi-youtube"></i>   Reels</div>
                <div className="ha"><i class="bi bi-chat-dots"></i>   Messages</div>
                <div className="ha"><i class="bi bi-heart"></i>   Notifications</div>
                <div className="ha"><i class="bi bi-plus-circle"></i>   Create</div>
                <div className="ha"><i class="bi bi-person-circle"></i>   Profile</div>
                <div className="sbot position-fixed bottom-0" ><i class="bi bi-list"></i>   More</div>
            </div>
        </div>
    )
}

export default Sidebar