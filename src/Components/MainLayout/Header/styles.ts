import styled from "styled-components";

export const Div = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  height: 4.75rem;
  width: 100%;
  padding: 0 clamp(1rem, 4vw, 3rem);
  background: rgba(15, 17, 23, 0.82);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid ${(props) => props.theme["base-border"]};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

export const Brand = styled.button`
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  padding: 0;

  img {
    height: 3.1rem;
    width: auto;
    object-fit: contain;
    transition: transform 0.2s ease;
  }

  &:hover img {
    transform: scale(1.03);
  }
`;

export const ButtonsContainer = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const HeaderButton = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  border: 1px solid
    ${(props) =>
      props.$active ? "rgba(249, 115, 22, 0.5)" : props.theme["base-border"]};
  background: ${(props) =>
    props.$active ? "rgba(249, 115, 22, 0.16)" : "rgba(255, 255, 255, 0.04)"};
  color: ${(props) => (props.$active ? "#fb923c" : props.theme["white"])};
  font-family: "Baloo 2", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(249, 115, 22, 0.22);
    border-color: rgba(249, 115, 22, 0.6);
    color: #fdba74;
    transform: translateY(-1px);
  }

  @media (max-width: 560px) {
    padding: 0.5rem 0.75rem;
    span {
      display: none;
    }
  }
`;

export const LogoutButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.95rem;
  border-radius: 999px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background: rgba(239, 68, 68, 0.1);
  color: #fca5a5;
  font-family: "Baloo 2", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(239, 68, 68, 0.22);
    border-color: rgba(239, 68, 68, 0.65);
    color: #fecaca;
    transform: translateY(-1px);
  }

  @media (max-width: 560px) {
    padding: 0.5rem 0.75rem;
    span {
      display: none;
    }
  }
`;
