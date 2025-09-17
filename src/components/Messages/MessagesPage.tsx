import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  TextField,
  Button,
  IconButton,
  Badge,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Divider,
  Paper,
  InputAdornment,
} from '@mui/material';
import {
  Send,
  Search,
  Person,
  Message,
  AttachFile,
  MoreVert,
  Star,
  StarBorder,
  Delete,
  Archive,
  Reply,
  Forward,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { Conversation, Message as MessageType, User } from '../../types';

const MessagesPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [composeDialogOpen, setComposeDialogOpen] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState<User | null>(null);

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.id);
    }
  }, [selectedConversation]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      
      // Mock data - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockConversations: Conversation[] = [
        {
          id: 1,
          participants: [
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
              dateJoined: '2024-01-15',
              isActive: true,
            },
            user!,
          ],
          lastMessage: {
            id: 1,
            sender: {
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
              dateJoined: '2024-01-15',
              isActive: true,
            },
            recipient: user!,
            content: 'Thanks for the mentorship opportunity! I learned a lot from our conversation.',
            timestamp: '2024-01-25T14:30:00Z',
            isRead: false,
            type: 'text',
          },
          unreadCount: 1,
          updatedAt: '2024-01-25T14:30:00Z',
        },
        {
          id: 2,
          participants: [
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
              dateJoined: '2024-01-10',
              isActive: true,
            },
            user!,
          ],
          lastMessage: {
            id: 2,
            sender: user!,
            recipient: {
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
              dateJoined: '2024-01-10',
              isActive: true,
            },
            content: 'I would love to connect and learn more about your career path.',
            timestamp: '2024-01-24T10:15:00Z',
            isRead: true,
            type: 'text',
          },
          unreadCount: 0,
          updatedAt: '2024-01-24T10:15:00Z',
        },
        {
          id: 3,
          participants: [
            {
              id: 3,
              username: 'sarah.wilson',
              email: 'sarah.wilson@example.com',
              firstName: 'Sarah',
              lastName: 'Wilson',
              role: 'alumni',
              graduationYear: '2019',
              department: 'Marketing',
              currentCompany: 'Apple',
              jobTitle: 'Marketing Director',
              dateJoined: '2024-01-08',
              isActive: true,
            },
            user!,
          ],
          lastMessage: {
            id: 3,
            sender: {
              id: 3,
              username: 'sarah.wilson',
              email: 'sarah.wilson@example.com',
              firstName: 'Sarah',
              lastName: 'Wilson',
              role: 'alumni',
              graduationYear: '2019',
              department: 'Marketing',
              currentCompany: 'Apple',
              jobTitle: 'Marketing Director',
              dateJoined: '2024-01-08',
              isActive: true,
            },
            recipient: user!,
            content: 'The networking event was amazing! Let\'s stay in touch.',
            timestamp: '2024-01-23T18:45:00Z',
            isRead: true,
            type: 'text',
          },
          unreadCount: 0,
          updatedAt: '2024-01-23T18:45:00Z',
        },
      ];

      setConversations(mockConversations);
    } catch (err) {
      setError('Failed to load conversations');
      console.error('Messages error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (conversationId: number) => {
    try {
      // Mock data - replace with actual API call
      const mockMessages: MessageType[] = [
        {
          id: 1,
          sender: {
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
            dateJoined: '2024-01-15',
            isActive: true,
          },
          recipient: user!,
          content: 'Hi! I saw your profile and I\'m interested in learning more about software engineering. Would you be available for a mentorship session?',
          timestamp: '2024-01-25T10:00:00Z',
          isRead: true,
          type: 'text',
        },
        {
          id: 2,
          sender: user!,
          recipient: {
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
            dateJoined: '2024-01-15',
            isActive: true,
          },
          content: 'Absolutely! I\'d be happy to help. What specific areas are you interested in learning about?',
          timestamp: '2024-01-25T10:15:00Z',
          isRead: true,
          type: 'text',
        },
        {
          id: 3,
          sender: {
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
            dateJoined: '2024-01-15',
            isActive: true,
          },
          recipient: user!,
          content: 'Thanks for the mentorship opportunity! I learned a lot from our conversation.',
          timestamp: '2024-01-25T14:30:00Z',
          isRead: false,
          type: 'text',
        },
      ];

      setMessages(mockMessages);
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      // Mock API call
      const newMsg: MessageType = {
        id: Date.now(),
        sender: user!,
        recipient: selectedConversation.participants.find(p => p.id !== user?.id)!,
        content: newMessage,
        timestamp: new Date().toISOString(),
        isRead: false,
        type: 'text',
      };

      setMessages([...messages, newMsg]);
      setNewMessage('');
    } catch (err) {
      setError('Failed to send message');
    }
  };

  const handleComposeMessage = () => {
    setComposeDialogOpen(true);
  };

  const handleStartConversation = (recipient: User) => {
    // Mock conversation creation
    const newConversation: Conversation = {
      id: Date.now(),
      participants: [user!, recipient],
      unreadCount: 0,
      updatedAt: new Date().toISOString(),
    };

    setConversations([newConversation, ...conversations]);
    setSelectedConversation(newConversation);
    setComposeDialogOpen(false);
  };

  const getOtherParticipant = (conversation: Conversation) => {
    return conversation.participants.find(p => p.id !== user?.id);
  };

  const filteredConversations = conversations.filter(conversation => {
    const otherParticipant = getOtherParticipant(conversation);
    if (!otherParticipant) return false;
    
    const searchLower = searchTerm.toLowerCase();
    return (
      otherParticipant.firstName.toLowerCase().includes(searchLower) ||
      otherParticipant.lastName.toLowerCase().includes(searchLower) ||
      otherParticipant.email.toLowerCase().includes(searchLower)
    );
  });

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
            Messages
          </Typography>
          <Button
            variant="contained"
            startIcon={<Message />}
            onClick={handleComposeMessage}
          >
            New Message
          </Button>
        </Box>
        <Typography variant="body1" color="text.secondary">
          Connect and communicate with fellow alumni
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Conversations List */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <TextField
                fullWidth
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />
              
              <List>
                {filteredConversations.map((conversation) => {
                  const otherParticipant = getOtherParticipant(conversation);
                  if (!otherParticipant) return null;

                  return (
                    <ListItem
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      sx={{ 
                        cursor: 'pointer',
                        backgroundColor: selectedConversation?.id === conversation.id ? 'action.selected' : 'transparent',
                        '&:hover': {
                          backgroundColor: 'action.hover',
                        }
                      }}
                    >
                      <ListItemAvatar>
                        <Badge
                          badgeContent={conversation.unreadCount}
                          color="primary"
                          invisible={conversation.unreadCount === 0}
                        >
                          <Avatar>
                            {otherParticipant.firstName[0]}{otherParticipant.lastName[0]}
                          </Avatar>
                        </Badge>
                      </ListItemAvatar>
                      <ListItemText
                        primary={`${otherParticipant.firstName} ${otherParticipant.lastName}`}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary" noWrap>
                              {conversation.lastMessage?.content}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(conversation.updatedAt).toLocaleDateString()}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Messages Area */}
        <Grid size={{ xs: 12, md: 8 }}>
          {selectedConversation ? (
            <Card sx={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
              {/* Chat Header */}
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box display="flex" alignItems="center">
                    <Avatar sx={{ mr: 2 }}>
                      {getOtherParticipant(selectedConversation)?.firstName[0]}
                      {getOtherParticipant(selectedConversation)?.lastName[0]}
                    </Avatar>
                    <Box>
                      <Typography variant="h6">
                        {getOtherParticipant(selectedConversation)?.firstName}{' '}
                        {getOtherParticipant(selectedConversation)?.lastName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {getOtherParticipant(selectedConversation)?.jobTitle} at{' '}
                        {getOtherParticipant(selectedConversation)?.currentCompany}
                      </Typography>
                    </Box>
                  </Box>
                  <IconButton>
                    <MoreVert />
                  </IconButton>
                </Box>
              </Box>

              {/* Messages List */}
              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                {messages.map((message) => (
                  <Box
                    key={message.id}
                    sx={{
                      display: 'flex',
                      justifyContent: message.sender.id === user?.id ? 'flex-end' : 'flex-start',
                      mb: 2,
                    }}
                  >
                    <Paper
                      sx={{
                        p: 2,
                        maxWidth: '70%',
                        bgcolor: message.sender.id === user?.id ? 'primary.main' : 'grey.100',
                        color: message.sender.id === user?.id ? 'white' : 'text.primary',
                      }}
                    >
                      <Typography variant="body1">
                        {message.content}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: message.sender.id === user?.id ? 'rgba(255,255,255,0.7)' : 'text.secondary',
                          display: 'block',
                          mt: 1,
                        }}
                      >
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </Typography>
                    </Paper>
                  </Box>
                ))}
              </Box>

              {/* Message Input */}
              <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Box display="flex" alignItems="center" gap={1}>
                  <IconButton>
                    <AttachFile />
                  </IconButton>
                  <TextField
                    fullWidth
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }}
                  />
                  <IconButton
                    color="primary"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                  >
                    <Send />
                  </IconButton>
                </Box>
              </Box>
            </Card>
          ) : (
            <Card sx={{ height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Box textAlign="center">
                <Message sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  Select a conversation to start messaging
                </Typography>
              </Box>
            </Card>
          )}
        </Grid>
      </Grid>

      {/* Compose Message Dialog */}
      <Dialog open={composeDialogOpen} onClose={() => setComposeDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Compose New Message</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Message composition functionality will be implemented in the full version.
            This is a demo feature.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setComposeDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MessagesPage;
