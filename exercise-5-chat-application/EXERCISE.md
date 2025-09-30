# Exercise 5: Real-time Chat Application

## 🎯 Goals

Build a feature-rich, real-time chat application similar to Slack, Discord, or Microsoft Teams. This exercise tests your ability to:

- Handle real-time communication and WebSocket connections
- Manage complex state with multiple chat rooms and users
- Implement rich text editing and message formatting
- Create responsive and accessible chat interfaces
- Handle optimistic updates and conflict resolution

## 📋 Requirements

### Core Features
1. **Real-time Messaging**: Send and receive messages instantly
2. **Multiple Channels**: Support for different chat rooms/channels
3. **User Management**: Online status, user profiles, and avatars
4. **Message Features**: Rich text, emoji, mentions, replies
5. **File Sharing**: Upload and share images, documents, and files
6. **Message History**: Infinite scroll through message history
7. **Notifications**: Desktop and in-app notifications

### 🚀 Bar Raiser Challenges

**Advanced Messaging**:
- **Message Threads**: Reply to specific messages in threads
- **Message Reactions**: Add emoji reactions to messages
- **Message Editing**: Edit and delete sent messages
- **Message Search**: Search through message history
- **Message Formatting**: Markdown support, code blocks, links
- **Voice Messages**: Record and play voice messages
- **Message Scheduling**: Schedule messages for later delivery

**Real-time Features**:
- **Typing Indicators**: Show when users are typing
- **Read Receipts**: Show message read status
- **Presence System**: Online, away, busy, offline status
- **Live Cursors**: Show where users are in the conversation
- **Real-time Collaboration**: Shared documents or whiteboards
- **Voice/Video Calls**: WebRTC integration for calls

**Performance & Scale**:
- **Message Virtualization**: Handle thousands of messages efficiently
- **Optimistic Updates**: Instant UI updates with server sync
- **Offline Support**: Queue messages when offline
- **Message Caching**: Smart caching strategies
- **Connection Recovery**: Automatic reconnection handling
- **Rate Limiting**: Handle API rate limits gracefully

## 💡 Tips

### Getting Started
1. Start with basic message sending/receiving
2. Implement the channel/room system
3. Add user management and online status
4. Layer on advanced features like reactions and threads

### Architecture Suggestions
```
src/
├── components/
│   ├── Chat/
│   │   ├── ChatContainer.tsx        # Main chat interface
│   │   ├── MessageList.tsx          # Message display area
│   │   ├── MessageInput.tsx         # Message composition
│   │   ├── MessageItem.tsx          # Individual message
│   │   └── TypingIndicator.tsx      # Typing status
│   ├── Sidebar/
│   │   ├── ChannelList.tsx          # Channel navigation
│   │   ├── UserList.tsx             # Online users
│   │   └── DirectMessages.tsx       # DM conversations
│   ├── Messages/
│   │   ├── MessageBubble.tsx        # Message display
│   │   ├── MessageReactions.tsx     # Emoji reactions
│   │   ├── MessageThread.tsx        # Thread replies
│   │   └── MessageEditor.tsx        # Rich text editor
│   └── Modals/
│       ├── ChannelModal.tsx         # Create/edit channels
│       ├── UserProfile.tsx          # User profile modal
│       └── FileUpload.tsx           # File sharing modal
├── hooks/
│   ├── useWebSocket.tsx             # WebSocket connection
│   ├── useChat.tsx                  # Chat state management
│   ├── useMessages.tsx              # Message operations
│   ├── usePresence.tsx              # User presence
│   └── useNotifications.tsx         # Notification system
├── services/
│   ├── websocketService.ts          # WebSocket handling
│   ├── messageService.ts            # Message API
│   ├── channelService.ts            # Channel API
│   └── notificationService.ts       # Push notifications
├── types/
│   ├── chat.ts                      # Chat types
│   ├── message.ts                   # Message types
│   └── user.ts                      # User types
└── data/
    ├── mockMessages.ts              # Sample data
    └── mockUsers.ts                 # User data
```

### WebSocket Events
```typescript
// Client to Server
interface ClientEvents {
  'join_channel': { channelId: string; userId: string };
  'send_message': { channelId: string; content: string; type: 'text' | 'file' };
  'typing_start': { channelId: string; userId: string };
  'typing_stop': { channelId: string; userId: string };
  'message_reaction': { messageId: string; emoji: string };
  'user_status': { status: 'online' | 'away' | 'busy' | 'offline' };
}

// Server to Client
interface ServerEvents {
  'message_received': Message;
  'user_typing': { channelId: string; userId: string; username: string };
  'user_joined': { channelId: string; user: User };
  'user_left': { channelId: string; userId: string };
  'message_updated': Message;
  'presence_changed': { userId: string; status: string };
}
```

