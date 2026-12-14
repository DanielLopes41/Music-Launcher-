import styled from "styled-components";

export const LoginPageContainer = styled.div`
  flex: 1;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2.5rem 1.25rem;
`;

export const LoginContainer = styled.form`
  width: 100%;
  max-width: 27rem;
  padding: 2.25rem 2rem;
  background: rgba(24, 27, 36, 0.9);
  backdrop-filter: blur(16px);
  border: 1px solid ${(props) => props.theme["base-border"]};
  border-radius: 18px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const AuthHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.45rem;
  margin-bottom: 0.25rem;

  .badge {
    width: 3rem;
    height: 3rem;
    border-radius: 14px;
    background: linear-gradient(135deg, #f97316, #ea580c);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.35rem;
    box-shadow: 0 10px 24px rgba(249, 115, 22, 0.35);
  }

  h1 {
    font-family: "Baloo 2", sans-serif;
    font-size: 1.65rem;
    font-weight: 700;
    color: ${(props) => props.theme["white"]};
    line-height: 1.2;
  }

  p {
    font-size: 0.92rem;
    color: ${(props) => props.theme["text-muted"]};
  }
`;

export const InputContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  label {
    font-family: "Baloo 2", sans-serif;
    font-size: 0.95rem;
    font-weight: 600;
    color: ${(props) => props.theme["text-default"]};
  }
`;

export const PasswordWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const Input = styled.input`
  height: 2.85rem;
  width: 100%;
  padding: 0 2.75rem 0 0.95rem;
  border-radius: 10px;
  border: 1px solid ${(props) => props.theme["base-border"]};
  background-color: ${(props) => props.theme["base-input"]};
  color: ${(props) => props.theme["white"]};
  font-size: 0.95rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: #64748b;
  }

  &:focus {
    border-color: #f97316;
    box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.18);
  }
`;

export const PasswordToggle = styled.button`
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #94a3b8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;

  &:hover {
    color: #f8fafc;
  }
`;

export const ValidationContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-top: 0.4rem;
`;

export const ValidationButton = styled.button`
  height: 2.9rem;
  width: 100%;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #f97316, #ea580c);
  color: #ffffff;
  font-family: "Baloo 2", sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  transition: transform 0.15s ease, filter 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ChangeMethodButton = styled.button`
  font-family: "Nunito", sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${(props) => props.theme["blue"]};
  background: transparent;
  border: none;
  text-align: center;
  padding: 0.25rem;

  &:hover {
    text-decoration: underline;
  }
`;

export const ErrorMessage = styled.span`
  font-size: 0.84rem;
  font-weight: 600;
  color: #f87171;
`;

export const SuccessMessage = styled.div`
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  background: rgba(34, 197, 94, 0.14);
  border: 1px solid rgba(34, 197, 94, 0.35);
  color: #86efac;
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
`;
