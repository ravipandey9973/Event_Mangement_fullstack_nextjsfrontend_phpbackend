'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Grid,
  CircularProgress,
  Paper,
  Divider,
} from '@mui/material';
import {
  ArrowBack,
  LocationOn,
  Schedule,
  People,
  PersonAdd,
  CalendarToday,
} from '@mui/icons-material';
import Layout from '../../../app/components/Layout';
import AttendeeList from '../../../app/components/AttendeeList';
import { eventService } from '../../../app/services/api';
import { Event, Attendee, RegisterAttendeeData } from '../../../app/types';

export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = parseInt(params.id as string);

  const [event, setEvent] = useState<Event | null>(null);
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [registerDialogOpen, setRegisterDialogOpen] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [registerForm, setRegisterForm] = useState<RegisterAttendeeData>({
    name: '',
    email: '',
  });

  useEffect(() => {
    if (eventId) {
      fetchEventData();
    }
  }, [eventId]);

  const fetchEventData = async () => {
    try {
      setLoading(true);
      const [eventsResponse, attendeesResponse] = await Promise.all([
        eventService.getEvents(),
        eventService.getAttendees(eventId),
      ]);
      
      const currentEvent = eventsResponse.data.find(e => e.id === eventId);
      if (!currentEvent) {
        setError('Event not found');
        return;
      }
      
      setEvent(currentEvent);
      setAttendees(attendeesResponse.data);
    } catch (error) {
      setError('Failed to load event data');
      console.error('Error fetching event data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterLoading(true);
    setRegisterError('');

    try {
      await eventService.registerAttendee(eventId, registerForm);
      setRegisterDialogOpen(false);
      setRegisterForm({ name: '', email: '' });
      // Refresh data
      fetchEventData();
    } catch (err: any) {
      setRegisterError(err.response?.data?.message || 'Failed to register attendee');
    } finally {
      setRegisterLoading(false);
    }
  };

  const handleRegisterFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegisterForm({
      ...registerForm,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  if (error || !event) {
    return (
      <Layout>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || 'Event not found'}
        </Alert>
        <Button startIcon={<ArrowBack />} onClick={() => router.push('/')}>
          Back to Events
        </Button>
      </Layout>
    );
  }

  const registeredCount = attendees.length;
  const availableSpots = event.max_capacity - registeredCount;
  const isFull = availableSpots <= 0;
  const progress = (registeredCount / event.max_capacity) * 100;

  return (
    <Layout title={event.name}>
      <Box maxWidth="lg" mx="auto">
        {/* Header */}
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => router.push('/')}
          >
            Back to Events
          </Button>
        </Box>

        {/* Event Details Card */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Grid container spacing={3}>
              <Grid  size={{xs:12,md:8}}>
                <Typography variant="h4" component="h1" gutterBottom>
                  {event.name}
                </Typography>
                
                <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationOn color="action" />
                  <Typography variant="h6" color="text.secondary">
                    {event.location}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CalendarToday color="action" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Start Time
                      </Typography>
                      <Typography variant="body1" fontWeight="medium">
                        {new Date(event.start_time).toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Schedule color="action" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        End Time
                      </Typography>
                      <Typography variant="body1" fontWeight="medium">
                        {new Date(event.end_time).toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              <Grid  size={{xs:12,md:4}}>
                <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                  <People sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                  <Typography variant="h4" color="primary.main" gutterBottom>
                    {registeredCount}/{event.max_capacity}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Attendees Registered
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={progress} 
                    color={isFull ? 'error' : 'primary'}
                    sx={{ mb: 2, height: 8, borderRadius: 4 }}
                  />
                  <Chip 
                    label={isFull ? 'Event Full' : `${availableSpots} spots available`}
                    color={isFull ? 'error' : 'success'}
                    variant={isFull ? 'filled' : 'outlined'}
                  />
                </Paper>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                startIcon={<PersonAdd />}
                onClick={() => setRegisterDialogOpen(true)}
                disabled={isFull}
                size="large"
              >
                {isFull ? 'Event Full' : 'Register Attendee'}
              </Button>
              
              <Button
                variant="outlined"
                onClick={fetchEventData}
                size="large"
              >
                Refresh Data
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Attendees List */}
        <AttendeeList 
          attendees={attendees}
          eventCapacity={event.max_capacity}
          registeredCount={registeredCount}
        />

        {/* Register Attendee Dialog */}
        <Dialog 
          open={registerDialogOpen} 
          onClose={() => setRegisterDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <form onSubmit={handleRegisterSubmit}>
            <DialogTitle>
              Register New Attendee
            </DialogTitle>
            <DialogContent>
              {registerError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {registerError}
                </Alert>
              )}
              
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Registering for: <strong>{event.name}</strong>
              </Typography>

              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={registerForm.name}
                onChange={handleRegisterFormChange}
                required
                margin="normal"
                variant="outlined"
              />

              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={registerForm.email}
                onChange={handleRegisterFormChange}
                required
                margin="normal"
                variant="outlined"
                helperText="This email must be unique for this event"
              />
            </DialogContent>
            <DialogActions>
              <Button 
                onClick={() => setRegisterDialogOpen(false)}
                disabled={registerLoading}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="contained"
                disabled={registerLoading}
                startIcon={registerLoading ? <CircularProgress size={20} /> : <PersonAdd />}
              >
                {registerLoading ? 'Registering...' : 'Register'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Box>
    </Layout>
  );
}