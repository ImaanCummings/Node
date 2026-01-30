import express from 'express'


const app = express()

app.get('/employees', async (req, res) => {
  res.json({ message: "This is the GET employee path" });
});

app.get('/managers', async (req, res) => {
  res.json({ message: "This is the GET manager path" });
});


app.post('/employees', async (req, res) => {
  try {
    const newEmployee = req.body; 
    res.status(201).json({ message: "Employee created", data: newEmployee });
  } catch (err) {
    res.status(500).json({ error: "Failed to create employee" });
  }
});



app.patch('/employees/:id', async (req, res) => {
    try {
    const { id } = req.params;
    res.json({ message: `Employee ${id} partially updated`, updates: req.body });
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

app.delete('/employees/:id', async (req, res) => {
  try {
    const { id } = req.params;
    res.json({ message: `Employee ${id} has been deleted` });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));