import { useEffect, useState } from "react";
import Footer from "./footer";
import Header from "./header";
import Hero from "./Hero";

export default function Songs() {
  const [tracks, setTracks] = useState([]);
  useEffect(() => {
    fetch("https://openwhyd.org/hot/electro?format=json")
      .then(res => res.json())
      .then(data => setTracks(data.tracks));
  }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="songs">
          <h1>Zeneszámok</h1>
          <div id="container">
            {tracks.map((track) => (
              <div className="item" key={track._id}>
                <a href={"https:" + track.trackUrl} target="_blank">
                  <img src={track.img} alt={track.name} />
                </a>
                <h3>${track.name}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
