import styled from "styled-components";

export const FooterContainer = styled.footer`
  width: 100%;
  padding: 1.25rem 1.5rem;
  margin-top: auto;
  border-top: 1px solid ${(props) => props.theme["base-border"]};
  background: rgba(15, 17, 23, 0.65);
  text-align: center;
  color: ${(props) => props.theme["text-muted"]};
  font-size: 0.85rem;
`;
