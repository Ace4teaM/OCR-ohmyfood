import data from "@/data/restaurants.json";
import styles from "./page.module.css";
import MenuItem from "@/components/MenuItem/MenuItem"

export default async function Page({params}) {
    const { slug } = await params
    const r = data["restaurants"].find(r => r.slug === slug) // retourne le premier élément trouvé ou undefined
    if(r === undefined)
        return <h1>Restaurant introuvable</h1>

    console.log(slug);
    console.log(r);

    const {name, menu, image} = r;
    
  return <section className={styles.content}>
    <img src={image}></img>
    <div className="card">
        <h2>{name}<span className={`icon like`}></span></h2>
        <div>
          <h3>ENTRÉES</h3>
          <div className={styles.separator}></div>
          {menu["entrées"].map((p,i)=><MenuItem key={`menu-item-entree-${i}`} item={p} index={i}></MenuItem>)}
          <h3>PLATS</h3>
          <div className={styles.separator}></div>
          {menu["plats"].map((p,i)=><MenuItem key={`menu-item-entree-${i}`} item={p} index={i}></MenuItem>)}
          <h3>DESSERTS</h3>
          <div className={styles.separator}></div>
          {menu["desserts"].map((p,i)=><MenuItem key={`menu-item-entree-${i}`} item={p} index={i}></MenuItem>)}
          <button className="orderButton">Commander</button>
        </div>
    </div>
  </section>
}