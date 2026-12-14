import styled from "styled-components";

export const EmptyPlaylistContainer = styled.section`
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1.25rem;

  .empty-card {
    width: 100%;
    max-width: 34rem;
    padding: 2.5rem 2rem;
    border-radius: 20px;
    background: rgba(24, 27, 36, 0.88);
    border: 1px solid ${(props) => props.theme["base-border"]};
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1.25rem;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  }
`;

export const EmptyPlaylistMessage = styled.p`
  font-size: clamp(1.25rem, 2.5vw, 1.65rem);
  line-height: 1.35;
  font-family: "Baloo 2", sans-serif;
  font-weight: 700;
  color: ${(props) => props.theme["white"]};
`;

export const IconButtons = styled.button`
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #f97316, #ea580c);
  color: #ffffff;
  font-family: "Baloo 2", sans-serif;
  font-size: 1rem;
  font-weight: 700;
  transition: transform 0.15s ease, filter 0.2s ease;

  &:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }
`;
