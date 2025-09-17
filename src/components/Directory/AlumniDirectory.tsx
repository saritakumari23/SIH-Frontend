import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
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
  ListItemIcon,
  Pagination,
} from '@mui/material';
import {
  Search,
  Person,
  Work,
  School,
  Email,
  Phone,
  LinkedIn,
  Message,
  LocationOn,
  FilterList,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { User, SearchFilters } from '../../types';

const AlumniDirectory: React.FC = () => {
  const { user } = useAuth();
  const [alumni, setAlumni] = useState<User[]>([]);
  const [filteredAlumni, setFilteredAlumni] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [selectedAlumni, setSelectedAlumni] = useState<User | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(12);

  const [filters, setFilters] = useState<SearchFilters>({
    searchTerm: '',
    graduationYear: '',
    department: '',
    industry: '',
    location: '',
    role: '',
  });

  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        setLoading(true);
        
        // Mock data - replace with actual API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockAlumni: User[] = [
          {
            id: 1,
            username: 'jane.smith',
            email: 'jane.smith@example.com',
            firstName: 'Jane',
            lastName: 'Smith',
            role: 'alumni',
            phone: '+1-555-0123',
            linkedin: 'https://linkedin.com/in/janesmith',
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
            phone: '+1-555-0124',
            linkedin: 'https://linkedin.com/in/mikejohnson',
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
          {
            id: 3,
            username: 'sarah.wilson',
            email: 'sarah.wilson@example.com',
            firstName: 'Sarah',
            lastName: 'Wilson',
            role: 'alumni',
            phone: '+1-555-0125',
            linkedin: 'https://linkedin.com/in/sarahwilson',
            graduationYear: '2019',
            department: 'Marketing',
            currentCompany: 'Apple',
            jobTitle: 'Marketing Director',
            bio: 'Creative marketing professional with expertise in digital campaigns and brand strategy.',
            location: 'Cupertino, CA',
            industry: 'Technology',
            dateJoined: '2024-01-08',
            isActive: true,
          },
          {
            id: 4,
            username: 'david.brown',
            email: 'david.brown@example.com',
            firstName: 'David',
            lastName: 'Brown',
            role: 'alumni',
            phone: '+1-555-0126',
            linkedin: 'https://linkedin.com/in/davidbrown',
            graduationYear: '2017',
            department: 'Finance',
            currentCompany: 'Goldman Sachs',
            jobTitle: 'Investment Analyst',
            bio: 'Financial analyst with expertise in investment strategies and market analysis.',
            location: 'New York, NY',
            industry: 'Finance',
            dateJoined: '2024-01-05',
            isActive: true,
          },
          {
            id: 5,
            username: 'emma.davis',
            email: 'emma.davis@example.com',
            firstName: 'Emma',
            lastName: 'Davis',
            role: 'alumni',
            phone: '+1-555-0127',
            linkedin: 'https://linkedin.com/in/emmadavis',
            graduationYear: '2020',
            department: 'Engineering',
            currentCompany: 'Tesla',
            jobTitle: 'Mechanical Engineer',
            bio: 'Mechanical engineer passionate about sustainable technology and innovation.',
            location: 'Palo Alto, CA',
            industry: 'Automotive',
            dateJoined: '2024-01-03',
            isActive: true,
          },
          {
            id: 6,
            username: 'alex.garcia',
            email: 'alex.garcia@example.com',
            firstName: 'Alex',
            lastName: 'Garcia',
            role: 'alumni',
            phone: '+1-555-0128',
            linkedin: 'https://linkedin.com/in/alexgarcia',
            graduationYear: '2015',
            department: 'Medicine',
            currentCompany: 'Mayo Clinic',
            jobTitle: 'Physician',
            bio: 'Dedicated physician committed to providing quality healthcare and medical research.',
            location: 'Rochester, MN',
            industry: 'Healthcare',
            dateJoined: '2024-01-01',
            isActive: true,
          },
        ];

        setAlumni(mockAlumni);
        setFilteredAlumni(mockAlumni);
      } catch (err) {
        setError('Failed to load alumni directory');
        console.error('Alumni directory error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlumni();
  }, []);

  useEffect(() => {
    let filtered = alumni;

    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (alumni) =>
          `${alumni.firstName} ${alumni.lastName}`.toLowerCase().includes(searchLower) ||
          alumni.department?.toLowerCase().includes(searchLower) ||
          alumni.currentCompany?.toLowerCase().includes(searchLower) ||
          alumni.jobTitle?.toLowerCase().includes(searchLower) ||
          alumni.location?.toLowerCase().includes(searchLower)
      );
    }

    if (filters.graduationYear) {
      filtered = filtered.filter((alumni) => alumni.graduationYear === filters.graduationYear);
    }

    if (filters.department) {
      filtered = filtered.filter((alumni) => alumni.department === filters.department);
    }

    if (filters.industry) {
      filtered = filtered.filter((alumni) => alumni.industry === filters.industry);
    }

    if (filters.location) {
      filtered = filtered.filter((alumni) => 
        alumni.location?.toLowerCase().includes(filters.location?.toLowerCase() || '')
      );
    }

    if (filters.role) {
      filtered = filtered.filter((alumni) => alumni.role === filters.role);
    }

    setFilteredAlumni(filtered);
    setPage(1);
  }, [alumni, filters]);

  const handleViewProfile = (alumni: User) => {
    setSelectedAlumni(alumni);
    setProfileOpen(true);
  };

  const handleCloseProfile = () => {
    setProfileOpen(false);
    setSelectedAlumni(null);
  };

  const handleSendMessage = (alumni: User) => {
    // Mock message functionality
    alert(`Message functionality will be implemented. This would send a message to ${alumni.firstName} ${alumni.lastName}`);
  };

  const getDepartments = () => {
    const departments = Array.from(new Set(alumni.map((alumni) => alumni.department).filter(Boolean)));
    return departments.sort();
  };

  const getIndustries = () => {
    const industries = Array.from(new Set(alumni.map((alumni) => alumni.industry).filter(Boolean)));
    return industries.sort();
  };

  const getGraduationYears = () => {
    const years = Array.from(new Set(alumni.map((alumni) => alumni.graduationYear).filter(Boolean)));
    return years.sort((a, b) => (b || '').localeCompare(a || ''));
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'alumni': return 'primary';
      case 'student': return 'secondary';
      case 'admin': return 'error';
      default: return 'default';
    }
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const paginatedAlumni = filteredAlumni.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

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
          Alumni Directory
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Connect with fellow alumni from your institution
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
                placeholder="Search by name, company, job title, or location..."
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
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={filters.department}
                  onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                  label="Department"
                >
                  <MenuItem value="">All Departments</MenuItem>
                  {getDepartments().map((dept) => (
                    <MenuItem key={dept} value={dept}>
                      {dept}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Industry</InputLabel>
                <Select
                  value={filters.industry}
                  onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
                  label="Industry"
                >
                  <MenuItem value="">All Industries</MenuItem>
                  {getIndustries().map((industry) => (
                    <MenuItem key={industry} value={industry}>
                      {industry}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Graduation Year</InputLabel>
                <Select
                  value={filters.graduationYear}
                  onChange={(e) => setFilters({ ...filters, graduationYear: e.target.value })}
                  label="Graduation Year"
                >
                  <MenuItem value="">All Years</MenuItem>
                  {getGraduationYears().map((year) => (
                    <MenuItem key={year} value={year}>
                      {year}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Results Count */}
      <Box mb={3}>
        <Typography variant="body2" color="text.secondary">
          Showing {filteredAlumni.length} alumni member{filteredAlumni.length !== 1 ? 's' : ''}
        </Typography>
      </Box>

      {/* Alumni Grid */}
      <Grid container spacing={3}>
        {paginatedAlumni.map((alumni) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={alumni.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar sx={{ width: 56, height: 56, mr: 2, bgcolor: 'primary.main' }}>
                    {alumni.firstName[0]}{alumni.lastName[0]}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="h2">
                      {alumni.firstName} {alumni.lastName}
                    </Typography>
                    <Chip
                      label={alumni.role}
                      size="small"
                      color={getRoleColor(alumni.role) as any}
                    />
                  </Box>
                </Box>

                {alumni.jobTitle && alumni.currentCompany && (
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {alumni.jobTitle} at {alumni.currentCompany}
                  </Typography>
                )}

                <List dense>
                  {alumni.department && (
                    <ListItem disablePadding>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <School fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={alumni.department}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  )}
                  {alumni.graduationYear && (
                    <ListItem disablePadding>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Person fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={`Class of ${alumni.graduationYear}`}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  )}
                  {alumni.location && (
                    <ListItem disablePadding>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <LocationOn fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={alumni.location}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  )}
                </List>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  onClick={() => handleViewProfile(alumni)}
                >
                  View Profile
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<Message />}
                  onClick={() => handleSendMessage(alumni)}
                >
                  Message
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {filteredAlumni.length > itemsPerPage && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={Math.ceil(filteredAlumni.length / itemsPerPage)}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}

      {filteredAlumni.length === 0 && !loading && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="text.secondary">
            No alumni found matching your criteria
          </Typography>
        </Box>
      )}

      {/* Profile Dialog */}
      <Dialog open={profileOpen} onClose={handleCloseProfile} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedAlumni && `${selectedAlumni.firstName} ${selectedAlumni.lastName}`}
        </DialogTitle>
        <DialogContent>
          {selectedAlumni && (
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Box textAlign="center">
                  <Avatar
                    sx={{
                      width: 120,
                      height: 120,
                      mx: 'auto',
                      mb: 2,
                      bgcolor: 'primary.main',
                      fontSize: '2rem',
                    }}
                  >
                    {selectedAlumni.firstName[0]}{selectedAlumni.lastName[0]}
                  </Avatar>
                  <Chip
                    label={selectedAlumni.role}
                    color={getRoleColor(selectedAlumni.role) as any}
                    sx={{ mb: 2 }}
                  />
                </Box>
              </Grid>
              <Grid size={{ xs: 12, md: 8 }}>
                <List>
                  {selectedAlumni.email && (
                    <ListItem>
                      <ListItemIcon>
                        <Email />
                      </ListItemIcon>
                      <ListItemText primary={selectedAlumni.email} />
                    </ListItem>
                  )}
                  {selectedAlumni.phone && (
                    <ListItem>
                      <ListItemIcon>
                        <Phone />
                      </ListItemIcon>
                      <ListItemText primary={selectedAlumni.phone} />
                    </ListItem>
                  )}
                  {selectedAlumni.linkedin && (
                    <ListItem>
                      <ListItemIcon>
                        <LinkedIn />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Button
                            href={selectedAlumni.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="small"
                          >
                            View LinkedIn Profile
                          </Button>
                        }
                      />
                    </ListItem>
                  )}
                  {selectedAlumni.department && (
                    <ListItem>
                      <ListItemIcon>
                        <School />
                      </ListItemIcon>
                      <ListItemText primary={selectedAlumni.department} />
                    </ListItem>
                  )}
                  {selectedAlumni.graduationYear && (
                    <ListItem>
                      <ListItemIcon>
                        <Person />
                      </ListItemIcon>
                      <ListItemText primary={`Class of ${selectedAlumni.graduationYear}`} />
                    </ListItem>
                  )}
                  {selectedAlumni.currentCompany && (
                    <ListItem>
                      <ListItemIcon>
                        <Work />
                      </ListItemIcon>
                      <ListItemText
                        primary={selectedAlumni.jobTitle}
                        secondary={selectedAlumni.currentCompany}
                      />
                    </ListItem>
                  )}
                  {selectedAlumni.location && (
                    <ListItem>
                      <ListItemIcon>
                        <LocationOn />
                      </ListItemIcon>
                      <ListItemText primary={selectedAlumni.location} />
                    </ListItem>
                  )}
                  {selectedAlumni.bio && (
                    <ListItem>
                      <ListItemText
                        primary="Bio"
                        secondary={selectedAlumni.bio}
                      />
                    </ListItem>
                  )}
                </List>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseProfile}>Close</Button>
          <Button 
            variant="contained" 
            startIcon={<Message />}
            onClick={() => selectedAlumni && handleSendMessage(selectedAlumni)}
          >
            Send Message
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AlumniDirectory;