## 💬 Message Types

### Basic Messages
- **Text**: Plain text messages with emoji support
- **Rich Text**: Formatted text with bold, italic, code
- **Code Blocks**: Syntax-highlighted code snippets
- **Links**: Auto-detected and previewed URLs
- **Mentions**: @username mentions with notifications

### Media Messages
- **Images**: Inline image display with lightbox
- **Videos**: Embedded video player
- **Audio**: Voice messages and audio files
- **Documents**: File attachments with previews
- **GIFs**: Animated GIF support

### Interactive Messages
- **Polls**: Create and vote on polls
- **Reactions**: Emoji reactions to messages
- **Replies**: Quote and reply to messages
- **Threads**: Organize discussions in threads
- **Actions**: Button-based interactive messages

### System Messages
- **User Events**: Join/leave notifications
- **Channel Events**: Channel creation, updates
- **System Alerts**: Maintenance, announcements

## 🎨 Design Requirements

### Layout
- **Three-panel Layout**: Channel list, messages, user list
- **Responsive Design**: Mobile-first with collapsible panels
- **Dark/Light Theme**: Toggle between themes
- **Customizable**: Adjustable panel sizes and layout

### Message Design
- **Message Bubbles**: Clear visual separation
- **Timestamps**: Relative and absolute time display
- **User Avatars**: Profile pictures and status indicators
- **Message Status**: Sent, delivered, read indicators
- **Hover Actions**: Quick reactions and reply buttons

### Accessibility
- **Screen Reader Support**: Full ARIA implementation
- **Keyboard Navigation**: Complete keyboard accessibility
- **Focus Management**: Proper focus handling
- **High Contrast**: Accessible color schemes
- **Font Scaling**: Support for different font sizes

## 🏆 Success Criteria

**Minimum Viable Product**:
- [ ] Send and receive messages in real-time
- [ ] Multiple chat channels/rooms
- [ ] User online/offline status
- [ ] Message history with pagination
- [ ] File upload and sharing
- [ ] Basic emoji support
- [ ] Responsive mobile design

**Bar Raiser Level**:
- [ ] Message threads and replies
- [ ] Emoji reactions to messages
- [ ] Typing indicators
- [ ] Message editing and deletion
- [ ] Advanced search functionality
- [ ] Voice message support
- [ ] Read receipts and delivery status
- [ ] Rich text formatting (markdown)
- [ ] Offline message queuing
- [ ] Desktop notifications
- [ ] Message virtualization for performance
- [ ] Real-time presence indicators
- [ ] Optimistic UI updates
- [ ] Connection recovery handling
- [ ] Advanced user management

## 🔧 Bonus Features

- **Voice/Video Calls**: WebRTC integration for calls
- **Screen Sharing**: Share screen during calls
- **Collaborative Editing**: Real-time document editing
- **Integrations**: Connect to external services (GitHub, JIRA)
- **Bots**: Automated bot responses and workflows
- **Message Translation**: Multi-language support
- **Message Templates**: Quick response templates
- **Advanced Permissions**: Role-based channel access
- **Message Analytics**: Usage statistics and insights
- **Custom Emoji**: Upload and use custom emoji sets

## ⌨️ Keyboard Shortcuts

| Action | Shortcut | Description |
|--------|----------|-------------|
| **Navigation** |
| ↑/↓ | Arrow keys | Navigate channels |
| Ctrl+K | Cmd+K | Quick channel switcher |
| Alt+↑/↓ | Alt+↑/↓ | Navigate between channels |
| **Messaging** |
| Enter | Enter | Send message |
| Shift+Enter | Shift+Enter | New line |
| ↑ | ↑ | Edit last message |
| Ctrl+/ | Cmd+/ | Show shortcuts |
| **Formatting** |
| Ctrl+B | Cmd+B | Bold text |
| Ctrl+I | Cmd+I | Italic text |
| Ctrl+Shift+C | Cmd+Shift+C | Code block |
| **Actions** |
| Ctrl+F | Cmd+F | Search messages |
| Escape | Escape | Cancel current action |
| @ | @ | Mention user |
| : | : | Insert emoji |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Start by building the basic chat interface with static messages, then implement the WebSocket connection for real-time messaging. Focus on core functionality before adding advanced features.

**Pro tip**: Real-time applications are challenging! Start simple, handle edge cases (connection drops, slow networks), and always prioritize user experience over feature complexity.