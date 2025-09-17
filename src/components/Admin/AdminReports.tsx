import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Avatar,
} from '@mui/material';
import {
  TrendingUp,
  People,
  Event,
  Work,
  AttachMoney,
  Message,
  School,
  Download,
  Assessment,
  BarChart,
  PieChart,
  Timeline,
  Person,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { DashboardStats } from '../../types';

const AdminReports: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [stats, setStats] = useState<DashboardStats>({
    totalAlumni: 0,
    totalStudents: 0,
    totalEvents: 0,
    activeMentorships: 0,
    totalDonations: 0,
    recentRegistrations: 0,
  });
  const [reportType, setReportType] = useState('overview');
  const [timeRange, setTimeRange] = useState('30days');

  useEffect(() => {
    if (user?.role !== 'admin') {
      setError('Access denied. Admin privileges required.');
      setLoading(false);
      return;
    }

    fetchReportData();
  }, [user, timeRange]);

  const fetchReportData = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStats({
        totalAlumni: 1250,
        totalStudents: 350,
        totalEvents: 12,
        activeMentorships: 8,
        totalDonations: 125000,
        recentRegistrations: 25,
      });
    } catch (err) {
      setError('Failed to load report data');
      console.error('Reports error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportReport = (type: string) => {
    // Mock export functionality
    alert(`Export ${type} report functionality will be implemented in the full version.`);
  };

  const getTopDepartments = () => [
    { name: 'Computer Science', count: 320, percentage: 25.6 },
    { name: 'Business Administration', count: 280, percentage: 22.4 },
    { name: 'Engineering', count: 240, percentage: 19.2 },
    { name: 'Medicine', count: 180, percentage: 14.4 },
    { name: 'Marketing', count: 120, percentage: 9.6 },
    { name: 'Finance', count: 110, percentage: 8.8 },
  ];

  const getTopCompanies = () => [
    { name: 'Google', count: 45 },
    { name: 'Microsoft', count: 38 },
    { name: 'Apple', count: 32 },
    { name: 'Amazon', count: 28 },
    { name: 'Meta', count: 25 },
    { name: 'Tesla', count: 22 },
  ];

  const getEventStats = () => [
    { type: 'Networking', count: 5, registrations: 450 },
    { type: 'Workshop', count: 3, registrations: 180 },
    { type: 'Conference', count: 2, registrations: 300 },
    { type: 'Reunion', count: 2, registrations: 200 },
  ];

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
          Reports & Analytics
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Comprehensive insights and analytics for the Alumni Connect platform
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Report Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  label="Report Type"
                >
                  <MenuItem value="overview">Overview</MenuItem>
                  <MenuItem value="users">User Analytics</MenuItem>
                  <MenuItem value="events">Event Analytics</MenuItem>
                  <MenuItem value="engagement">Engagement</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  label="Time Range"
                >
                  <MenuItem value="7days">Last 7 Days</MenuItem>
                  <MenuItem value="30days">Last 30 Days</MenuItem>
                  <MenuItem value="90days">Last 90 Days</MenuItem>
                  <MenuItem value="1year">Last Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button
                variant="outlined"
                startIcon={<Download />}
                onClick={() => handleExportReport(reportType)}
                fullWidth
              >
                Export Report
              </Button>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button
                variant="contained"
                startIcon={<Assessment />}
                onClick={() => handleExportReport('detailed')}
                fullWidth
              >
                Detailed Report
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Key Metrics */}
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
                  <Event />
                </Avatar>
                <Box>
                  <Typography variant="h4" component="div">
                    {stats.totalEvents}
                  </Typography>
                  <Typography color="text.secondary">
                    Total Events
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
                  <School />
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
        {/* Top Departments */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Top Departments
              </Typography>
              <List>
                {getTopDepartments().map((dept, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <TrendingUp />
                    </ListItemIcon>
                    <ListItemText
                      primary={dept.name}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {dept.count} alumni ({dept.percentage}%)
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={dept.percentage}
                            sx={{ mt: 1, height: 4, borderRadius: 2 }}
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

        {/* Top Companies */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Top Companies
              </Typography>
              <List>
                {getTopCompanies().map((company, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <Work />
                    </ListItemIcon>
                    <ListItemText
                      primary={company.name}
                      secondary={`${company.count} alumni`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Event Statistics */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Event Statistics
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Event Type</TableCell>
                      <TableCell>Count</TableCell>
                      <TableCell>Registrations</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {getEventStats().map((event, index) => (
                      <TableRow key={index}>
                        <TableCell>{event.type}</TableCell>
                        <TableCell>{event.count}</TableCell>
                        <TableCell>{event.registrations}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Person />
                  </ListItemIcon>
                  <ListItemText
                    primary="New user registrations"
                    secondary={`${stats.recentRegistrations} in the last 30 days`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Event />
                  </ListItemIcon>
                  <ListItemText
                    primary="Event registrations"
                    secondary="450 total registrations"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Message />
                  </ListItemIcon>
                  <ListItemText
                    primary="Messages sent"
                    secondary="1,250 messages in the last 30 days"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <AttachMoney />
                  </ListItemIcon>
                  <ListItemText
                    primary="Donations received"
                    secondary={`$${stats.totalDonations.toLocaleString()} total raised`}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Additional Reports */}
      <Box mt={4}>
        <Typography variant="h6" gutterBottom>
          Additional Reports
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              startIcon={<BarChart />}
              onClick={() => handleExportReport('user-growth')}
              fullWidth
            >
              User Growth Report
            </Button>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              startIcon={<PieChart />}
              onClick={() => handleExportReport('demographics')}
              fullWidth
            >
              Demographics Report
            </Button>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              startIcon={<Timeline />}
              onClick={() => handleExportReport('engagement')}
              fullWidth
            >
              Engagement Report
            </Button>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              variant="outlined"
              startIcon={<AttachMoney />}
              onClick={() => handleExportReport('financial')}
              fullWidth
            >
              Financial Report
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminReports;
