import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  People,
  Event,
  Work,
  AttachMoney,
  TrendingUp,
  PersonAdd,
  CalendarToday,
  School,
  Message,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Event as EventType, JobPosting, FundraisingCampaign, DashboardStats } from '../../types';

const AlumniDashboard: React.FC = () => {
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
  const [recentAlumni, setRecentAlumni] = useState<User[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<EventType[]>([]);
  const [recentJobs, setRecentJobs] = useState<JobPosting[]>([]);
  const [activeCampaigns, setActiveCampaigns] = useState<FundraisingCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Mock data - replace with actual API calls
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockAlumni: User[] = [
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
            role: 'alumni',
            graduationYear: '2016',
            department: 'Business',
            currentCompany: 'Microsoft',
            jobTitle: 'Product Manager',
            location: 'Seattle, WA',
            industry: 'Technology',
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
            createdBy: mockAlumni[0],
            isPublic: true,
          },
          {
            id: 2,
            title: 'Career Development Workshop',
            description: 'Learn about career advancement strategies and industry trends.',
            date: '2024-02-20',
            time: '14:00',
            location: 'Online',
            type: 'workshop',
            capacity: 50,
            currentRegistrations: 23,
            createdBy: mockAlumni[1],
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
            postedBy: mockAlumni[0],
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
            createdBy: mockAlumni[0],
            donationsCount: 45,
            progressPercentage: 50,
            category: 'scholarship',
            isActive: true,
          },
        ];

        setRecentAlumni(mockAlumni);
        setUpcomingEvents(mockEvents);
        setRecentJobs(mockJobs);
        setActiveCampaigns(mockCampaigns);

        setStats({
          totalAlumni: 1250,
          totalStudents: 350,
          totalEvents: 12,
          activeMentorships: 8,
          totalDonations: 125000,
          recentRegistrations: 25,
        });
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'alumni': return 'primary';
      case 'student': return 'secondary';
      case 'admin': return 'error';
      default: return 'default';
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
          {getGreeting()}, {user?.firstName}! 👋
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome to your Alumni Connect dashboard. Here's what's happening in your community.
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
                    {stats.totalAlumni}
                  </Typography>
                  <Typography color="text.secondary">
                    Alumni Members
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
                  <Event />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.totalEvents}
                  </Typography>
                  <Typography color="text.secondary">
                    Upcoming Events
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
                  <Work />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.activeMentorships}
                  </Typography>
                  <Typography color="text.secondary">
                    Active Mentorships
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
                  <AttachMoney />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    ${stats.totalDonations.toLocaleString()}
                  </Typography>
                  <Typography color="text.secondary">
                    Total Donations
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Alumni */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography variant="h6" component="h2">
                  Recent Alumni
                </Typography>
                <Button size="small" startIcon={<PersonAdd />} onClick={() => navigate('/directory')}>
                  View All
                </Button>
              </Box>
              <List>
                {recentAlumni.map((alumni) => (
                  <ListItem key={alumni.id} divider>
                    <ListItemAvatar>
                      <Avatar>
                        {alumni.firstName[0]}{alumni.lastName[0]}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${alumni.firstName} ${alumni.lastName}`}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {alumni.jobTitle} at {alumni.currentCompany}
                          </Typography>
                          <Chip
                            label={alumni.role}
                            size="small"
                            color={getRoleColor(alumni.role) as any}
                            sx={{ mt: 0.5 }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography variant="h6" component="h2">
                  Upcoming Events
                </Typography>
                <Button size="small" startIcon={<CalendarToday />} onClick={() => navigate('/events')}>
                  View All
                </Button>
              </Box>
              <List>
                {upcomingEvents.map((event) => (
                  <ListItem key={event.id} divider>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'secondary.main' }}>
                        <Event />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={event.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {new Date(event.date).toLocaleDateString()} at {event.location}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {event.currentRegistrations} registrations
                          </Typography>
                        </Box>
                      }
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
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography variant="h6" component="h2">
                  Recent Job Postings
                </Typography>
                <Button size="small" startIcon={<Work />} onClick={() => navigate('/jobs')}>
                  View All
                </Button>
              </Box>
              <List>
                {recentJobs.map((job) => (
                  <ListItem key={job.id} divider>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'success.main' }}>
                        <Work />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={job.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {job.company} • {job.location}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Posted {new Date(job.postedAt).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Active Campaigns */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography variant="h6" component="h2">
                  Active Fundraising
                </Typography>
                <Button size="small" startIcon={<TrendingUp />} onClick={() => navigate('/fundraising')}>
                  View All
                </Button>
              </Box>
              <List>
                {activeCampaigns.map((campaign) => (
                  <ListItem key={campaign.id} divider>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'warning.main' }}>
                        <AttachMoney />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={campaign.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            ${campaign.raisedAmount.toLocaleString()} raised of ${campaign.goalAmount.toLocaleString()}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {campaign.progressPercentage}% complete
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AlumniDashboard;

