import React, { useState } from 'react';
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
  Divider,
  Tab,
  Tabs,
  Alert,
  CircularProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  PhotoCamera,
  Email,
  Phone,
  LocationOn,
  Work,
  School,
  LinkedIn,
  Person,
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../../contexts/AuthContext';
import { User } from '../../types';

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
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

interface ProfileFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  linkedin?: string;
  graduationYear?: string;
  department?: string;
  currentCompany?: string;
  jobTitle?: string;
  bio?: string;
  location?: string;
  industry?: string;
}

const profileSchema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().optional(),
  linkedin: yup.string().url('Invalid LinkedIn URL').optional(),
  graduationYear: yup.string().optional(),
  department: yup.string().optional(),
  currentCompany: yup.string().optional(),
  jobTitle: yup.string().optional(),
  bio: yup.string().optional(),
  location: yup.string().optional(),
  industry: yup.string().optional(),
}) as yup.ObjectSchema<ProfileFormData>;

const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [imageDialogOpen, setImageDialogOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      linkedin: user?.linkedin || '',
      graduationYear: user?.graduationYear || '',
      department: user?.department || '',
      currentCompany: user?.currentCompany || '',
      jobTitle: user?.jobTitle || '',
      bio: user?.bio || '',
      location: user?.location || '',
      industry: user?.industry || '',
    },
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleEdit = () => {
    setIsEditing(true);
    reset({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      linkedin: user?.linkedin || '',
      graduationYear: user?.graduationYear || '',
      department: user?.department || '',
      currentCompany: user?.currentCompany || '',
      jobTitle: user?.jobTitle || '',
      bio: user?.bio || '',
      location: user?.location || '',
      industry: user?.industry || '',
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    reset({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      linkedin: user?.linkedin || '',
      graduationYear: user?.graduationYear || '',
      department: user?.department || '',
      currentCompany: user?.currentCompany || '',
      jobTitle: user?.jobTitle || '',
      bio: user?.bio || '',
      location: user?.location || '',
      industry: user?.industry || '',
    });
    setError('');
    setSuccess('');
  };

  const onSubmit = async (data: ProfileFormData) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Mock API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Convert form data to User object
      const updatedUser: User = {
        ...user!,
        ...data,
      };
      
      updateUser(updatedUser);
      setIsEditing(false);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = () => {
    // Mock image upload functionality
    setImageDialogOpen(false);
    setSuccess('Profile picture updated successfully!');
  };

  if (!user) {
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
          My Profile
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your personal information and professional details
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Card>
        <CardContent>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange}>
              <Tab label="View Profile" />
              <Tab label="Edit Profile" />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            <Grid container spacing={4}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Box textAlign="center">
                  <Box position="relative" display="inline-block">
                    <Avatar
                      sx={{
                        width: 150,
                        height: 150,
                        bgcolor: 'primary.main',
                        fontSize: '3rem',
                        mb: 2,
                      }}
                    >
                      {user.firstName[0]}{user.lastName[0]}
                    </Avatar>
                    <IconButton
                      sx={{
                        position: 'absolute',
                        bottom: 8,
                        right: 8,
                        bgcolor: 'primary.main',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                        },
                      }}
                      onClick={() => setImageDialogOpen(true)}
                    >
                      <PhotoCamera />
                    </IconButton>
                  </Box>
                  
                  <Typography variant="h5" gutterBottom>
                    {user.firstName} {user.lastName}
                  </Typography>
                  
                  <Chip
                    label={user.role}
                    color="primary"
                    sx={{ mb: 2 }}
                  />
                  
                  <Button
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={handleEdit}
                    sx={{ mb: 2 }}
                  >
                    Edit Profile
                  </Button>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 8 }}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Box display="flex" alignItems="center" mb={2}>
                      <Email sx={{ mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body1">
                        {user.email}
                      </Typography>
                    </Box>
                  </Grid>
                  
                  {user.phone && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <Phone sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body1">
                          {user.phone}
                        </Typography>
                      </Box>
                    </Grid>
                  )}

                  {user.location && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body1">
                          {user.location}
                        </Typography>
                      </Box>
                    </Grid>
                  )}

                  {user.currentCompany && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <Work sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body1">
                          {user.jobTitle} at {user.currentCompany}
                        </Typography>
                      </Box>
                    </Grid>
                  )}

                  {user.department && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <School sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body1">
                          {user.department}
                        </Typography>
                      </Box>
                    </Grid>
                  )}

                  {user.graduationYear && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <Person sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body1">
                          Class of {user.graduationYear}
                        </Typography>
                      </Box>
                    </Grid>
                  )}

                  {user.linkedin && (
                    <Grid size={{ xs: 12 }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <LinkedIn sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body1">
                          <a href={user.linkedin} target="_blank" rel="noopener noreferrer">
                            LinkedIn Profile
                          </a>
                        </Typography>
                      </Box>
                    </Grid>
                  )}

                  {user.bio && (
                    <Grid size={{ xs: 12 }}>
                      <Divider sx={{ my: 2 }} />
                      <Typography variant="h6" gutterBottom>
                        About
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {user.bio}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('firstName')}
                    fullWidth
                    label="First Name"
                    error={!!errors.firstName}
                    helperText={errors.firstName?.message}
                    disabled={loading}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('lastName')}
                    fullWidth
                    label="Last Name"
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                    disabled={loading}
                  />
                </Grid>
                
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('email')}
                    fullWidth
                    label="Email"
                    type="email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    disabled={loading}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('phone')}
                    fullWidth
                    label="Phone"
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                    disabled={loading}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('linkedin')}
                    fullWidth
                    label="LinkedIn Profile"
                    error={!!errors.linkedin}
                    helperText={errors.linkedin?.message}
                    disabled={loading}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    {...register('location')}
                    fullWidth
                    label="Location"
                    error={!!errors.location}
                    helperText={errors.location?.message}
                    disabled={loading}
                  />
                </Grid>

                {user.role === 'alumni' && (
                  <>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        {...register('graduationYear')}
                        fullWidth
                        label="Graduation Year"
                        error={!!errors.graduationYear}
                        helperText={errors.graduationYear?.message}
                        disabled={loading}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        {...register('department')}
                        fullWidth
                        label="Department"
                        error={!!errors.department}
                        helperText={errors.department?.message}
                        disabled={loading}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        {...register('currentCompany')}
                        fullWidth
                        label="Current Company"
                        error={!!errors.currentCompany}
                        helperText={errors.currentCompany?.message}
                        disabled={loading}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        {...register('jobTitle')}
                        fullWidth
                        label="Job Title"
                        error={!!errors.jobTitle}
                        helperText={errors.jobTitle?.message}
                        disabled={loading}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        {...register('industry')}
                        fullWidth
                        label="Industry"
                        error={!!errors.industry}
                        helperText={errors.industry?.message}
                        disabled={loading}
                      />
                    </Grid>
                  </>
                )}

                {user.role === 'student' && (
                  <>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        {...register('graduationYear')}
                        fullWidth
                        label="Expected Graduation Year"
                        error={!!errors.graduationYear}
                        helperText={errors.graduationYear?.message}
                        disabled={loading}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        {...register('department')}
                        fullWidth
                        label="Department"
                        error={!!errors.department}
                        helperText={errors.department?.message}
                        disabled={loading}
                      />
                    </Grid>
                  </>
                )}

                <Grid size={{ xs: 12 }}>
                  <TextField
                    {...register('bio')}
                    fullWidth
                    label="Bio"
                    multiline
                    rows={4}
                    error={!!errors.bio}
                    helperText={errors.bio?.message}
                    disabled={loading}
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Cancel />}
                  onClick={handleCancel}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          </TabPanel>
        </CardContent>
      </Card>

      {/* Image Upload Dialog */}
      <Dialog open={imageDialogOpen} onClose={() => setImageDialogOpen(false)}>
        <DialogTitle>Update Profile Picture</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Profile picture upload functionality will be implemented in the full version.
            For now, this is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setImageDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleImageUpload} variant="contained">
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProfilePage;
