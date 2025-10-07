'use client';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  LinearProgress,
  Box,
} from '@mui/material';
import { LocationOn, Schedule, People } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const router = useRouter();
  const registeredCount = event.registered_attendees_count || 0;
  const availableSpots = event.max_capacity - registeredCount;
  const isFull = availableSpots <= 0;
  const progress = (registeredCount / event.max_capacity) * 100;

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: '0.3s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        }
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {event.name}
        </Typography>

        <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <LocationOn fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {event.location}
          </Typography>
        </Box>

        <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Schedule fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            {new Date(event.start_time).toLocaleString()}
          </Typography>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <People fontSize="small" color="action" />
              <Typography variant="body2">
                {registeredCount}/{event.max_capacity}
              </Typography>
            </Box>
            <Chip 
              label={isFull ? 'FULL' : `${availableSpots} available`}
              color={isFull ? 'error' : 'success'}
              size="small"
            />
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={progress} 
            color={isFull ? 'error' : 'primary'}
          />
        </Box>

        <Button
          variant="contained"
          fullWidth
          onClick={() => router.push(`/events/${event.id}`)}
          disabled={isFull}
        >
          {isFull ? 'Event Full' : 'View Details'}
        </Button>
      </CardContent>
    </Card>
  );
}