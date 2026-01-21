'use client';

export default function RestaurantCard({ className, name, location, image, isNew }) {
  return <div className={className}>
    <img src={image}></img>
    <div>
        <h3>{name}</h3>
        <p>{location}</p>
        <span className="icon like"></span>
    </div>
    {isNew && <span className="badge">Nouveau</span>}
  </div>;
}