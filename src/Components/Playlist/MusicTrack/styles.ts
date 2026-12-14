import styled from "styled-components";

export const PlaylistContainer = styled.section`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 2rem clamp(1rem, 4vw, 2.5rem) 4rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const PlaylistTitle = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;

  h1 {
    font-family: "Baloo 2", sans-serif;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 800;
    color: ${(props) => props.theme["white"]};
  }

  span {
    font-size: 0.92rem;
    color: ${(props) => props.theme["text-muted"]};
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid ${(props) => props.theme["base-border"]};
  }
`;

export const IconsContainer = styled.div`
  width: 100%;
  padding: 0.9rem 1.25rem;
  border-radius: 16px;
  background: rgba(24, 27, 36, 0.85);
  border: 1px solid ${(props) => props.theme["base-border"]};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const Icons = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const IconButtons = styled.button`
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

export const TuneContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  width: 100%;
`;

export const ProgressBarContainer = styled.div`
  margin-top: 0.4rem;
`;

export const VolumeControllButton = styled.button`
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease;

  &:hover {
    transform: scale(1.1);
  }
`;
