export default function Specials(){
    return (
        <section className="specials">
          <h2>Különlegességeink</h2>
          <p className="subtitle">A zene mindenkié</p>
          <div className="cards">
            <div className="card">
              <img src="./img/furulya.jpg" alt="Furulya" title="Furulya" />
              <h3>Furulya</h3>
              <p>A furulya ajaksípos fúvós hangszer</p>
              <a href="#" className="btn">
                Tovább
              </a>
            </div>
            <div className="card">
              <img src="./img/gitar.jpg" alt="Gitár" title="Gitár" />
              <h3>Gitár</h3>
              <p>A gitár húros, pengetős hangszer</p>
              <a href="#" className="btn">
                Tovább
              </a>
            </div>
            <div className="card">
              <img src="./img/zongora.jpg" alt="Zongora" title="Zongora" />
              <h3>Zongora</h3>
              <p>A zongora billentyűs, polifón húros hangszer</p>
              <a href="#" className="btn">
                Tovább
              </a>
            </div>
          </div>
        </section>

    )
}