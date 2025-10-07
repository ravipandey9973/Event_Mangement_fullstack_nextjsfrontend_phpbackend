import type { Metadata } from 'next';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';

export const metadata: Metadata = {
  title: 'Event Management System',
  description: 'Full-stack event management application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
       
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
       
      </body>
    </html>
  );
}