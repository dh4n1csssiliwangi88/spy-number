const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    },
    path: '/socket.io' // Explicitly set the path for the WebSocket
});

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Store user locations
const userLocations = new Map();

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Socket.IO for real-time location updates
io.on('connection', (socket) => {
console.log('User connected:', socket.id);
console.log(`WebSocket connection established at ${socket.handshake.headers.origin}`);

    // Register user with phone number
    socket.on('register-user', (data) => {
        const { phoneNumber, name } = data;
        socket.phoneNumber = phoneNumber;
        socket.userName = name;
        console.log(`User registered: ${name} (${phoneNumber})`);
    });

    // Update location
    socket.on('update-location', (data) => {
        const { latitude, longitude, accuracy } = data;
        
        if (socket.phoneNumber) {
            userLocations.set(socket.phoneNumber, {
                latitude,
                longitude,
                accuracy,
                timestamp: new Date().toISOString(),
                name: socket.userName || 'Unknown'
            });

            // Broadcast location update to all connected clients
            io.emit('location-update', {
                phoneNumber: socket.phoneNumber,
                location: userLocations.get(socket.phoneNumber)
            });
        }
    });

    // Request specific user's location
    socket.on('request-location', (phoneNumber) => {
        const location = userLocations.get(phoneNumber);
        if (location) {
            socket.emit('location-response', {
                phoneNumber,
                location
            });
        } else {
            socket.emit('location-not-found', phoneNumber);
        }
    });

    // Get all active users
    socket.on('get-active-users', () => {
        const users = Array.from(userLocations.entries()).map(([phone, data]) => ({
            phoneNumber: phone,
            name: data.name,
            lastUpdate: data.timestamp
        }));
        socket.emit('active-users', users);
    });

    socket.on('disconnect', () => {
        if (socket.phoneNumber) {
            userLocations.delete(socket.phoneNumber);
            io.emit('user-disconnected', socket.phoneNumber);
        }
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} to access the application`);
});
