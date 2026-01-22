'use client';

import { useState } from "react";

export default function RestaurantCard({ className, name, location, image, isNew }) {
  const [like, setLike] = useState(false);

  const clickLike = (e)=>{
    e.stopPropagation();    // empêche la remontée
    e.preventDefault();     // empêche le Link
    setLike(!like);
  };

  return <div className={className}>
    <img src={image}></img>
    <div>
        <h3>{name}</h3>
        <p>{location}</p>
        <span className={`icon like ${like && "liked"}`} onClick={clickLike}></span>
    </div>
    {isNew && <span className="badge">Nouveau</span>}
  </div>;
}