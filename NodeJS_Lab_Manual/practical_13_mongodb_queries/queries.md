# Practical 13 – MongoDB Core Queries

## Objective
Explore MongoDB CRUD operations via Mongo Shell.

## Scenario
Nidhi builds a college event portal and performs CRUD on MongoDB collections.

## Prerequisites
```bash
# Start MongoDB
mongod
# OR
sudo systemctl start mongod

# Open Mongo Shell
mongosh
```

## Queries to Run

### 1. Create / Select Database
```js
use college_events_db
```

### 2. Insert Documents
```js
// Insert single document
db.events.insertOne({
  title: "Tech Fest 2024",
  date: "2024-03-15",
  venue: "Main Auditorium",
  capacity: 500,
  registrations: 0
})

// Insert multiple documents
db.events.insertMany([
  { title: "Cultural Night", date: "2024-03-20", venue: "Open Air", capacity: 1000 },
  { title: "Hackathon", date: "2024-03-22", venue: "Lab Block", capacity: 200 },
  { title: "Sports Day", date: "2024-03-25", venue: "Ground", capacity: 2000 }
])
```

### 3. Find / Read Documents
```js
// Find all
db.events.find()

// Find with pretty print
db.events.find().pretty()

// Find with condition
db.events.find({ capacity: { $gt: 300 } })

// Find one
db.events.findOne({ title: "Tech Fest 2024" })

// Projection (only show title and date)
db.events.find({}, { title: 1, date: 1, _id: 0 })
```

### 4. Update Documents
```js
// Update one
db.events.updateOne(
  { title: "Tech Fest 2024" },
  { $set: { registrations: 150 } }
)

// Update many
db.events.updateMany(
  { capacity: { $lt: 300 } },
  { $set: { status: "small-event" } }
)

// Increment a field
db.events.updateOne(
  { title: "Hackathon" },
  { $inc: { registrations: 50 } }
)
```

### 5. Delete Documents
```js
// Delete one
db.events.deleteOne({ title: "Sports Day" })

// Delete many
db.events.deleteMany({ capacity: { $lt: 300 } })
```

### 6. Count & Sort
```js
db.events.countDocuments()
db.events.find().sort({ capacity: -1 })  // descending
db.events.find().sort({ date: 1 })       // ascending
db.events.find().limit(2)
```

## BSON vs JSON
| Feature | JSON | BSON |
|---------|------|------|
| Format | Text | Binary |
| Types | Limited | Rich (Date, ObjectId, etc.) |
| Speed | Slower to parse | Faster |
| Size | Smaller text | Slightly larger binary |
| Used in | APIs | MongoDB storage |

## Expected Learning
Insert, delete, update, and read operations in MongoDB.
