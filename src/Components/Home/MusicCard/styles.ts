import styled from "styled-components";

export const Div = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 0.9rem;
  border-radius: 16px;
  background: rgba(24, 27, 36, 0.85);
  border: 1px solid ${(props) => props.theme["base-border"]};
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(249, 115, 22, 0.45);
    box-shadow: 0 18px 36px rgba(0, 0, 0, 0.35);
  }

  &:hover .element-hover {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const ArtworkWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  overflow: hidden;
  background-color: #12151e;
`;

export const Music = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;

  ${Div}:hover & {
    transform: scale(1.05);
  }
`;

export const Icon = styled.button<{ $added?: boolean }>`
  position: absolute;
  right: 0.6rem;
  bottom: 0.6rem;
  width: 2.85rem;
  height: 2.85rem;
  border-radius: 50%;
  background: rgba(15, 17, 23, 0.85);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${(props) => (props.$added ? 1 : 0)};
  transform: ${(props) => (props.$added ? "translateY(0)" : "translateY(6px)")};
  transition: opacity 0.22s ease, transform 0.22s ease;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);

  &:hover {
    transform: scale(1.08);
  }

  @media (hover: none) {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Span = styled.div`
  display: flex;
  align-items: center;
  min-height: 2.5rem;
`;

export const MusicName = styled.p`
  font-family: "Baloo 2", sans-serif;
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.25;
  color: ${(props) => props.theme["white"]};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;
