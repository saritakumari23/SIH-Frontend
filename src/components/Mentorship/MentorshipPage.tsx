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
  Fab,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Search,
  School,
  Person,
  Message,
  Add,
  CheckCircle,
  Cancel,
  Pending,
  PersonAdd,
  TrendingUp,
  Star,
  Work,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { MentorshipRequest, User } from '../../types';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`mentorship-tabpanel-${index}`}
      aria-labelledby={`mentorship-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const MentorshipPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [mentorshipRequests, setMentorshipRequests] = useState<MentorshipRequest[]>([]);
  const [filteredRequests, setFilteredRequests] = useState<MentorshipRequest[]>([]);
  const [availableMentors, setAvailableMentors] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState<MentorshipRequest | null>(null);
  const [requestDetailsOpen, setRequestDetailsOpen] = useState(false);
  const [newRequestOpen, setNewRequestOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = mentorshipRequests;

    if (searchTerm) {
      filtered = filtered.filter(
        (request) =>
          request.mentor.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.mentor.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.mentee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.mentee.lastName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((request) => request.status === statusFilter);
    }

    setFilteredRequests(filtered);
  }, [mentorshipRequests, searchTerm, statusFilter]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockMentors: User[] = [
        {
          id: 1,
          username: 'jane.smith',
          email: 'jane.smith@example.com',
          firstName: 'Jane',
          lastName: 'Smith',
          role: 'alumni',
          graduationYear: '2018',
          department: 'Computer Science',
          currentCompany: 'Google',
          jobTitle: 'Senior Software Engineer',
          bio: 'Passionate about technology and helping others grow in their careers.',
          location: 'Mountain View, CA',
          industry: 'Technology',
          dateJoined: '2024-01-15',
          isActive: true,
        },
        {
          id: 2,
          username: 'mike.johnson',
          email: 'mike.johnson@example.com',
          firstName: 'Mike',
          lastName: 'Johnson',
          role: 'alumni',
          graduationYear: '2016',
          department: 'Business Administration',
          currentCompany: 'Microsoft',
          jobTitle: 'Product Manager',
          bio: 'Experienced product manager with a passion for innovation and user experience.',
          location: 'Seattle, WA',
          industry: 'Technology',
          dateJoined: '2024-01-10',
          isActive: true,
        },
      ];

      const mockRequests: MentorshipRequest[] = [
        {
          id: 1,
          mentor: mockMentors[0],
          mentee: {
            id: 3,
            username: 'student1',
            email: 'student1@university.edu',
            firstName: 'Alex',
            lastName: 'Student',
            role: 'student',
            graduationYear: '2025',
            department: 'Computer Science',
            dateJoined: '2024-01-20',
            isActive: true,
          },
          message: 'I am a computer science student interested in software engineering. I would love to learn about your career path and get guidance on building my skills.',
          status: 'pending',
          requestedAt: '2024-01-25T10:00:00Z',
          expertiseAreas: ['Software Engineering', 'Career Development'],
          expectedDuration: '3-6 months',
          goals: 'Learn about software engineering career paths and improve coding skills',
        },
        {
          id: 2,
          mentor: mockMentors[1],
          mentee: {
            id: 4,
            username: 'student2',
            email: 'student2@university.edu',
            firstName: 'Sarah',
            lastName: 'Student',
            role: 'student',
            graduationYear: '2025',
            department: 'Business',
            dateJoined: '2024-01-22',
            isActive: true,
          },
          message: 'I am interested in product management and would appreciate guidance on breaking into this field.',
          status: 'accepted',
          requestedAt: '2024-01-20T14:30:00Z',
          expertiseAreas: ['Product Management', 'Business Strategy'],
          expectedDuration: '6 months',
          goals: 'Understand product management role and develop relevant skills',
        },
      ];

      setMentorshipRequests(mockRequests);
      setAvailableMentors(mockMentors);
    } catch (err) {
      setError('Failed to load mentorship data');
      console.error('Mentorship error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleRespondToRequest = async (requestId: number, action: 'accept' | 'reject') => {
    try {
      // Mock API call
      setMentorshipRequests(requests => 
        requests.map(request => 
          request.id === requestId 
            ? { ...request, status: action === 'accept' ? 'accepted' : 'rejected' }
            : request
        )
      );
    } catch (err) {
      setError('Failed to respond to mentorship request');
    }
  };

  const handleViewRequestDetails = (request: MentorshipRequest) => {
    setSelectedRequest(request);
    setRequestDetailsOpen(true);
  };

  const handleRequestMentorship = (mentor: User) => {
    // Mock mentorship request
    alert(`Mentorship request functionality will be implemented. This would send a request to ${mentor.firstName} ${mentor.lastName}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'success';
      case 'rejected': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle />;
      case 'rejected': return <Cancel />;
      case 'pending': return <Pending />;
      default: return <Pending />;
    }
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
        <Typography variant="h4" component="h1" gutterBottom>
          Mentorship Program
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Connect with experienced alumni for guidance and support
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="My Mentorship Requests" />
            <Tab label="Available Mentors" />
            <Tab label="Become a Mentor" />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          {/* Search and Filters */}
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, md: 8 }}>
                <TextField
                  fullWidth
                  placeholder="Search mentorship requests..."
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
              <Grid size={{ xs: 12, md: 4 }}>
                <FormControl fullWidth>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    label="Status"
                  >
                    <MenuItem value="all">All Requests</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="accepted">Accepted</MenuItem>
                    <MenuItem value="rejected">Rejected</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>

          {/* Mentorship Requests Grid */}
          <Grid container spacing={3}>
            {filteredRequests.map((request) => (
              <Grid size={{ xs: 12, md: 6 }} key={request.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box display="flex" alignItems="center" mb={2}>
                      <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                        <School />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" component="h2">
                          {request.mentor.firstName} {request.mentor.lastName}
                        </Typography>
                        <Chip
                          label={request.status}
                          color={getStatusColor(request.status) as any}
                          size="small"
                          icon={getStatusIcon(request.status)}
                        />
                      </Box>
                    </Box>

                    <Typography variant="body2" color="text.secondary" paragraph>
                      {request.message.length > 100
                        ? `${request.message.substring(0, 100)}...`
                        : request.message}
                    </Typography>

                    <List dense>
                      <ListItem disablePadding>
                        <ListItemAvatar sx={{ minWidth: 32 }}>
                          <Person fontSize="small" />
                        </ListItemAvatar>
                        <ListItemText
                          primary="Mentee"
                          secondary={`${request.mentee.firstName} ${request.mentee.lastName}`}
                        />
                      </ListItem>
                      <ListItem disablePadding>
                        <ListItemAvatar sx={{ minWidth: 32 }}>
                          <Message fontSize="small" />
                        </ListItemAvatar>
                        <ListItemText
                          primary="Requested"
                          secondary={new Date(request.requestedAt).toLocaleDateString()}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      onClick={() => handleViewRequestDetails(request)}
                    >
                      View Details
                    </Button>
                    {user?.id === request.mentor.id && request.status === 'pending' && (
                      <>
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          startIcon={<CheckCircle />}
                          onClick={() => handleRespondToRequest(request.id, 'accept')}
                        >
                          Accept
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          color="error"
                          startIcon={<Cancel />}
                          onClick={() => handleRespondToRequest(request.id, 'reject')}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {filteredRequests.length === 0 && (
            <Box textAlign="center" py={4}>
              <Typography variant="h6" color="text.secondary">
                No mentorship requests found
              </Typography>
            </Box>
          )}
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Typography variant="h6" gutterBottom>
            Available Mentors
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Connect with experienced alumni who are willing to mentor students and fellow alumni.
          </Typography>

          <Grid container spacing={3}>
            {availableMentors.map((mentor) => (
              <Grid size={{ xs: 12, md: 6 }} key={mentor.id}>
                <Card>
                  <CardContent>
                    <Box display="flex" alignItems="center" mb={2}>
                      <Avatar sx={{ width: 56, height: 56, mr: 2, bgcolor: 'primary.main' }}>
                        {mentor.firstName[0]}{mentor.lastName[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="h6">
                          {mentor.firstName} {mentor.lastName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {mentor.jobTitle} at {mentor.currentCompany}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography variant="body2" color="text.secondary" paragraph>
                      {mentor.bio}
                    </Typography>

                    <List dense>
                      <ListItem disablePadding>
                        <ListItemAvatar sx={{ minWidth: 32 }}>
                          <Work fontSize="small" />
                        </ListItemAvatar>
                        <ListItemText
                          primary={mentor.industry}
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                      <ListItem disablePadding>
                        <ListItemAvatar sx={{ minWidth: 32 }}>
                          <School fontSize="small" />
                        </ListItemAvatar>
                        <ListItemText
                          primary={`Class of ${mentor.graduationYear}`}
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<PersonAdd />}
                      onClick={() => handleRequestMentorship(mentor)}
                    >
                      Request Mentorship
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Box textAlign="center" py={4}>
            <School sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Become a Mentor
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Share your experience and help guide the next generation of professionals.
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setNewRequestOpen(true)}
            >
              Apply to Become a Mentor
            </Button>
          </Box>
        </TabPanel>
      </Card>

      {/* Request Details Dialog */}
      <Dialog open={requestDetailsOpen} onClose={() => setRequestDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          Mentorship Request Details
        </DialogTitle>
        <DialogContent>
          {selectedRequest && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedRequest.mentor.firstName} {selectedRequest.mentor.lastName}
              </Typography>
              <Typography variant="body1" paragraph>
                {selectedRequest.message}
              </Typography>
              <List>
                <ListItem>
                  <ListItemAvatar>
                    <Person />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Mentee"
                    secondary={`${selectedRequest.mentee.firstName} ${selectedRequest.mentee.lastName}`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Message />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Requested on"
                    secondary={new Date(selectedRequest.requestedAt).toLocaleDateString()}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    {getStatusIcon(selectedRequest.status)}
                  </ListItemAvatar>
                  <ListItemText
                    primary="Status"
                    secondary={selectedRequest.status}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <TrendingUp />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Goals"
                    secondary={selectedRequest.goals}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Star />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Expected Duration"
                    secondary={selectedRequest.expectedDuration}
                  />
                </ListItem>
              </List>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRequestDetailsOpen(false)}>Close</Button>
          {user?.id === selectedRequest?.mentor.id && selectedRequest?.status === 'pending' && (
            <>
              <Button
                variant="contained"
                color="success"
                startIcon={<CheckCircle />}
                onClick={() => handleRespondToRequest(selectedRequest.id, 'accept')}
              >
                Accept
              </Button>
              <Button
                variant="contained"
                color="error"
                startIcon={<Cancel />}
                onClick={() => handleRespondToRequest(selectedRequest.id, 'reject')}
              >
                Reject
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>

      {/* New Request Dialog */}
      <Dialog open={newRequestOpen} onClose={() => setNewRequestOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Apply to Become a Mentor
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Mentor application form will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNewRequestOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Floating Action Button for Mobile */}
      {isAuthenticated && (
        <Fab
          color="primary"
          aria-label="request mentorship"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: { xs: 'flex', md: 'none' },
          }}
          onClick={() => setNewRequestOpen(true)}
        >
          <Add />
        </Fab>
      )}
    </Container>
  );
};

export default MentorshipPage;
