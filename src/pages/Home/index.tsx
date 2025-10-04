import "./style.css";
import TENISNIKE from "../../assets/tenis-nike-home.png";
export default function Home() {
  return (
    <>
      <section className="grid_">
        <div className="main">
          <span className="texto_chamada">nike speedrep</span>
          <div className="style_left_up"></div>

          <img className="tenis_nike" src={TENISNIKE}></img>

          <button className="button_">sign in</button>
          <div className="style_left_down"></div>
        </div>
      </section>
    </>
  );
}
