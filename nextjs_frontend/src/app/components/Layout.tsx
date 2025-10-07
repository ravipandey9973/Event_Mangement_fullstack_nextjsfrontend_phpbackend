'use client';
import { ReactNode } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
} from '@mui/material';
import { EventAvailable } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export default function Layout({ children, title = "Event Management System" }: LayoutProps) {
  const router = useRouter();

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <EventAvailable sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Event Management System
          </Typography>
          <Button 
            color="inherit" 
            onClick={() => router.push('/')}
            sx={{ mr: 2 }}
          >
            Events
          </Button>
          <Button 
            color="inherit" 
            onClick={() => router.push('/events/create')}
          >
            Create Event
          </Button>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {children}
      </Container>
    </Box>
  );
}