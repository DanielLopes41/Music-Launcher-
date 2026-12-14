import MLauncherLogo from "../../../images/Logo.svg";
import {
  Brand,
  ButtonsContainer,
  Div,
  HeaderButton,
  LogoutButton,
} from "./styles";
import { useLocation, useNavigate } from "react-router-dom";
import { House, Queue, SignOut } from "phosphor-react";

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  function removeJwt() {
    localStorage.removeItem("jwt");
    navigate("/");
  }

  const isAuthenticatedRoute =
    location.pathname === "/Home" || location.pathname === "/Playlist";

  return (
    <Div>
      <Brand
        type="button"
        onClick={() => navigate(isAuthenticatedRoute ? "/Home" : "/")}
      >
        <img src={MLauncherLogo} alt="Music Launcher" />
      </Brand>

      {isAuthenticatedRoute && (
        <ButtonsContainer>
          <HeaderButton
            type="button"
            $active={location.pathname === "/Home"}
            onClick={() => navigate("/Home")}
          >
            <House size={18} weight="bold" />
            <span>Explorar</span>
          </HeaderButton>

          <HeaderButton
            type="button"
            $active={location.pathname === "/Playlist"}
            onClick={() => navigate("/Playlist")}
          >
            <Queue size={18} weight="bold" />
            <span>Minha Playlist</span>
          </HeaderButton>

          <LogoutButton type="button" onClick={removeJwt} title="Sair">
            <SignOut size={18} weight="bold" />
            <span>Sair</span>
          </LogoutButton>
        </ButtonsContainer>
      )}
    </Div>
  );
}
