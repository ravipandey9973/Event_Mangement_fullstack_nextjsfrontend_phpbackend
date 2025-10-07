'use client';
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Paper,
  Box,
  Chip,
  Divider,
  Alert,
} from '@mui/material';
import { Person, Email, CalendarToday } from '@mui/icons-material';
import { Attendee } from '../types';

interface AttendeeListProps {
  attendees: Attendee[];
  eventCapacity: number;
  registeredCount: number;
}

export default function AttendeeList({ attendees, eventCapacity, registeredCount }: AttendeeListProps) {
  const availableSpots = eventCapacity - registeredCount;
  const isFull = availableSpots <= 0;

  if (attendees.length === 0) {
    return (
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Registered Attendees (0/{eventCapacity})
        </Typography>
        <Alert severity="info">
          No attendees registered yet. Be the first to register!
        </Alert>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">
          Registered Attendees ({registeredCount}/{eventCapacity})
        </Typography>
        <Chip 
          label={isFull ? 'Event Full' : `${availableSpots} spots available`}
          color={isFull ? 'error' : 'success'}
          variant="outlined"
        />
      </Box>

      <List>
        {attendees.map((attendee, index) => (
          <div key={attendee.id}>
            <ListItem>
              <ListItemIcon>
                <Person color="primary" />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="subtitle1" fontWeight="medium">
                      {attendee.name}
                    </Typography>
                    <Chip 
                      label="Registered" 
                      size="small" 
                      color="success" 
                      variant="outlined"
                    />
                  </Box>
                }
                secondary={
                  <Box sx={{ marginTop: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Email fontSize="small" color="action" />
                      <Typography 
                        component="div"
                        variant="body2"
                        color="text.secondary"
                      >
                        {attendee.email}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarToday fontSize="small" color="action" />
                      <Typography 
                        component="div" // Add this to the second Typography as well
                        variant="body2" 
                        color="text.secondary"
                      >
                        Registered: {new Date(attendee.created_at).toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                }
                secondaryTypographyProps={{ component: 'div' }} // Add this line
              />
            </ListItem>
            {index < attendees.length - 1 && <Divider variant="inset" component="li" />}
          </div>
        ))}
      </List>
    </Paper>
  );
}