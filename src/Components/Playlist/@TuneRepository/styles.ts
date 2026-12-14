import styled from "styled-components";

export const IconButtons = styled.button`
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.35rem;
  border-radius: 50%;
  transition: transform 0.15s ease, background-color 0.2s ease;

  &:hover {
    transform: scale(1.12);
    background: rgba(255, 255, 255, 0.08);
  }
`;

export const MainMusicTrack = styled.div`
  min-height: 5rem;
  width: 100%;
  padding: 0.75rem 1.1rem;
  background: rgba(24, 27, 36, 0.88);
  border: 1px solid ${(props) => props.theme["base-border"]};
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: rgba(249, 115, 22, 0.45);
    background: rgba(30, 34, 46, 0.95);
  }

  @media (max-width: 760px) {
    flex-wrap: wrap;
    gap: 0.85rem;
  }
`;

export const MusicData = styled.div`
  min-width: 12rem;
  max-width: 18rem;
  display: flex;
  gap: 0.85rem;
  align-items: center;
`;

export const MusicTrackImage = styled.img`
  height: 3.4rem;
  width: 3.4rem;
  object-fit: cover;
  background-color: #12151e;
  border-radius: 10px;
  flex-shrink: 0;
`;

export const MusicTrackName = styled.p`
  font-family: "Baloo 2", sans-serif;
  font-weight: 600;
  color: ${(props) => props.theme["white"]};
  font-size: 0.98rem;
  max-width: 24ch;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ConfigButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.65rem;
  flex-shrink: 0;
`;

export const MusicDataContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;
