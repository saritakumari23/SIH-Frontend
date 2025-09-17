import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import {
  People,
  Event,
  Work,
  AttachMoney,
  TrendingUp,
  AdminPanelSettings,
  PersonAdd,
  EventNote,
  WorkOutline,
  Money,
  Notifications,
  Assessment,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Event as EventType, JobPosting, FundraisingCampaign, DashboardStats } from '../../types';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    totalAlumni: 0,
    totalStudents: 0,
    totalEvents: 0,
    activeMentorships: 0,
    totalDonations: 0,
    recentRegistrations: 0,
  });
  const [recentUsers, setRecentUsers] = useState<User[]>([]);
  const [recentEvents, setRecentEvents] = useState<EventType[]>([]);
  const [recentJobs, setRecentJobs] = useState<JobPosting[]>([]);
  const [recentCampaigns, setRecentCampaigns] = useState<FundraisingCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (user?.role !== 'admin') {
      setError('Access denied. Admin privileges required.');
      setLoading(false);
      return;
    }

    fetchAdminData();
  }, [user]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUsers: User[] = [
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
          jobTitle: 'Software Engineer',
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
          role: 'student',
          graduationYear: '2025',
          department: 'Business',
          location: 'Campus',
          industry: 'Education',
          dateJoined: '2024-01-10',
          isActive: true,
        },
      ];

      const mockEvents: EventType[] = [
        {
          id: 1,
          title: 'Alumni Networking Mixer',
          description: 'Join us for an evening of networking and reconnecting with fellow alumni.',
          date: '2024-02-15',
          time: '18:00',
          location: 'University Campus',
          type: 'networking',
          capacity: 100,
          currentRegistrations: 45,
          createdBy: mockUsers[0],
          isPublic: true,
        },
      ];

      const mockJobs: JobPosting[] = [
        {
          id: 1,
          title: 'Senior Software Engineer',
          description: 'Looking for an experienced software engineer to join our team.',
          company: 'Tech Corp',
          location: 'San Francisco, CA',
          salaryRange: '$120,000 - $150,000',
          employmentType: 'full-time',
          experienceLevel: 'senior',
          postedBy: mockUsers[0],
          postedAt: '2024-01-20',
          requirements: ['5+ years experience', 'React/Node.js', 'Team leadership'],
          benefits: ['Health insurance', '401k', 'Flexible hours'],
          isActive: true,
        },
      ];

      const mockCampaigns: FundraisingCampaign[] = [
        {
          id: 1,
          title: 'Scholarship Fund 2024',
          description: 'Support deserving students with financial aid.',
          goalAmount: 50000,
          raisedAmount: 25000,
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          createdBy: mockUsers[0],
          donationsCount: 45,
          progressPercentage: 50,
          category: 'scholarship',
          isActive: true,
        },
      ];

      setRecentUsers(mockUsers);
      setRecentEvents(mockEvents);
      setRecentJobs(mockJobs);
      setRecentCampaigns(mockCampaigns);

      setStats({
        totalAlumni: 1250,
        totalStudents: 350,
        totalEvents: 12,
        activeMentorships: 8,
        totalDonations: 125000,
        recentRegistrations: 25,
      });
    } catch (err) {
      setError('Failed to load admin data');
      console.error('Admin dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'alumni': return 'primary';
      case 'student': return 'secondary';
      case 'admin': return 'error';
      default: return 'default';
    }
  };

  if (user?.role !== 'admin') {
    return (
      <Container maxWidth="lg">
        <Box textAlign="center" py={8}>
          <AdminPanelSettings sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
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
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and monitor the Alumni Connect platform
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                  <People />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.totalAlumni + stats.totalStudents}
                  </Typography>
                  <Typography color="text.secondary">
                    Total Users
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
                  <PersonAdd />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.totalAlumni}
                  </Typography>
                  <Typography color="text.secondary">
                    Alumni
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'success.main', mr: 2 }}>
                  <EventNote />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.totalEvents}
                  </Typography>
                  <Typography color="text.secondary">
                    Events
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Avatar sx={{ bgcolor: 'warning.main', mr: 2 }}>
                  <Money />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    ${stats.totalDonations.toLocaleString()}
                  </Typography>
                  <Typography color="text.secondary">
                    Donations
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Users */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                Recent Users
              </Typography>
              <List>
                {recentUsers.map((user) => (
                  <ListItem key={user.id} divider>
                    <ListItemAvatar>
                      <Avatar>
                        {user.firstName[0]}{user.lastName[0]}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${user.firstName} ${user.lastName}`}
                      secondary={user.email}
                    />
                    <Chip
                      label={user.role}
                      size="small"
                      color={getRoleColor(user.role) as any}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Events */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                Recent Events
              </Typography>
              <List>
                {recentEvents.map((event) => (
                  <ListItem key={event.id} divider>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'secondary.main' }}>
                        <EventNote />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={event.title}
                      secondary={`${event.currentRegistrations} registrations`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Jobs */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                Recent Job Postings
              </Typography>
              <List>
                {recentJobs.map((job) => (
                  <ListItem key={job.id} divider>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'success.main' }}>
                        <WorkOutline />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={job.title}
                      secondary={job.company}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Campaigns */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                Recent Fundraising Campaigns
              </Typography>
              <List>
                {recentCampaigns.map((campaign) => (
                  <ListItem key={campaign.id} divider>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'warning.main' }}>
                        <AttachMoney />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={campaign.title}
                      secondary={`$${campaign.raisedAmount.toLocaleString()} raised`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Box mt={4}>
        <Typography variant="h6" gutterBottom>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<PersonAdd />}
              onClick={() => navigate('/admin/alumni')}
            >
              Manage Users
            </Button>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<EventNote />}
              onClick={() => navigate('/admin/events')}
            >
              Manage Events
            </Button>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<WorkOutline />}
              onClick={() => navigate('/admin/communication')}
            >
              Manage Jobs
            </Button>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<Assessment />}
              onClick={() => navigate('/admin/reports')}
            >
              View Reports
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminDashboard;

