# Ticket Management System

A fully functional, production-ready ticket management website built with React and styled with Tailwind CSS. Features multi-theme support, real-time state management, and a beautiful responsive UI.

## Features

### 🎫 Ticket Management
- **Create Tickets**: Add new tickets with title, description, priority, status, assignee, and due date
- **View Tickets**: Detailed ticket view with all information and comments
- **Edit Tickets**: Update ticket details including status, priority, and other fields
- **Delete Tickets**: Remove tickets from the system (with confirmation)
- **Comments**: Add and delete comments on tickets for discussion and updates

### 🎨 Multi-Theme Support
Choose from 6 beautiful themes:
- **Light** - Clean, bright interface
- **Dark** - Easy on the eyes in low light
- **Ocean** - Cool blue tones
- **Sunset** - Warm orange tones
- **Forest** - Natural green tones
- **Purple** - Elegant purple tones

Themes persist across sessions using localStorage.

### 🔍 Advanced Filtering
- **Search**: Search tickets by title and description
- **Status Filter**: Filter by Open, In Progress, or Closed
- **Priority Filter**: Filter by Low, Medium, or High priority
- **Real-time Results**: Filters work together for precise results

### 📊 Dashboard
- **Statistics**: View total, open, in-progress, and closed ticket counts
- **Quick Metrics**: High-priority ticket counter
- **Visual Cards**: Color-coded stat cards for quick insights

### 💾 Persistent Storage
- All ticket data saved to localStorage
- Theme preference saved across sessions
- Automatic data persistence on every change

## Tech Stack

- **React 18** - UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Context API** - State management

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will open automatically at `http://localhost:3000`

## Usage

### Creating a Ticket
1. Click the "New Ticket" button
2. Fill in all required fields (marked with *)
3. Click "Create Ticket"

### Viewing Ticket Details
1. Click "View" on any ticket card
2. See full details, comments, and statistics
3. Add comments using the comment input field

### Editing a Ticket
1. Open ticket details
2. Click "Edit"
3. Modify any field
4. Click "Save" to update

### Deleting a Ticket
- Click the trash icon on ticket cards
- Or delete from detailed view
- Confirm when prompted

### Filtering Tickets
1. Use the search bar to find tickets by text
2. Filter by status (Open, In Progress, Closed)
3. Filter by priority (Low, Medium, High)
4. Filters combine for precise results

### Changing Theme
1. Click the palette icon in the header
2. Select your preferred theme
3. Theme changes instantly and persists

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx
│   ├── Dashboard.jsx
│   ├── TicketFilters.jsx
│   ├── TicketCard.jsx
│   ├── TicketDetail.jsx
│   ├── CreateTicketModal.jsx
│   └── ThemeSelector.jsx
├── context/             # Context providers
│   ├── ThemeContext.jsx
│   └── TicketContext.jsx
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Features in Detail

### Responsive Design
- Mobile-first approach
- Works on all screen sizes
- Adaptive grid layouts

### Accessibility
- Proper semantic HTML
- ARIA labels where needed
- Keyboard navigation support

### Form Validation
- Required field validation
- Error messages
- Form error clearing

### Error Handling
- Deletion confirmation dialogs
- Input validation
- Graceful error states

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- User authentication
- Database integration
- Real-time collaboration
- Ticket dependencies
- Time tracking
- Email notifications
- Custom fields
- Bulk operations
- Export to PDF/CSV
- Activity log/history

## Performance

- Fast initial load time with Vite
- Optimized component re-renders with React.memo
- Efficient state management with Context API
- CSS-in-JS with Tailwind for better performance
- Lazy loading ready for future expansion

## License

MIT License - feel free to use this project for personal and commercial purposes.

## Support

For issues, feature requests, or questions, please create an issue in the repository.

---

Built with ❤️ using React and Tailwind CSS
