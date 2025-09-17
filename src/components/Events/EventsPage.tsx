import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  Fab,
} from '@mui/material';
import {
  Search,
  Event,
  LocationOn,
  CalendarToday,
  People,
  Add,
  Edit,
  Delete,
  PersonAdd,
  AccessTime,
  Description,
  Person,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { Event as EventType, EventRegistration, User, EventFilters } from '../../types';

const EventsPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [events, setEvents] = useState<EventType[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [eventDetailsOpen, setEventDetailsOpen] = useState(false);
  const [eventFormOpen, setEventFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventType | null>(null);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);

  const [filters, setFilters] = useState<EventFilters>({
    searchTerm: '',
    eventType: '',
    status: 'all',
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    let filtered = events;

    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchLower) ||
          event.description.toLowerCase().includes(searchLower) ||
          event.location.toLowerCase().includes(searchLower)
      );
    }

    if (filters.eventType) {
      filtered = filtered.filter((event) => event.type === filters.eventType);
    }

    if (filters.status === 'upcoming') {
      filtered = filtered.filter((event) => new Date(event.date) > new Date());
    } else if (filters.status === 'past') {
      filtered = filtered.filter((event) => new Date(event.date) <= new Date());
    }

    setFilteredEvents(filtered);
  }, [events, filters]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockEvents: EventType[] = [
        {
          id: 1,
          title: 'Alumni Networking Mixer',
          description: 'Join us for an evening of networking and reconnecting with fellow alumni. This event will feature keynote speakers, networking sessions, and opportunities to connect with current students.',
          date: '2024-02-15',
          time: '18:00',
          location: 'University Campus - Main Hall',
          type: 'networking',
          capacity: 100,
          currentRegistrations: 45,
          createdBy: {
            id: 1,
            username: 'admin',
            email: 'admin@university.edu',
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin',
            dateJoined: '2024-01-01',
            isActive: true,
          },
          isPublic: true,
          registrationDeadline: '2024-02-10',
        },
        {
          id: 2,
          title: 'Career Development Workshop',
          description: 'Learn about career advancement strategies, industry trends, and networking techniques from successful alumni in various fields.',
          date: '2024-02-20',
          time: '14:00',
          location: 'Online - Zoom',
          type: 'workshop',
          capacity: 50,
          currentRegistrations: 23,
          createdBy: {
            id: 2,
            username: 'jane.smith',
            email: 'jane.smith@example.com',
            firstName: 'Jane',
            lastName: 'Smith',
            role: 'alumni',
            dateJoined: '2024-01-15',
            isActive: true,
          },
          isPublic: true,
        },
        {
          id: 3,
          title: 'Class of 2015 Reunion',
          description: 'Celebrate 10 years since graduation! Join your classmates for a weekend of memories, updates, and fun activities.',
          date: '2024-03-10',
          time: '19:00',
          location: 'Grand Hotel - Downtown',
          type: 'reunion',
          capacity: 200,
          currentRegistrations: 87,
          createdBy: {
            id: 3,
            username: 'mike.johnson',
            email: 'mike.johnson@example.com',
            firstName: 'Mike',
            lastName: 'Johnson',
            role: 'alumni',
            dateJoined: '2024-01-10',
            isActive: true,
          },
          isPublic: true,
        },
        {
          id: 4,
          title: 'Tech Innovation Conference',
          description: 'Explore the latest trends in technology, AI, and digital transformation with industry leaders and innovators.',
          date: '2024-01-25',
          time: '09:00',
          location: 'Convention Center',
          type: 'conference',
          capacity: 300,
          currentRegistrations: 156,
          createdBy: {
            id: 1,
            username: 'admin',
            email: 'admin@university.edu',
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin',
            dateJoined: '2024-01-01',
            isActive: true,
          },
          isPublic: true,
        },
      ];

      setEvents(mockEvents);
    } catch (err) {
      setError('Failed to load events');
      console.error('Events error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = () => {
    setEditingEvent(null);
    setEventFormOpen(true);
  };

  const handleEditEvent = (event: EventType) => {
    setEditingEvent(event);
    setEventFormOpen(true);
  };

  const handleDeleteEvent = async (eventId: number) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        // Mock API call
        setEvents(events.filter(event => event.id !== eventId));
      } catch (err) {
        setError('Failed to delete event');
      }
    }
  };

  const handleRegisterForEvent = async (eventId: number) => {
    try {
      // Mock API call
      setEvents(events.map(event => 
        event.id === eventId 
          ? { ...event, currentRegistrations: event.currentRegistrations + 1 }
          : event
      ));
    } catch (err) {
      setError('Failed to register for event');
    }
  };

  const handleViewEventDetails = async (event: EventType) => {
    setSelectedEvent(event);
    setEventDetailsOpen(true);
    try {
      // Mock registrations data
      const mockRegistrations: EventRegistration[] = [
        {
          id: 1,
          event: event,
          user: {
            id: 1,
            username: 'user1',
            email: 'user1@example.com',
            firstName: 'John',
            lastName: 'Doe',
            role: 'alumni',
            dateJoined: '2024-01-01',
            isActive: true,
          },
          registeredAt: '2024-01-15T10:00:00Z',
          status: 'registered',
        },
      ];
      setRegistrations(mockRegistrations);
    } catch (err) {
      console.error('Failed to load registrations:', err);
    }
  };

  const handleCloseEventForm = () => {
    setEventFormOpen(false);
    setEditingEvent(null);
  };

  const isEventUpcoming = (event: EventType) => new Date(event.date) > new Date();
  const isUserRegistered = (event: EventType) => {
    return registrations.some(reg => reg.event.id === event.id);
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'networking': return 'primary';
      case 'workshop': return 'secondary';
      case 'reunion': return 'success';
      case 'conference': return 'warning';
      default: return 'default';
    }
  };

  const getEventTypes = () => {
    const types = Array.from(new Set(events.map(event => event.type)));
    return types;
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box mb={4}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h4" component="h1">
            Events
          </Typography>
          {isAuthenticated && (
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleCreateEvent}
            >
              Create Event
            </Button>
          )}
        </Box>
        <Typography variant="body1" color="text.secondary">
          Discover and join upcoming alumni events
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Search and Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                placeholder="Search events..."
                value={filters.searchTerm}
                onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Event Type</InputLabel>
                <Select
                  value={filters.eventType}
                  onChange={(e) => setFilters({ ...filters, eventType: e.target.value })}
                  label="Event Type"
                >
                  <MenuItem value="">All Types</MenuItem>
                  {getEventTypes().map((type) => (
                    <MenuItem key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  label="Status"
                >
                  <MenuItem value="all">All Events</MenuItem>
                  <MenuItem value="upcoming">Upcoming</MenuItem>
                  <MenuItem value="past">Past</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Events Grid */}
      <Grid container spacing={3}>
        {filteredEvents.map((event) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={event.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    <Event />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="h2">
                      {event.title}
                    </Typography>
                    <Chip
                      label={event.type}
                      color={getEventTypeColor(event.type) as any}
                      size="small"
                    />
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" paragraph>
                  {event.description.length > 100
                    ? `${event.description.substring(0, 100)}...`
                    : event.description}
                </Typography>

                <List dense>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <CalendarToday fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText
                      primary={new Date(event.date).toLocaleDateString()}
                      secondary={event.time}
                    />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <LocationOn fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText primary={event.location} />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <People fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${event.currentRegistrations}/${event.capacity} registered`}
                    />
                  </ListItem>
                </List>

                {/* Registration Progress */}
                <Box mt={2}>
                  <LinearProgress
                    variant="determinate"
                    value={(event.currentRegistrations / event.capacity) * 100}
                    sx={{ height: 6, borderRadius: 3 }}
                  />
                </Box>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  onClick={() => handleViewEventDetails(event)}
                >
                  View Details
                </Button>
                {isAuthenticated && isEventUpcoming(event) && (
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<PersonAdd />}
                    onClick={() => handleRegisterForEvent(event.id)}
                    disabled={isUserRegistered(event) || event.currentRegistrations >= event.capacity}
                  >
                    {isUserRegistered(event) ? 'Registered' : 'Register'}
                  </Button>
                )}
                {user?.role === 'admin' && (
                  <>
                    <Button
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => handleEditEvent(event)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<Delete />}
                      onClick={() => handleDeleteEvent(event.id)}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredEvents.length === 0 && !loading && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="text.secondary">
            No events found matching your criteria
          </Typography>
        </Box>
      )}

      {/* Event Details Dialog */}
      <Dialog open={eventDetailsOpen} onClose={() => setEventDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedEvent?.title}
        </DialogTitle>
        <DialogContent>
          {selectedEvent && (
            <Box>
              <Typography variant="body1" paragraph>
                {selectedEvent.description}
              </Typography>
              <List>
                <ListItem>
                  <ListItemAvatar>
                    <CalendarToday />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Date & Time"
                    secondary={`${new Date(selectedEvent.date).toLocaleDateString()} at ${selectedEvent.time}`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <LocationOn />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Location"
                    secondary={selectedEvent.location}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <People />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Registrations"
                    secondary={`${selectedEvent.currentRegistrations} of ${selectedEvent.capacity} people registered`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Person />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Created by"
                    secondary={`${selectedEvent.createdBy.firstName} ${selectedEvent.createdBy.lastName}`}
                  />
                </ListItem>
                {selectedEvent.registrationDeadline && (
                  <ListItem>
                    <ListItemAvatar>
                      <AccessTime />
                    </ListItemAvatar>
                    <ListItemText
                      primary="Registration Deadline"
                      secondary={new Date(selectedEvent.registrationDeadline).toLocaleDateString()}
                    />
                  </ListItem>
                )}
              </List>

              {/* Registration Progress */}
              <Box mt={3}>
                <Typography variant="h6" gutterBottom>
                  Registration Progress
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={(selectedEvent.currentRegistrations / selectedEvent.capacity) * 100}
                  sx={{ height: 8, borderRadius: 4, mb: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {selectedEvent.currentRegistrations} of {selectedEvent.capacity} spots filled
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEventDetailsOpen(false)}>Close</Button>
          {isAuthenticated && selectedEvent && isEventUpcoming(selectedEvent) && (
            <Button
              variant="contained"
              startIcon={<PersonAdd />}
              onClick={() => handleRegisterForEvent(selectedEvent.id)}
              disabled={isUserRegistered(selectedEvent) || selectedEvent.currentRegistrations >= selectedEvent.capacity}
            >
              {isUserRegistered(selectedEvent) ? 'Registered' : 'Register'}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Event Form Dialog */}
      <Dialog open={eventFormOpen} onClose={handleCloseEventForm} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingEvent ? 'Edit Event' : 'Create New Event'}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Event creation and editing functionality will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEventForm}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Floating Action Button for Mobile */}
      {isAuthenticated && (
        <Fab
          color="primary"
          aria-label="create event"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: { xs: 'flex', md: 'none' },
          }}
          onClick={handleCreateEvent}
        >
          <Add />
        </Fab>
      )}
    </Container>
  );
};

export default EventsPage;
