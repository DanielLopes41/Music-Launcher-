import { ReactNode, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Amplitude from "amplitudejs";

export function Wrapper({ children }: { children: ReactNode }) {
  const jwt = localStorage.getItem("jwt");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!jwt) {
      navigate("/");
    }
  }, [jwt, navigate]);

  useEffect(() => {
    if (location.pathname !== "/Playlist") {
      Amplitude.pause();
    }
  }, [location.pathname]);

  return <>{children}</>;
}
