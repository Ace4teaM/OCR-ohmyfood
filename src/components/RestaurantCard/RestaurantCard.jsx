'use client';
import Image from "next/image";

//import image from '/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg'

export default function RestaurantCard({ className }) {
  return <div className={className}>
    <img src="/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg"></img>
    <div>
        <h3>La palette du goût</h3>
        <p>Brooklyn</p>
        <span className="icon like"></span>
    </div>
    <span className="badge">Nouveau</span>
  </div>;
}