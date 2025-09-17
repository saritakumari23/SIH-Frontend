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
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
} from '@mui/material';
import {
  Search,
  Edit,
  Delete,
  Add,
  Announcement,
  Email,
  Send,
  Person,
  CalendarToday,
  MoreVert,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { Announcement as AnnouncementType, User } from '../../types';

const AdminCommunication: React.FC = () => {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<AnnouncementType[]>([]);
  const [filteredAnnouncements, setFilteredAnnouncements] = useState<AnnouncementType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<AnnouncementType | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [composeDialogOpen, setComposeDialogOpen] = useState(false);

  useEffect(() => {
    if (user?.role !== 'admin') {
      setError('Access denied. Admin privileges required.');
      setLoading(false);
      return;
    }

    fetchAnnouncements();
  }, [user]);

  useEffect(() => {
    let filtered = announcements;

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (announcement) =>
          announcement.title.toLowerCase().includes(searchLower) ||
          announcement.content.toLowerCase().includes(searchLower)
      );
    }

    if (priorityFilter) {
      filtered = filtered.filter((announcement) => announcement.priority === priorityFilter);
    }

    if (statusFilter === 'active') {
      filtered = filtered.filter((announcement) => announcement.isActive);
    } else if (statusFilter === 'inactive') {
      filtered = filtered.filter((announcement) => !announcement.isActive);
    }

    setFilteredAnnouncements(filtered);
  }, [announcements, searchTerm, priorityFilter, statusFilter]);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockAnnouncements: AnnouncementType[] = [
        {
          id: 1,
          title: 'Welcome to Alumni Connect 2024',
          content: 'We are excited to welcome you to the new Alumni Connect platform. This year brings many new features and opportunities for networking and collaboration.',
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
          createdAt: '2024-01-15T10:00:00Z',
          targetAudience: 'all',
          isActive: true,
          priority: 'high',
        },
        {
          id: 2,
          title: 'Upcoming Networking Event',
          content: 'Join us for our annual networking mixer on February 15th. This is a great opportunity to connect with fellow alumni and expand your professional network.',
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
          createdAt: '2024-01-20T14:30:00Z',
          targetAudience: 'alumni',
          isActive: true,
          priority: 'medium',
        },
        {
          id: 3,
          title: 'Scholarship Fund Update',
          content: 'Thank you to all alumni who have contributed to our scholarship fund. We have reached 75% of our goal and are on track to support 50 students this year.',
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
          createdAt: '2024-01-25T09:15:00Z',
          targetAudience: 'all',
          isActive: true,
          priority: 'low',
        },
        {
          id: 4,
          title: 'Platform Maintenance Notice',
          content: 'The platform will be undergoing scheduled maintenance on Sunday, February 4th from 2:00 AM to 6:00 AM EST. During this time, some features may be temporarily unavailable.',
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
          createdAt: '2024-01-30T16:45:00Z',
          targetAudience: 'all',
          isActive: false,
          priority: 'high',
        },
      ];

      setAnnouncements(mockAnnouncements);
    } catch (err) {
      setError('Failed to load announcements data');
      console.error('Communication management error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditAnnouncement = (announcement: AnnouncementType) => {
    setSelectedAnnouncement(announcement);
    setEditDialogOpen(true);
  };

  const handleDeleteAnnouncement = (announcement: AnnouncementType) => {
    setSelectedAnnouncement(announcement);
    setDeleteDialogOpen(true);
  };

  const handleToggleAnnouncementStatus = async (announcementId: number) => {
    try {
      // Mock API call
      setAnnouncements(announcements.map(announcement => 
        announcement.id === announcementId 
          ? { ...announcement, isActive: !announcement.isActive }
          : announcement
      ));
    } catch (err) {
      setError('Failed to update announcement status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedAnnouncement) return;

    try {
      // Mock API call
      setAnnouncements(announcements.filter(announcement => announcement.id !== selectedAnnouncement.id));
      setDeleteDialogOpen(false);
      setSelectedAnnouncement(null);
    } catch (err) {
      setError('Failed to delete announcement');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getTargetAudienceColor = (audience: string) => {
    switch (audience) {
      case 'all': return 'primary';
      case 'alumni': return 'secondary';
      case 'students': return 'success';
      default: return 'default';
    }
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
          Communication Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage announcements and communications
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
                placeholder="Search announcements..."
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
                <InputLabel>Priority</InputLabel>
                <Select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  label="Priority"
                >
                  <MenuItem value="">All Priorities</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="low">Low</MenuItem>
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
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Announcements Table */}
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">
              Announcements ({filteredAnnouncements.length})
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setComposeDialogOpen(true)}
            >
              Create Announcement
            </Button>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Target Audience</TableCell>
                  <TableCell>Created By</TableCell>
                  <TableCell>Created Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAnnouncements.map((announcement) => (
                  <TableRow key={announcement.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          {announcement.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {announcement.content.substring(0, 60)}...
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={announcement.priority}
                        color={getPriorityColor(announcement.priority) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={announcement.targetAudience}
                        color={getTargetAudienceColor(announcement.targetAudience) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ mr: 1, width: 32, height: 32 }}>
                          {announcement.createdBy.firstName[0]}{announcement.createdBy.lastName[0]}
                        </Avatar>
                        <Typography variant="body2">
                          {announcement.createdBy.firstName} {announcement.createdBy.lastName}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={announcement.isActive}
                            onChange={() => handleToggleAnnouncementStatus(announcement.id)}
                            size="small"
                          />
                        }
                        label={announcement.isActive ? 'Active' : 'Inactive'}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleEditAnnouncement(announcement)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteAnnouncement(announcement)}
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

      {/* Edit Announcement Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedAnnouncement ? 'Edit Announcement' : 'Create New Announcement'}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Announcement creation and editing functionality will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Compose Announcement Dialog */}
      <Dialog open={composeDialogOpen} onClose={() => setComposeDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Compose New Announcement</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Announcement composition functionality will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setComposeDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Announcement Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Announcement</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedAnnouncement?.title}"?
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

export default AdminCommunication;
