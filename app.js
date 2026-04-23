const express = require('express')
const app = express()
const port = 3009

app.get('/', (req, res) => {
  res.send('Hello World!')
})

/*
  API endpoint to get students
  URL: http://localhost:3009/students
  Method: GET
  Response: JSON array of students
*/
app.get('/students', (req, res) =>{
  let students = [
    {
      id: 1,
      name: 'Ana Souza',
      course: 'Computer Science'
    },
    {
      id: 2,
      name: 'Bruno Lima',
      course: 'Information Systems'
    },
    {
      id: 3,
      name: 'Carla Mendes',
      course: 'Software Engineering'
    }
  ]
  res.json(students)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
