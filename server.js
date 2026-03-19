const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Store appointments in a JSON file
const APPOINTMENTS_FILE = path.join(__dirname, 'appointments.json');

// Helper function to read appointments
function getAppointments() {
    try {
        if (fs.existsSync(APPOINTMENTS_FILE)) {
            const data = fs.readFileSync(APPOINTMENTS_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error reading appointments:', error);
    }
    return [];
}

// Helper function to save appointments
function saveAppointments(appointments) {
    try {
        fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving appointments:', error);
        return false;
    }
}

// API Routes

// Get all appointments (for admin purposes)
app.get('/api/appointments', (req, res) => {
    const appointments = getAppointments();
    res.json(appointments);
});

// Submit appointment form
app.post('/api/appointments', (req, res) => {
    const { name, phone, email, date, time, service, message } = req.body;

    // Validate required fields
    if (!name || !phone || !email || !date || !service) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please fill in all required fields' 
        });
    }

    // Create appointment object
    const appointment = {
        id: Date.now(),
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        date,
        time: time || 'Not specified',
        service,
        message: message ? message.trim() : '',
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    // Save appointment
    const appointments = getAppointments();
    appointments.push(appointment);
    
    if (saveAppointments(appointments)) {
        console.log('New appointment received:', appointment);
        res.json({ 
            success: true, 
            message: 'Appointment booked successfully! We will contact you within 24 hours.',
            appointmentId: appointment.id
        });
    } else {
        res.status(500).json({ 
            success: false, 
            message: 'Failed to save appointment. Please try again.' 
        });
    }
});

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Appointment form endpoint: POST /api/appointments');
});
