import { ReactNode } from "react";
import styled from "styled-components";
import { Header } from "./Header";
import { Footer } from "./Footer";

const LayoutShell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <LayoutShell>
      <Header />
      <MainContent>{children}</MainContent>
      <Footer />
    </LayoutShell>
  );
};
