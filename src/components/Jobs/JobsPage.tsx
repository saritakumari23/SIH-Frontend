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
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Fab,
  Divider,
} from '@mui/material';
import {
  Search,
  Work,
  LocationOn,
  CalendarToday,
  Person,
  Add,
  Edit,
  Delete,
  Send as Apply,
  Business,
  AttachMoney,
  Schedule,
  School,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { JobPosting, User } from '../../types';

const JobsPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [employmentTypeFilter, setEmploymentTypeFilter] = useState('');
  const [experienceLevelFilter, setExperienceLevelFilter] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [jobDetailsOpen, setJobDetailsOpen] = useState(false);
  const [jobFormOpen, setJobFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobPosting | null>(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    let filtered = jobs;

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.location.toLowerCase().includes(searchLower)
      );
    }

    if (employmentTypeFilter) {
      filtered = filtered.filter((job) => job.employmentType === employmentTypeFilter);
    }

    if (experienceLevelFilter) {
      filtered = filtered.filter((job) => job.experienceLevel === experienceLevelFilter);
    }

    setFilteredJobs(filtered);
  }, [jobs, searchTerm, employmentTypeFilter, experienceLevelFilter]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockJobs: JobPosting[] = [
        {
          id: 1,
          title: 'Senior Software Engineer',
          description: 'We are looking for an experienced software engineer to join our team. You will be responsible for developing and maintaining our core platform, working with modern technologies, and mentoring junior developers.',
          company: 'Tech Corp',
          location: 'San Francisco, CA',
          salaryRange: '$120,000 - $150,000',
          employmentType: 'full-time',
          experienceLevel: 'senior',
          postedBy: {
            id: 1,
            username: 'jane.smith',
            email: 'jane.smith@example.com',
            firstName: 'Jane',
            lastName: 'Smith',
            role: 'alumni',
            graduationYear: '2018',
            department: 'Computer Science',
            currentCompany: 'Tech Corp',
            jobTitle: 'Senior Software Engineer',
            dateJoined: '2024-01-15',
            isActive: true,
          },
          postedAt: '2024-01-20T10:00:00Z',
          applicationDeadline: '2024-02-20T23:59:59Z',
          requirements: [
            '5+ years of software development experience',
            'Proficiency in React, Node.js, and TypeScript',
            'Experience with cloud platforms (AWS, Azure, or GCP)',
            'Strong problem-solving and communication skills',
            'Bachelor\'s degree in Computer Science or related field'
          ],
          benefits: [
            'Competitive salary and equity',
            'Comprehensive health insurance',
            '401(k) with company matching',
            'Flexible work arrangements',
            'Professional development budget',
            'Unlimited PTO'
          ],
          isActive: true,
        },
        {
          id: 2,
          title: 'Product Manager',
          description: 'Join our product team to drive the development of innovative solutions. You will work closely with engineering, design, and business teams to define product strategy and roadmap.',
          company: 'InnovateTech',
          location: 'New York, NY',
          salaryRange: '$100,000 - $130,000',
          employmentType: 'full-time',
          experienceLevel: 'mid',
          postedBy: {
            id: 2,
            username: 'mike.johnson',
            email: 'mike.johnson@example.com',
            firstName: 'Mike',
            lastName: 'Johnson',
            role: 'alumni',
            graduationYear: '2016',
            department: 'Business Administration',
            currentCompany: 'InnovateTech',
            jobTitle: 'Product Manager',
            dateJoined: '2024-01-10',
            isActive: true,
          },
          postedAt: '2024-01-18T14:30:00Z',
          requirements: [
            '3+ years of product management experience',
            'Strong analytical and strategic thinking skills',
            'Experience with agile development methodologies',
            'Excellent communication and leadership abilities',
            'MBA or equivalent experience preferred'
          ],
          benefits: [
            'Competitive compensation package',
            'Health, dental, and vision insurance',
            'Stock options',
            'Remote work flexibility',
            'Learning and development opportunities'
          ],
          isActive: true,
        },
        {
          id: 3,
          title: 'Marketing Intern',
          description: 'Great opportunity for students or recent graduates to gain hands-on experience in digital marketing. You will work on various marketing campaigns and learn from experienced professionals.',
          company: 'StartupXYZ',
          location: 'Austin, TX',
          salaryRange: '$15 - $20 per hour',
          employmentType: 'internship',
          experienceLevel: 'entry',
          postedBy: {
            id: 3,
            username: 'sarah.wilson',
            email: 'sarah.wilson@example.com',
            firstName: 'Sarah',
            lastName: 'Wilson',
            role: 'alumni',
            graduationYear: '2019',
            department: 'Marketing',
            currentCompany: 'StartupXYZ',
            jobTitle: 'Marketing Director',
            dateJoined: '2024-01-08',
            isActive: true,
          },
          postedAt: '2024-01-15T09:15:00Z',
          requirements: [
            'Currently enrolled in or recently graduated from marketing program',
            'Basic knowledge of social media platforms',
            'Strong written and verbal communication skills',
            'Creative thinking and attention to detail',
            'Proficiency in Microsoft Office and Google Suite'
          ],
          benefits: [
            'Hands-on experience in digital marketing',
            'Mentorship from industry professionals',
            'Flexible schedule',
            'Potential for full-time employment',
            'Networking opportunities'
          ],
          isActive: true,
        },
        {
          id: 4,
          title: 'Data Scientist',
          description: 'We are seeking a data scientist to join our analytics team. You will work on machine learning projects, data analysis, and help drive data-driven decision making across the organization.',
          company: 'DataDriven Inc',
          location: 'Seattle, WA',
          salaryRange: '$110,000 - $140,000',
          employmentType: 'full-time',
          experienceLevel: 'mid',
          postedBy: {
            id: 1,
            username: 'admin',
            email: 'admin@university.edu',
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin',
            dateJoined: '2024-01-01',
            isActive: true,
          },
          postedAt: '2024-01-12T16:45:00Z',
          requirements: [
            'Master\'s degree in Data Science, Statistics, or related field',
            '3+ years of experience in data science or analytics',
            'Proficiency in Python, R, and SQL',
            'Experience with machine learning frameworks',
            'Strong statistical analysis skills'
          ],
          benefits: [
            'Competitive salary and benefits',
            'Health and wellness programs',
            'Professional development opportunities',
            'Collaborative work environment',
            'Cutting-edge technology stack'
          ],
          isActive: true,
        },
      ];

      setJobs(mockJobs);
    } catch (err) {
      setError('Failed to load job postings');
      console.error('Jobs error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateJob = () => {
    setEditingJob(null);
    setJobFormOpen(true);
  };

  const handleEditJob = (job: JobPosting) => {
    setEditingJob(job);
    setJobFormOpen(true);
  };

  const handleDeleteJob = async (jobId: number) => {
    if (window.confirm('Are you sure you want to delete this job posting?')) {
      try {
        // Mock API call
        setJobs(jobs.filter(job => job.id !== jobId));
      } catch (err) {
        setError('Failed to delete job posting');
      }
    }
  };

  const handleViewJobDetails = (job: JobPosting) => {
    setSelectedJob(job);
    setJobDetailsOpen(true);
  };

  const handleApply = (job: JobPosting) => {
    // Mock application functionality
    alert(`Application functionality will be implemented. This would apply for the ${job.title} position at ${job.company}.`);
  };

  const getEmploymentTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return 'primary';
      case 'part-time': return 'secondary';
      case 'contract': return 'warning';
      case 'internship': return 'success';
      default: return 'default';
    }
  };

  const getExperienceLevelColor = (level: string) => {
    switch (level) {
      case 'entry': return 'success';
      case 'mid': return 'primary';
      case 'senior': return 'warning';
      case 'executive': return 'error';
      default: return 'default';
    }
  };

  const isApplicationDeadlinePassed = (job: JobPosting) => {
    if (!job.applicationDeadline) return false;
    return new Date(job.applicationDeadline) < new Date();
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
            Job Opportunities
          </Typography>
          {isAuthenticated && (
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleCreateJob}
            >
              Post a Job
            </Button>
          )}
        </Box>
        <Typography variant="body1" color="text.secondary">
          Discover career opportunities posted by alumni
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
                placeholder="Search jobs by title, company, or location..."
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
                <InputLabel>Employment Type</InputLabel>
                <Select
                  value={employmentTypeFilter}
                  onChange={(e) => setEmploymentTypeFilter(e.target.value)}
                  label="Employment Type"
                >
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="full-time">Full-time</MenuItem>
                  <MenuItem value="part-time">Part-time</MenuItem>
                  <MenuItem value="contract">Contract</MenuItem>
                  <MenuItem value="internship">Internship</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Experience Level</InputLabel>
                <Select
                  value={experienceLevelFilter}
                  onChange={(e) => setExperienceLevelFilter(e.target.value)}
                  label="Experience Level"
                >
                  <MenuItem value="">All Levels</MenuItem>
                  <MenuItem value="entry">Entry Level</MenuItem>
                  <MenuItem value="mid">Mid Level</MenuItem>
                  <MenuItem value="senior">Senior Level</MenuItem>
                  <MenuItem value="executive">Executive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Jobs Grid */}
      <Grid container spacing={3}>
        {filteredJobs.map((job) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={job.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar sx={{ bgcolor: 'success.main', mr: 2 }}>
                    <Work />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="h2">
                      {job.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {job.company}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" paragraph>
                  {job.description.length > 100
                    ? `${job.description.substring(0, 100)}...`
                    : job.description}
                </Typography>

                <List dense>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <LocationOn fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText primary={job.location} />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <AttachMoney fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText primary={job.salaryRange} />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <Person fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText
                      primary={`Posted by ${job.postedBy.firstName} ${job.postedBy.lastName}`}
                    />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <CalendarToday fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText
                      primary={new Date(job.postedAt).toLocaleDateString()}
                    />
                  </ListItem>
                </List>

                <Box display="flex" gap={1} mt={2}>
                  <Chip
                    label={job.employmentType}
                    color={getEmploymentTypeColor(job.employmentType) as any}
                    size="small"
                  />
                  <Chip
                    label={job.experienceLevel}
                    color={getExperienceLevelColor(job.experienceLevel) as any}
                    size="small"
                  />
                </Box>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  onClick={() => handleViewJobDetails(job)}
                >
                  View Details
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<Apply />}
                  onClick={() => handleApply(job)}
                  disabled={isApplicationDeadlinePassed(job)}
                >
                  {isApplicationDeadlinePassed(job) ? 'Deadline Passed' : 'Apply'}
                </Button>
                {user?.role === 'admin' && (
                  <>
                    <Button
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => handleEditJob(job)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<Delete />}
                      onClick={() => handleDeleteJob(job.id)}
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

      {filteredJobs.length === 0 && !loading && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="text.secondary">
            No job postings found matching your criteria
          </Typography>
        </Box>
      )}

      {/* Job Details Dialog */}
      <Dialog open={jobDetailsOpen} onClose={() => setJobDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedJob?.title}
        </DialogTitle>
        <DialogContent>
          {selectedJob && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedJob.company}
              </Typography>
              <Typography variant="body1" paragraph>
                {selectedJob.description}
              </Typography>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>
                Job Details
              </Typography>
              <List>
                <ListItem>
                  <ListItemAvatar>
                    <LocationOn />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Location"
                    secondary={selectedJob.location}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <AttachMoney />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Salary Range"
                    secondary={selectedJob.salaryRange}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Schedule />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Employment Type"
                    secondary={selectedJob.employmentType}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Person />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Experience Level"
                    secondary={selectedJob.experienceLevel}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Person />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Posted by"
                    secondary={`${selectedJob.postedBy.firstName} ${selectedJob.postedBy.lastName}`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <CalendarToday />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Posted on"
                    secondary={new Date(selectedJob.postedAt).toLocaleDateString()}
                  />
                </ListItem>
                {selectedJob.applicationDeadline && (
                  <ListItem>
                    <ListItemAvatar>
                      <CalendarToday />
                    </ListItemAvatar>
                    <ListItemText
                      primary="Application Deadline"
                      secondary={new Date(selectedJob.applicationDeadline).toLocaleDateString()}
                    />
                  </ListItem>
                )}
              </List>

              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>
                Requirements
              </Typography>
              <List dense>
                {selectedJob.requirements.map((requirement, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={`• ${requirement}`} />
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>
                Benefits
              </Typography>
              <List dense>
                {selectedJob.benefits.map((benefit, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={`• ${benefit}`} />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setJobDetailsOpen(false)}>Close</Button>
          <Button
            variant="contained"
            startIcon={<Apply />}
            onClick={() => selectedJob && handleApply(selectedJob)}
            disabled={selectedJob ? isApplicationDeadlinePassed(selectedJob) : false}
          >
            {selectedJob && isApplicationDeadlinePassed(selectedJob) ? 'Deadline Passed' : 'Apply Now'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Job Form Dialog */}
      <Dialog open={jobFormOpen} onClose={() => setJobFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingJob ? 'Edit Job Posting' : 'Create New Job Posting'}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Job posting creation and editing functionality will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setJobFormOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Floating Action Button for Mobile */}
      {isAuthenticated && (
        <Fab
          color="primary"
          aria-label="post job"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: { xs: 'flex', md: 'none' },
          }}
          onClick={handleCreateJob}
        >
          <Add />
        </Fab>
      )}
    </Container>
  );
};

export default JobsPage;
