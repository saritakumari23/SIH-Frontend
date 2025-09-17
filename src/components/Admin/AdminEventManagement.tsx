import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Avatar,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  CircularProgress,
  Alert,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Search,
  Edit,
  Delete,
  Add,
  Event,
  LocationOn,
  CalendarToday,
  People,
  MoreVert,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { Event as EventType, User } from '../../types';

const AdminEventManagement: React.FC = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<EventType[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    if (user?.role !== 'admin') {
      setError('Access denied. Admin privileges required.');
      setLoading(false);
      return;
    }

    fetchEvents();
  }, [user]);

  useEffect(() => {
    let filtered = events;

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchLower) ||
          event.description.toLowerCase().includes(searchLower) ||
          event.location.toLowerCase().includes(searchLower)
      );
    }

    if (typeFilter) {
      filtered = filtered.filter((event) => event.type === typeFilter);
    }

    if (statusFilter === 'upcoming') {
      filtered = filtered.filter((event) => new Date(event.date) > new Date());
    } else if (statusFilter === 'past') {
      filtered = filtered.filter((event) => new Date(event.date) <= new Date());
    }

    setFilteredEvents(filtered);
  }, [events, searchTerm, typeFilter, statusFilter]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockEvents: EventType[] = [
        {
          id: 1,
          title: 'Alumni Networking Mixer',
          description: 'Join us for an evening of networking and reconnecting with fellow alumni.',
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
          description: 'Learn about career advancement strategies and industry trends.',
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
          description: 'Celebrate 10 years since graduation!',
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
          description: 'Explore the latest trends in technology and AI.',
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
          isPublic: false,
        },
      ];

      setEvents(mockEvents);
    } catch (err) {
      setError('Failed to load events data');
      console.error('Event management error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditEvent = (event: EventType) => {
    setSelectedEvent(event);
    setEditDialogOpen(true);
  };

  const handleDeleteEvent = (event: EventType) => {
    setSelectedEvent(event);
    setDeleteDialogOpen(true);
  };

  const handleToggleEventStatus = async (eventId: number) => {
    try {
      // Mock API call
      setEvents(events.map(event => 
        event.id === eventId 
          ? { ...event, isPublic: !event.isPublic }
          : event
      ));
    } catch (err) {
      setError('Failed to update event status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEvent) return;

    try {
      // Mock API call
      setEvents(events.filter(event => event.id !== selectedEvent.id));
      setDeleteDialogOpen(false);
      setSelectedEvent(null);
    } catch (err) {
      setError('Failed to delete event');
    }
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

  const getEventStatus = (event: EventType) => {
    const eventDate = new Date(event.date);
    const now = new Date();
    
    if (eventDate > now) {
      return 'upcoming';
    } else {
      return 'past';
    }
  };

  const getEventStatusColor = (event: EventType) => {
    const status = getEventStatus(event);
    return status === 'upcoming' ? 'success' : 'default';
  };

  if (user?.role !== 'admin') {
    return (
      <Container maxWidth="lg">
        <Box textAlign="center" py={8}>
          <Typography variant="h4" color="text.secondary">
            Access Denied
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Admin privileges required to access this page.
          </Typography>
        </Box>
      </Container>
    );
  }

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
        <Typography variant="h4" component="h1" gutterBottom>
          Event Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage events and registrations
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  label="Event Type"
                >
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="networking">Networking</MenuItem>
                  <MenuItem value="workshop">Workshop</MenuItem>
                  <MenuItem value="reunion">Reunion</MenuItem>
                  <MenuItem value="conference">Conference</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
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

      {/* Events Table */}
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">
              Events ({filteredEvents.length})
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setEditDialogOpen(true)}
            >
              Create Event
            </Button>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Event</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Date & Time</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Registrations</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Visibility</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          {event.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {event.description.substring(0, 50)}...
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={event.type}
                        color={getEventTypeColor(event.type) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2">
                          {new Date(event.date).toLocaleDateString()}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {event.time}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{event.location}</TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <People sx={{ mr: 1, fontSize: 16 }} />
                        <Typography variant="body2">
                          {event.currentRegistrations}/{event.capacity}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getEventStatus(event)}
                        color={getEventStatusColor(event) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={event.isPublic}
                            onChange={() => handleToggleEventStatus(event.id)}
                            size="small"
                          />
                        }
                        label={event.isPublic ? 'Public' : 'Private'}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleEditEvent(event)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteEvent(event)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Edit Event Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedEvent ? 'Edit Event' : 'Create New Event'}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Event creation and editing functionality will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Event Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Event</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedEvent?.title}"?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminEventManagement;
