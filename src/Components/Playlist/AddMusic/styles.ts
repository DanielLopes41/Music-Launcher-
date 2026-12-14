import styled from "styled-components";

export const Container = styled.section`
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1.25rem;
`;

export const SpaceToAddMusic = styled.form`
  width: 100%;
  max-width: 32rem;
  padding: 2rem;
  border-radius: 18px;
  background: rgba(24, 27, 36, 0.9);
  border: 1px solid ${(props) => props.theme["base-border"]};
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  .top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }
`;

export const PlusCircleButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${(props) => props.theme["base-border"]};
  color: #cbd5e1;
  font-size: 0.88rem;
  font-weight: 600;
  transition: background-color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
  }
`;

export const Title = styled.h2`
  font-size: 1.35rem;
  font-family: "Baloo 2", sans-serif;
  font-weight: 700;
  color: ${(props) => props.theme["white"]};
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const UrlInput = styled.input`
  height: 2.9rem;
  width: 100%;
  padding: 0 1rem;
  border-radius: 10px;
  border: 1px solid ${(props) => props.theme["base-border"]};
  background-color: ${(props) => props.theme["base-input"]};
  color: ${(props) => props.theme["white"]};
  font-size: 0.95rem;

  &::placeholder {
    color: #64748b;
  }

  &:focus {
    border-color: #f97316;
    box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.18);
  }
`;

export const SubmitButton = styled.button`
  height: 2.9rem;
  width: 100%;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #f97316, #ea580c);
  color: #ffffff;
  font-family: "Baloo 2", sans-serif;
  font-size: 1.02rem;
  font-weight: 700;
  transition: filter 0.2s ease, transform 0.15s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const LoadingMessage = styled.p`
  font-size: 0.9rem;
  font-weight: 600;
  color: #fb923c;
`;
