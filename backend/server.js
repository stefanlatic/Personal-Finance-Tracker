const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors({
    origin: 'http://localhost:5173',
}))

app.use(express.json())

app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from the backend!' })
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})