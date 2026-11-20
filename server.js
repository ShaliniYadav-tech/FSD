const express = require("express");
const app = express();

app.use(express.json());

// Initial Data
let registrations = [
  {
    id: 501,
    participantName: "Riya Sharma",
    eventName: "Tech Fest",
    department: "CSE",
    ticketCount: 2,
    paymentStatus: "Paid"
  },
  {
    id: 502,
    participantName: "Arjun Mehta",
    eventName: "Code Sprint",
    department: "IT",
    ticketCount: 1,
    paymentStatus: "Pending"
  },
  {
    id: 503,
    participantName: "Neha Verma",
    eventName: "Tech Fest",
    department: "ECE",
    ticketCount: 3,
    paymentStatus: "Paid"
  }
];

// Validation Function
function validateRegistration(data) {
  const {
    participantName,
    eventName,
    department,
    ticketCount,
    paymentStatus
  } = data;

  if (
    !participantName ||
    !eventName ||
    !department ||
    ticketCount === undefined ||
    !paymentStatus
  ) {
    return "All fields are required";
  }

  if (!Number.isInteger(ticketCount) || ticketCount <= 0) {
    return "ticketCount must be a positive integer";
  }

  if (!["Paid", "Pending"].includes(paymentStatus)) {
    return "paymentStatus must be Paid or Pending";
  }

  return null;
}

// 1. GET all registrations
app.get("/api/registrations", (req, res) => {
  res.status(200).json(registrations);
});

// 2. POST a new registration
app.post("/api/registrations", (req, res) => {
  const error = validateRegistration(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  const newId =
    registrations.length > 0
      ? Math.max(...registrations.map(r => r.id)) + 1
     : 501;

  const newRegistration = {
    id: newId,
    ...req.body
  };

  registrations.push(newRegistration);

  res.status(201).json(newRegistration);
});

// 6. GET registrations by department
// Must be before /:id route
app.get("/api/registrations/filter/:department", (req, res) => {
  const dept = req.params.department.toLowerCase();

  const filtered = registrations.filter(
    registration =>
      registration.department.toLowerCase() === dept
  );

  res.status(200).json(filtered);
});

// 7. GET pending registrations
app.get("/api/registrations/pending", (req, res) => {
  const pending = registrations.filter(
    registration => registration.paymentStatus === "Pending"
  );

  res.status(200).json(pending);
});

// 3. GET registration by ID
app.get("/api/registrations/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const registration = registrations.find(
    r => r.id === id
  );

  if (!registration) {
    return res.status(404).json({
      message: "Registration not found"
    });
  }

  res.status(200).json(registration);
});

// 4. PUT update registration
app.put("/api/registrations/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = registrations.findIndex(
    r => r.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Registration not found"
    });
  }

  const error = validateRegistration(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  registrations[index] = {
    id,
    ...req.body
  };

  res.status(200).json(registrations[index]);
});

// 5. DELETE registration
app.delete("/api/registrations/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = registrations.findIndex(
    r => r.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Registration not found"
    });
  }

  registrations.splice(index, 1);

  res.status(200).json({
    message: "Registration deleted successfully"
  });
});

const PORT = 3500;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});