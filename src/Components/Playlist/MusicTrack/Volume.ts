import styled from "styled-components";

export const Div = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 10.5rem;
`;

export const VolumeSound = styled.input.attrs({ type: "range" })`
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;

  &::-webkit-slider-runnable-track {
    height: 6px;
    background: transparent;
    border-radius: 999px;
  }

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    height: 14px;
    width: 14px;
    border-radius: 50%;
    background: #f97316;
    margin-top: -4px;
    box-shadow: 0 0 8px rgba(249, 115, 22, 0.5);
  }
`;
