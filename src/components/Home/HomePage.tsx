import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  People,
  Event,
  Work,
  School,
  AttachMoney,
  Message,
  TrendingUp,
  Security,
  Speed,
  Support,
  AutoAwesome,
  SmartToy,
  Insights,
  Timeline,
  EmojiEvents,
  Star,
  Forum,
  VideoCall,
  Handshake,
  Assessment,
  Lightbulb,
  Rocket,
  Diamond,
  NavigateBefore,
  NavigateNext,
  PlayArrow,
  Pause,
  PersonAdd,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../Layout/Header';
import Footer from '../Layout/Footer';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState(0);

  const uniqueFeatures = [
    {
      icon: <AutoAwesome />,
      title: 'AI-Powered Career Tracking',
      description: 'Smart career path suggestions based on your profile and alumni success stories',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      details: 'Our AI analyzes your skills, interests, and career goals to provide personalized career recommendations and track your professional growth over time.',
    },
    {
      icon: <Handshake />,
      title: 'Mentorship Marketplace',
      description: 'Connect with mentors and mentees through our intelligent matching system',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      details: 'Browse available mentors by expertise, industry, and availability. Set up structured mentorship programs with goal tracking and progress monitoring.',
    },
    {
      icon: <VideoCall />,
      title: 'Virtual Networking Hub',
      description: 'Join virtual events, webinars, and networking sessions from anywhere',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      details: 'Participate in live virtual events, breakout rooms, and interactive sessions. Connect with alumni globally through our immersive virtual platform.',
    },
    {
      icon: <EmojiEvents />,
      title: 'Alumni Impact Stories',
      description: 'Celebrate achievements and share inspiring success stories',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      details: 'Showcase your achievements, share career milestones, and get recognized by the community. Inspire others with your journey and accomplishments.',
    },
    {
      icon: <Assessment />,
      title: 'Integrated Job Board',
      description: 'Seamlessly integrated events and job opportunities in one platform',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      details: 'Discover job opportunities, internships, and career events all in one place. Get notified about relevant opportunities based on your profile.',
    },
    {
      icon: <Insights />,
      title: 'Smart Analytics Dashboard',
      description: 'Track your networking progress and career development insights',
      color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      details: 'Monitor your networking activities, mentorship progress, and career development with detailed analytics and personalized insights.',
    },
  ];

  const stats = [
    { number: '15,000+', label: 'Active Alumni' },
    { number: '1,200+', label: 'AI Matches Made' },
    { number: '800+', label: 'Virtual Events' },
    { number: '98%', label: 'Success Rate' },
  ];

  const handleNextFeature = () => {
    setCurrentFeatureIndex((prev) => (prev + 1) % uniqueFeatures.length);
  };

  const handlePrevFeature = () => {
    setCurrentFeatureIndex((prev) => (prev - 1 + uniqueFeatures.length) % uniqueFeatures.length);
  };

  return (
    <Box>
      <Header />
      
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h2" component="h1" gutterBottom>
                Connect. Grow. Succeed.
              </Typography>
              <Typography variant="h5" paragraph>
                The ultimate platform for alumni networking, mentorship, and professional development.
              </Typography>
              <Typography variant="body1" paragraph>
                Join thousands of alumni who are already building meaningful connections, 
                sharing opportunities, and supporting each other's growth.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{ bgcolor: 'white', color: 'primary.main' }}
                  onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')}
                >
                  {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{ color: 'white', borderColor: 'white' }}
                  onClick={() => navigate('/directory')}
                >
                  Browse Alumni
                </Button>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 400,
                }}
              >
                <Avatar
                  sx={{
                    width: 300,
                    height: 300,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    fontSize: '4rem',
                  }}
                >
                  <People sx={{ fontSize: '4rem' }} />
                </Avatar>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 6, bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 6, md: 3 }} key={index}>
                <Box textAlign="center">
                  <Typography variant="h3" component="div" color="primary" gutterBottom>
                    {stat.number}
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Unique Features Showcase */}
      <Box sx={{ py: 8, bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography variant="h3" component="h2" gutterBottom>
              <Diamond sx={{ fontSize: 40, color: 'primary.main', mr: 2, verticalAlign: 'middle' }} />
              Unique Features That Set Us Apart
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Discover the innovative features that make our platform the future of alumni networking
            </Typography>
          </Box>

          {/* Featured Feature Carousel */}
          <Box sx={{ mb: 6 }}>
            <Card sx={{ 
              background: uniqueFeatures[currentFeatureIndex].color,
              color: 'white',
              overflow: 'hidden',
              position: 'relative',
              minHeight: 400,
            }}>
              <CardContent sx={{ p: 6 }}>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={4}>
                  <Box display="flex" alignItems="center">
                    <Avatar sx={{ 
                      width: 80, 
                      height: 80, 
                      bgcolor: 'rgba(255,255,255,0.2)', 
                      mr: 3,
                      fontSize: '2.5rem'
                    }}>
                      {uniqueFeatures[currentFeatureIndex].icon}
                    </Avatar>
                    <Box>
                      <Typography variant="h4" component="h3" gutterBottom>
                        {uniqueFeatures[currentFeatureIndex].title}
                      </Typography>
                      <Typography variant="h6" sx={{ opacity: 0.9 }}>
                        {uniqueFeatures[currentFeatureIndex].description}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" gap={1}>
                    <Button
                      variant="outlined"
                      sx={{ 
                        color: 'white', 
                        borderColor: 'rgba(255,255,255,0.5)',
                        minWidth: 'auto',
                        px: 2
                      }}
                      onClick={handlePrevFeature}
                    >
                      <NavigateBefore />
                    </Button>
                    <Button
                      variant="outlined"
                      sx={{ 
                        color: 'white', 
                        borderColor: 'rgba(255,255,255,0.5)',
                        minWidth: 'auto',
                        px: 2
                      }}
                      onClick={handleNextFeature}
                    >
                      <NavigateNext />
                    </Button>
                  </Box>
                </Box>
                <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.95 }}>
                  {uniqueFeatures[currentFeatureIndex].details}
                </Typography>
              </CardContent>
            </Card>
          </Box>

          {/* Feature Dots Indicator */}
          <Box display="flex" justifyContent="center" gap={1} mb={6}>
            {uniqueFeatures.map((_, index) => (
              <Button
                key={index}
                variant={index === currentFeatureIndex ? "contained" : "outlined"}
                size="small"
                onClick={() => setCurrentFeatureIndex(index)}
                sx={{ 
                  minWidth: 'auto',
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  p: 0
                }}
              />
            ))}
          </Box>

          {/* All Features Grid */}
          <Grid container spacing={4}>
            {uniqueFeatures.map((feature, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    textAlign: 'center', 
                    p: 3,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6,
                    }
                  }}
                  onClick={() => setCurrentFeatureIndex(index)}
                >
                  <CardContent>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        background: feature.color,
                        mx: 'auto',
                        mb: 3,
                        fontSize: '2rem',
                      }}
                    >
                      {feature.icon}
                    </Avatar>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                    <Button
                      variant="text"
                      size="small"
                      sx={{ mt: 2, color: 'primary.main' }}
                      endIcon={<PlayArrow />}
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Upcoming Events Section */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography variant="h3" component="h2" gutterBottom>
              <Event sx={{ fontSize: 40, color: 'primary.main', mr: 2, verticalAlign: 'middle' }} />
              Upcoming Events & Virtual Networking
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Join our vibrant community of events and networking opportunities
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {/* Featured Event */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                minHeight: 300
              }}>
                <CardContent sx={{ p: 4 }}>
                  <Box display="flex" alignItems="center" mb={3}>
                    <Avatar sx={{ 
                      width: 60, 
                      height: 60, 
                      bgcolor: 'rgba(255,255,255,0.2)', 
                      mr: 2 
                    }}>
                      <VideoCall />
                    </Avatar>
                    <Box>
                      <Typography variant="h5" component="h3" gutterBottom>
                        AI-Powered Career Development Workshop
                      </Typography>
                      <Typography variant="body1" sx={{ opacity: 0.9 }}>
                        Virtual Event • Tomorrow at 2:00 PM EST
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1" paragraph sx={{ opacity: 0.95 }}>
                    Join industry experts as they demonstrate how AI can accelerate your career growth. 
                    Learn about smart job matching, skill gap analysis, and personalized career roadmaps.
                  </Typography>
                  <Box display="flex" gap={2} alignItems="center">
                    <Button 
                      variant="contained" 
                      sx={{ 
                        bgcolor: 'white', 
                        color: 'primary.main',
                        '&:hover': { bgcolor: 'grey.100' }
                      }}
                    >
                      Register Now
                    </Button>
                    <Button 
                      variant="outlined" 
                      sx={{ 
                        color: 'white', 
                        borderColor: 'rgba(255,255,255,0.5)',
                        '&:hover': { borderColor: 'white' }
                      }}
                    >
                      Add to Calendar
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Quick Event List */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    This Week's Events
                  </Typography>
                  <List>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon>
                        <Avatar sx={{ width: 40, height: 40, bgcolor: 'success.main' }}>
                          <Forum />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary="Networking Mixer"
                        secondary="Today • 6:00 PM"
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon>
                        <Avatar sx={{ width: 40, height: 40, bgcolor: 'warning.main' }}>
                          <Work />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary="Job Fair 2024"
                        secondary="Friday • 10:00 AM"
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon>
                        <Avatar sx={{ width: 40, height: 40, bgcolor: 'info.main' }}>
                          <School />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary="Alumni Panel"
                        secondary="Sunday • 3:00 PM"
                      />
                    </ListItem>
                  </List>
                  <Button 
                    variant="outlined" 
                    fullWidth 
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/events')}
                  >
                    View All Events
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Box sx={{ py: 8, bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h3" component="h2" gutterBottom>
                Why Choose Alumni Connect?
              </Typography>
              <Typography variant="body1" paragraph>
                We understand the challenges of maintaining meaningful connections after graduation. 
                That's why we've built a platform specifically designed for alumni communities.
              </Typography>
              
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Security color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Secure & Private"
                    secondary="Your data is protected with enterprise-grade security"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Speed color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Easy to Use"
                    secondary="Intuitive interface designed for all skill levels"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Support color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="24/7 Support"
                    secondary="Our team is here to help you succeed"
                  />
                </ListItem>
              </List>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 400,
                }}
              >
                <Avatar
                  sx={{
                    width: 300,
                    height: 300,
                    bgcolor: 'primary.main',
                    fontSize: '4rem',
                  }}
                >
                  <TrendingUp sx={{ fontSize: '4rem' }} />
                </Avatar>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Enhanced CTA Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 10,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background Pattern */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            opacity: 0.3,
          }}
        />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box textAlign="center">
            <Box display="flex" justifyContent="center" alignItems="center" mb={4}>
              <Rocket sx={{ fontSize: 60, mr: 2 }} />
              <Typography variant="h2" component="h2" gutterBottom sx={{ mb: 0 }}>
                Ready to Launch Your Career?
              </Typography>
            </Box>
            <Typography variant="h5" paragraph sx={{ mb: 4, opacity: 0.9 }}>
              Join 15,000+ alumni who are already leveraging AI-powered networking, 
              mentorship, and career development tools
            </Typography>
            
            {/* Feature Highlights */}
            <Box display="flex" justifyContent="center" gap={4} mb={6} flexWrap="wrap">
              <Box display="flex" alignItems="center" gap={1}>
                <AutoAwesome sx={{ fontSize: 20 }} />
                <Typography variant="body1">AI-Powered Matching</Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <VideoCall sx={{ fontSize: 20 }} />
                <Typography variant="body1">Virtual Networking</Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <Insights sx={{ fontSize: 20 }} />
                <Typography variant="body1">Smart Analytics</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                sx={{ 
                  bgcolor: 'white', 
                  color: 'primary.main',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  '&:hover': { 
                    bgcolor: 'grey.100',
                    transform: 'translateY(-2px)',
                    boxShadow: 4
                  },
                  transition: 'all 0.3s ease'
                }}
                onClick={() => navigate('/register')}
                startIcon={<PersonAdd />}
              >
                Start Your Journey
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{ 
                  color: 'white', 
                  borderColor: 'rgba(255,255,255,0.7)',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  '&:hover': { 
                    borderColor: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.3s ease'
                }}
                onClick={() => navigate('/login')}
              >
                Sign In
              </Button>
            </Box>

            {/* Trust Indicators */}
            <Box mt={6} display="flex" justifyContent="center" alignItems="center" gap={4} flexWrap="wrap">
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Trusted by leading universities worldwide
              </Typography>
              <Box display="flex" gap={2}>
                <Star sx={{ color: '#FFD700', fontSize: 20 }} />
                <Star sx={{ color: '#FFD700', fontSize: 20 }} />
                <Star sx={{ color: '#FFD700', fontSize: 20 }} />
                <Star sx={{ color: '#FFD700', fontSize: 20 }} />
                <Star sx={{ color: '#FFD700', fontSize: 20 }} />
                <Typography variant="body2" sx={{ ml: 1, opacity: 0.8 }}>
                  4.9/5 Rating
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
};

export default HomePage;

