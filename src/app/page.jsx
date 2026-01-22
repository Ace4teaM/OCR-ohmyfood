import Image from "next/image";
import Link from "next/link"
import styles from "./page.module.css";
import data from "../data/restaurants.json";
import Steps from "@/components/Steps/Steps";
import RestaurantCard from "@/components/RestaurantCard/RestaurantCard";

export default function Home() {

  return (
    <>
      <div className={styles.location}>
        <Image src="/icons/location.svg" alt="" width={16} height={16} />
        <span>Paris, Belleville</span>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Réservez le menu qui vous convient</h1>
          <p>Découvrez des restaurants d'exception, sélectionnés par nos soins.</p>
          <button className={styles.cta}>Explorer nos restaurants</button>
        </div>
      </section>

      <Steps />

      <section className={styles.restaurants}>
        <div className={styles.restaurantsContent}>
          <h2>Restaurants</h2>
          <div className={styles.restaurantGrid}>
            {data.restaurants.map((r)=>
            <Link href={`/restaurant/${r.slug}`}>
            <RestaurantCard key={r.id} className={styles.restaurantGridItem} {...r}></RestaurantCard>
            </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
