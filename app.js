// Socket.io connection
const socket = io('http://localhost:3000'); // Connect to the server without specifying the path
let map;
let userMarker;
let userCircle;
let isRegistered = false;
let currentPhoneNumber = '';

// Initialize map
function initMap() {
    map = L.map('map').setView([-6.2088, 106.8456], 13); // Default to Jakarta
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
}

// Register user
function registerUser() {
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const userName = document.getElementById('userName').value.trim();
    
    if (!phoneNumber || !userName) {
        alert('Mohon isi nomor ponsel dan nama Anda');
        return;
    }
    
    if (!/^08\d{9,11}$/.test(phoneNumber)) {
        alert('Format nomor ponsel tidak valid. Contoh: 081234567890');
        return;
    }
    
    currentPhoneNumber = phoneNumber;
    isRegistered = true;
    
    // Register with server
    socket.emit('register-user', {
        phoneNumber: phoneNumber,
        name: userName
    });
    
    // Hide registration form, show tracking section
    document.querySelector('.user-form').style.display = 'none';
    document.querySelector('.tracking-section').style.display = 'block';
    
    // Update status
    updateStatus(`Terdaftar sebagai ${userName} (${phoneNumber})`);
    
    // Start location tracking
    startLocationTracking();
    
    // Auto-search for the registered phone number's location
    setTimeout(() => {
        document.getElementById('trackPhone').value = phoneNumber;
        trackUser();
    }, 1000);
}

// Start location tracking
function startLocationTracking() {
    if (!navigator.geolocation) {
        alert('Geolocation tidak didukung oleh browser Anda');
        return;
    }
    
    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };
    
    navigator.geolocation.watchPosition(
        (position) => {
            const { latitude, longitude, accuracy } = position.coords;
            
            // Update marker on map
            updateUserMarker(latitude, longitude, accuracy);
            
            // Send location to server
            socket.emit('update-location', {
                latitude,
                longitude,
                accuracy
            });
            
            updateStatus(`Lokasi diperbarui (${accuracy.toFixed(0)}m akurasi)`);
        },
        (error) => {
            console.error('Error getting location:', error);
            updateStatus('Error mendapatkan lokasi: ' + error.message);
        },
        options
    );
}

// Update user marker on map
function updateUserMarker(lat, lng, accuracy) {
    if (userMarker) {
        userMarker.setLatLng([lat, lng]);
    } else {
        userMarker = L.marker([lat, lng])
            .addTo(map)
            .bindPopup(`<b>Anda</b><br>${currentPhoneNumber}`)
            .openPopup();
    }
    
    if (userCircle) {
        userCircle.setLatLng([lat, lng]);
        userCircle.setRadius(accuracy);
    } else {
        userCircle = L.circle([lat, lng], {
            radius: accuracy,
            fillColor: '#667eea',
            fillOpacity: 0.2,
            color: '#667eea',
            weight: 1
        }).addTo(map);
    }
    
    map.setView([lat, lng], 16);
}

// Track specific user
function trackUser() {
    const phoneNumber = document.getElementById('trackPhone').value.trim();
    
    if (!phoneNumber) {
        alert('Masukkan nomor ponsel yang ingin dilacak');
        return;
    }
    
    socket.emit('request-location', phoneNumber);
}

// Update status message
function updateStatus(message) {
    const statusEl = document.getElementById('status');
    statusEl.textContent = message;
    statusEl.className = 'status active';
}

// Socket event listeners
socket.on('location-update', (data) => {
    const { phoneNumber, location } = data;
    
    // Create or update marker for other users
    let marker = markers.get(phoneNumber);
    if (marker) {
        marker.setLatLng([location.latitude, location.longitude]);
    } else {
        marker = L.marker([location.latitude, location.longitude])
            .addTo(map)
            .bindPopup(`<b>${location.name}</b><br>${phoneNumber}<br>Akurasi: ${location.accuracy.toFixed(0)}m`);
        markers.set(phoneNumber, marker);
    }
});

socket.on('location-response', (data) => {
    const { phoneNumber, location } = data;
    const resultEl = document.getElementById('trackingResult');
    
    resultEl.innerHTML = `
        <div style="background: #e8f5e8; padding: 10px; border-radius: 4px; margin-top: 10px;">
            <strong>${location.name}</strong><br>
            Nomor: ${phoneNumber}<br>
            Lokasi: ${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}<br>
            Akurasi: ${location.accuracy.toFixed(0)}m<br>
            Diperbarui: ${new Date(location.timestamp).toLocaleString('id-ID')}
        </div>
    `;
    
    // Center map on tracked user
    map.setView([location.latitude, location.longitude], 16);
});

socket.on('location-not-found', (phoneNumber) => {
    const resultEl = document.getElementById('trackingResult');
    resultEl.innerHTML = `
        <div style="background: #ffe8e8; padding: 10px; border-radius: 4px; margin-top: 10px;">
            Pengguna dengan nomor ${phoneNumber} tidak ditemukan atau belum membagikan lokasi.
        </div>
    `;
});

socket.on('active-users', (users) => {
    const activeUsersEl = document.getElementById('activeUsers');
    activeUsersEl.innerHTML = '';
    
    users.forEach(user => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${user.name}</strong> (${user.phoneNumber})<br>
            <small>Update: ${new Date(user.lastUpdate).toLocaleTimeString('id-ID')}</small>
        `;
        li.style.cursor = 'pointer';
        li.onclick = () => {
            document.getElementById('trackPhone').value = user.phoneNumber;
            trackUser();
        };
        activeUsersEl.appendChild(li);
    });
});

socket.on('user-disconnected', (phoneNumber) => {
    const marker = markers.get(phoneNumber);
    if (marker) {
        map.removeLayer(marker);
        markers.delete(phoneNumber);
    }
});

// Store markers for other users
const markers = new Map();

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    
    // Auto-register if phone number is in URL
    const urlParams = new URLSearchParams(window.location.search);
    const phone = urlParams.get('phone');
    const name = urlParams.get('name');
    
    if (phone && name) {
        document.getElementById('phoneNumber').value = phone;
        document.getElementById('userName').value = name;
    }
});

// Handle Enter key in inputs
document.getElementById('phoneNumber').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('userName').focus();
    }
});

document.getElementById('userName').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        registerUser();
    }
});

document.getElementById('trackPhone').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        trackUser();
    }
});
