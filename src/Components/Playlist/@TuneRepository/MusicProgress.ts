import styled from "styled-components";

export const TimerMusic = styled.span`
  font-family: "Baloo 2", sans-serif;
`;

export const ProgressContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex: 1;
  min-width: 140px;
  color: ${(props) => props.theme["text-muted"]};
`;

export const Progress = styled.input.attrs({ type: "range" })`
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;

  &::-webkit-slider-runnable-track {
    height: 6px;
    background: transparent;
    border-radius: 999px;
  }

  &::-moz-range-track {
    height: 6px;
    background: transparent;
    border-radius: 999px;
  }

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    height: 13px;
    width: 13px;
    border-radius: 50%;
    background: #f97316;
    margin-top: -3.5px;
    box-shadow: 0 0 8px rgba(249, 115, 22, 0.55);
  }

  &::-moz-range-thumb {
    height: 13px;
    width: 13px;
    border: none;
    border-radius: 50%;
    background: #f97316;
  }
`;

export const Time = styled.span`
  font-size: 0.8rem;
  color: #e2e8f0;
  white-space: nowrap;
  font-family: "Baloo 2", sans-serif;

  span {
    color: #94a3b8;
  }
`;
