import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

export const TrackContainer = styled.section`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 2.25rem clamp(1rem, 4vw, 2.5rem) 4rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export const P = styled.h1`
  color: ${(props) => props.theme["white"]};
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  font-family: "Baloo 2", sans-serif;
  font-weight: 800;
  line-height: 1.15;

  &::after {
    content: "";
    display: block;
    width: 3.25rem;
    height: 4px;
    margin-top: 0.45rem;
    border-radius: 999px;
    background: linear-gradient(90deg, #f97316, #fb923c);
  }
`;

export const Subtitle = styled.p`
  color: ${(props) => props.theme["text-muted"]};
  font-size: 0.98rem;
`;

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
  gap: 1.5rem;
  width: 100%;
`;

export const SkeletonCard = styled.div`
  height: 16rem;
  border-radius: 16px;
  background: linear-gradient(90deg, #181b24 25%, #232838 50%, #181b24 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s infinite linear;
  border: 1px solid ${(props) => props.theme["base-border"]};
`;

export const StateMessage = styled.div`
  padding: 2.5rem 1.5rem;
  border-radius: 16px;
  background: rgba(24, 27, 36, 0.8);
  border: 1px solid ${(props) => props.theme["base-border"]};
  text-align: center;
  color: ${(props) => props.theme["text-muted"]};
  font-size: 1rem;
`;
