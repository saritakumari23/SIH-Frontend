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
  LinearProgress,
  Divider,
} from '@mui/material';
import {
  Search,
  AttachMoney,
  TrendingUp,
  Person,
  CalendarToday,
  Add,
  Edit,
  Delete,
  Favorite,
  VolunteerActivism,
  School,
  Business,
  Science,
  Event,
  Help,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { FundraisingCampaign, Donation, User } from '../../types';

const FundraisingPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [campaigns, setCampaigns] = useState<FundraisingCampaign[]>([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState<FundraisingCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCampaign, setSelectedCampaign] = useState<FundraisingCampaign | null>(null);
  const [campaignDetailsOpen, setCampaignDetailsOpen] = useState(false);
  const [campaignFormOpen, setCampaignFormOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<FundraisingCampaign | null>(null);
  const [donationDialogOpen, setDonationDialogOpen] = useState(false);
  const [donationAmount, setDonationAmount] = useState('');
  const [donationMessage, setDonationMessage] = useState('');

  useEffect(() => {
    fetchCampaigns();
  }, []);

  useEffect(() => {
    let filtered = campaigns;

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (campaign) =>
          campaign.title.toLowerCase().includes(searchLower) ||
          campaign.description.toLowerCase().includes(searchLower)
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter((campaign) => campaign.category === categoryFilter);
    }

    if (statusFilter === 'active') {
      filtered = filtered.filter((campaign) => campaign.isActive && new Date(campaign.endDate) > new Date());
    } else if (statusFilter === 'completed') {
      filtered = filtered.filter((campaign) => !campaign.isActive || new Date(campaign.endDate) <= new Date());
    }

    setFilteredCampaigns(filtered);
  }, [campaigns, searchTerm, categoryFilter, statusFilter]);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockCampaigns: FundraisingCampaign[] = [
        {
          id: 1,
          title: 'Scholarship Fund 2024',
          description: 'Support deserving students with financial aid to help them pursue their educational dreams. Your contribution will directly impact students who need assistance with tuition, books, and living expenses.',
          goalAmount: 50000,
          raisedAmount: 25000,
          startDate: '2024-01-01',
          endDate: '2024-12-31',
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
          donationsCount: 45,
          progressPercentage: 50,
          category: 'scholarship',
          isActive: true,
        },
        {
          id: 2,
          title: 'New Computer Lab',
          description: 'Help us build a state-of-the-art computer lab for our engineering students. This facility will provide students with access to the latest technology and software for their studies.',
          goalAmount: 75000,
          raisedAmount: 45000,
          startDate: '2024-01-15',
          endDate: '2024-06-30',
          createdBy: {
            id: 2,
            username: 'jane.smith',
            email: 'jane.smith@example.com',
            firstName: 'Jane',
            lastName: 'Smith',
            role: 'alumni',
            graduationYear: '2018',
            department: 'Computer Science',
            currentCompany: 'Google',
            jobTitle: 'Senior Software Engineer',
            dateJoined: '2024-01-15',
            isActive: true,
          },
          donationsCount: 78,
          progressPercentage: 60,
          category: 'infrastructure',
          isActive: true,
        },
        {
          id: 3,
          title: 'Research Grant Program',
          description: 'Support groundbreaking research projects led by our faculty and students. Your donation will fund innovative research that addresses real-world challenges and advances human knowledge.',
          goalAmount: 100000,
          raisedAmount: 85000,
          startDate: '2023-09-01',
          endDate: '2024-03-31',
          createdBy: {
            id: 3,
            username: 'mike.johnson',
            email: 'mike.johnson@example.com',
            firstName: 'Mike',
            lastName: 'Johnson',
            role: 'alumni',
            graduationYear: '2016',
            department: 'Business Administration',
            currentCompany: 'Microsoft',
            jobTitle: 'Product Manager',
            dateJoined: '2024-01-10',
            isActive: true,
          },
          donationsCount: 120,
          progressPercentage: 85,
          category: 'research',
          isActive: true,
        },
        {
          id: 4,
          title: 'Alumni Reunion 2024',
          description: 'Help us organize an unforgettable alumni reunion event. Your contribution will cover venue costs, catering, entertainment, and other expenses to make this a memorable gathering.',
          goalAmount: 25000,
          raisedAmount: 25000,
          startDate: '2024-01-01',
          endDate: '2024-02-15',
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
          donationsCount: 95,
          progressPercentage: 100,
          category: 'events',
          isActive: false,
        },
      ];

      setCampaigns(mockCampaigns);
    } catch (err) {
      setError('Failed to load fundraising campaigns');
      console.error('Fundraising error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCampaign = () => {
    setEditingCampaign(null);
    setCampaignFormOpen(true);
  };

  const handleEditCampaign = (campaign: FundraisingCampaign) => {
    setEditingCampaign(campaign);
    setCampaignFormOpen(true);
  };

  const handleDeleteCampaign = async (campaignId: number) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      try {
        // Mock API call
        setCampaigns(campaigns.filter(campaign => campaign.id !== campaignId));
      } catch (err) {
        setError('Failed to delete campaign');
      }
    }
  };

  const handleViewCampaignDetails = (campaign: FundraisingCampaign) => {
    setSelectedCampaign(campaign);
    setCampaignDetailsOpen(true);
  };

  const handleDonate = (campaign: FundraisingCampaign) => {
    setSelectedCampaign(campaign);
    setDonationDialogOpen(true);
  };

  const handleSubmitDonation = async () => {
    if (!selectedCampaign || !donationAmount) return;

    try {
      // Mock API call
      const amount = parseFloat(donationAmount);
      setCampaigns(campaigns.map(campaign => 
        campaign.id === selectedCampaign.id 
          ? { 
              ...campaign, 
              raisedAmount: campaign.raisedAmount + amount,
              donationsCount: campaign.donationsCount + 1,
              progressPercentage: Math.min(100, ((campaign.raisedAmount + amount) / campaign.goalAmount) * 100)
            }
          : campaign
      ));
      
      setDonationDialogOpen(false);
      setDonationAmount('');
      setDonationMessage('');
      setSelectedCampaign(null);
    } catch (err) {
      setError('Failed to process donation');
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'scholarship': return <School />;
      case 'infrastructure': return <Business />;
      case 'research': return <Science />;
      case 'events': return <Event />;
      default: return <Help />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'scholarship': return 'primary';
      case 'infrastructure': return 'secondary';
      case 'research': return 'success';
      case 'events': return 'warning';
      default: return 'default';
    }
  };

  const getStatusColor = (campaign: FundraisingCampaign) => {
    if (!campaign.isActive || new Date(campaign.endDate) <= new Date()) {
      return 'default';
    }
    if (campaign.progressPercentage >= 100) {
      return 'success';
    }
    return 'primary';
  };

  const getStatusText = (campaign: FundraisingCampaign) => {
    if (!campaign.isActive || new Date(campaign.endDate) <= new Date()) {
      return 'Completed';
    }
    if (campaign.progressPercentage >= 100) {
      return 'Goal Reached';
    }
    return 'Active';
  };

  const isCampaignActive = (campaign: FundraisingCampaign) => {
    return campaign.isActive && new Date(campaign.endDate) > new Date();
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
            Fundraising Campaigns
          </Typography>
          {isAuthenticated && (
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleCreateCampaign}
            >
              Create Campaign
            </Button>
          )}
        </Box>
        <Typography variant="body1" color="text.secondary">
          Support institutional initiatives and make a difference in the community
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
                placeholder="Search campaigns..."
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
                <InputLabel>Category</InputLabel>
                <Select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  label="Category"
                >
                  <MenuItem value="">All Categories</MenuItem>
                  <MenuItem value="scholarship">Scholarship</MenuItem>
                  <MenuItem value="infrastructure">Infrastructure</MenuItem>
                  <MenuItem value="research">Research</MenuItem>
                  <MenuItem value="events">Events</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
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
                  <MenuItem value="all">All Campaigns</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Campaigns Grid */}
      <Grid container spacing={3}>
        {filteredCampaigns.map((campaign) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={campaign.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    {getCategoryIcon(campaign.category)}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="h2">
                      {campaign.title}
                    </Typography>
                    <Chip
                      label={campaign.category}
                      color={getCategoryColor(campaign.category) as any}
                      size="small"
                    />
                  </Box>
                </Box>

                <Typography variant="body2" color="text.secondary" paragraph>
                  {campaign.description.length > 100
                    ? `${campaign.description.substring(0, 100)}...`
                    : campaign.description}
                </Typography>

                <List dense>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <AttachMoney fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText
                      primary={`$${campaign.raisedAmount.toLocaleString()} raised`}
                      secondary={`Goal: $${campaign.goalAmount.toLocaleString()}`}
                    />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <Person fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${campaign.donationsCount} donations`}
                    />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemAvatar sx={{ minWidth: 32 }}>
                      <CalendarToday fontSize="small" />
                    </ListItemAvatar>
                    <ListItemText
                      primary="Ends"
                      secondary={new Date(campaign.endDate).toLocaleDateString()}
                    />
                  </ListItem>
                </List>

                {/* Progress Bar */}
                <Box mt={2}>
                  <LinearProgress
                    variant="determinate"
                    value={campaign.progressPercentage}
                    sx={{ height: 8, borderRadius: 4, mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {campaign.progressPercentage.toFixed(1)}% complete
                  </Typography>
                </Box>

                <Box mt={2}>
                  <Chip
                    label={getStatusText(campaign)}
                    color={getStatusColor(campaign) as any}
                    size="small"
                  />
                </Box>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  onClick={() => handleViewCampaignDetails(campaign)}
                >
                  View Details
                </Button>
                {isCampaignActive(campaign) && (
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<VolunteerActivism />}
                    onClick={() => handleDonate(campaign)}
                  >
                    Donate
                  </Button>
                )}
                {user?.role === 'admin' && (
                  <>
                    <Button
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => handleEditCampaign(campaign)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<Delete />}
                      onClick={() => handleDeleteCampaign(campaign.id)}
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

      {filteredCampaigns.length === 0 && !loading && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="text.secondary">
            No fundraising campaigns found matching your criteria
          </Typography>
        </Box>
      )}

      {/* Campaign Details Dialog */}
      <Dialog open={campaignDetailsOpen} onClose={() => setCampaignDetailsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedCampaign?.title}
        </DialogTitle>
        <DialogContent>
          {selectedCampaign && (
            <Box>
              <Typography variant="body1" paragraph>
                {selectedCampaign.description}
              </Typography>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>
                Campaign Progress
              </Typography>
              <LinearProgress
                variant="determinate"
                value={selectedCampaign.progressPercentage}
                sx={{ height: 12, borderRadius: 6, mb: 2 }}
              />
              <Typography variant="body2" color="text.secondary" paragraph>
                ${selectedCampaign.raisedAmount.toLocaleString()} of ${selectedCampaign.goalAmount.toLocaleString()} raised
              </Typography>
              
              <List>
                <ListItem>
                  <ListItemAvatar>
                    <Person />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Donations"
                    secondary={`${selectedCampaign.donationsCount} people have donated`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <CalendarToday />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Campaign Period"
                    secondary={`${new Date(selectedCampaign.startDate).toLocaleDateString()} - ${new Date(selectedCampaign.endDate).toLocaleDateString()}`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Person />
                  </ListItemAvatar>
                  <ListItemText
                    primary="Created by"
                    secondary={`${selectedCampaign.createdBy.firstName} ${selectedCampaign.createdBy.lastName}`}
                  />
                </ListItem>
              </List>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCampaignDetailsOpen(false)}>Close</Button>
          {selectedCampaign && isCampaignActive(selectedCampaign) && (
            <Button
              variant="contained"
              startIcon={<VolunteerActivism />}
              onClick={() => handleDonate(selectedCampaign)}
            >
              Donate Now
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Donation Dialog */}
      <Dialog open={donationDialogOpen} onClose={() => setDonationDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Make a Donation
        </DialogTitle>
        <DialogContent>
          {selectedCampaign && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {selectedCampaign.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                {selectedCampaign.description}
              </Typography>
              
              <TextField
                fullWidth
                label="Donation Amount ($)"
                type="number"
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                margin="normal"
                inputProps={{ min: 1, step: 1 }}
              />
              
              <TextField
                fullWidth
                label="Message (Optional)"
                multiline
                rows={3}
                value={donationMessage}
                onChange={(e) => setDonationMessage(e.target.value)}
                margin="normal"
                placeholder="Leave a message with your donation..."
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDonationDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            startIcon={<VolunteerActivism />}
            onClick={handleSubmitDonation}
            disabled={!donationAmount || parseFloat(donationAmount) <= 0}
          >
            Donate ${donationAmount || '0'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Campaign Form Dialog */}
      <Dialog open={campaignFormOpen} onClose={() => setCampaignFormOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingCampaign ? 'Edit Campaign' : 'Create New Campaign'}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Campaign creation and editing functionality will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCampaignFormOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Floating Action Button for Mobile */}
      {isAuthenticated && (
        <Fab
          color="primary"
          aria-label="create campaign"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: { xs: 'flex', md: 'none' },
          }}
          onClick={handleCreateCampaign}
        >
          <Add />
        </Fab>
      )}
    </Container>
  );
};

export default FundraisingPage;
