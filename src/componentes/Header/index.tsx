import "./style.css";
import Logo from "../../assets/nike-preto.png";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <section className="header_nav">
        <img className="logo_nike" src={Logo}></img>

        <nav className="navegacao_menu">
          <ul className="navegacao_menu lista_menu_style">
            <li>
              <Link className="" to={"/"}>
                home
              </Link>
            </li>
            <li>
              <Link className="" to={"/Catalogo"}>
                Catalog
              </Link>
            </li>
            <li>
              <Link className="" to={""}>
                sales
              </Link>
            </li>
            <li>
              <Link className="" to={""}>
                collaborations
              </Link>
            </li>
            <li>
              <Link className="" to={""}>
                new release
              </Link>
            </li>
          </ul>
        </nav>
        <nav className="navegação_perfil">
          <ul className="navegação_perfil lista_menu_style">
            <li>
              <Link className="" to={""}>
                sign up
              </Link>
            </li>
            <li>
              <Link className="" to={""}>
                sign in
              </Link>
            </li>
            <li>
              <Link className="" to={""}>
                profile
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </>
  );
}
