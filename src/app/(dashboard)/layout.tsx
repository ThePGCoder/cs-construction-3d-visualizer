import { ReactNode } from "react";

import { Box } from "@mui/material"; // Import Box

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Box>{children}</Box>
    </>
  );
};

export default Layout;
