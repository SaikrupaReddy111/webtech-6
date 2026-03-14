
// CREATE - Insert documents (C of CRUD)

db.users.insertOne({
  username: "alice_w",
  email: "alice@example.com",
  fullName: "Alice Wonderland",
  role: "author",
  createdAt: new Date(),
  isActive: true,
  profile: { bio: "Rabbit hole explorer", country: "Wonderland" }
})

let authorId = db.users.findOne({username: "alice_w"})._id

db.posts.insertMany([
  {
    title: "Adventures in Wonderland 2026",
    slug: "wonderland-2026",
    content: "Everything became curiouser and curiouser...",
    authorId: authorId,
    tags: ["fantasy", "adventure"],
    status: "published",
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    views: 0
  },
  {
    title: "The Mad Tea Party – Modern Edition",
    slug: "mad-tea-party-2026",
    content: "Why is a raven like a writing desk? Still no answer.",
    authorId: authorId,
    tags: ["nonsense", "tea"],
    status: "draft",
    createdAt: new Date(),
    updatedAt: new Date(),
    views: 42
  }
])
//  READ - Basic find operations (R of CRUD)

print("All users:")
db.users.find().pretty()

print("All posts:")
db.posts.find().pretty()

print("Only published posts:")
db.posts.find({ status: "published" }).pretty()

print("Posts by Alice:")
db.posts.find({ authorId: authorId }).pretty()

// UPDATE - Modify documents (U of CRUD)

db.posts.updateOne(
  { slug: "wonderland-2026" },
  { 
    $set: { 
      views: 108,
      updatedAt: new Date()
    } 
  }
)

db.posts.updateMany(
  { status: "draft" },
  { $set: { status: "published", publishedAt: new Date() } }
)

// Check the update
print("After updates:")
db.posts.find().pretty()
// DELETE - Remove documents (D of CRUD)

// Delete one specific post
db.posts.deleteOne({ slug: "mad-tea-party-2026" })

// Delete all drafts (if any left)
db.posts.deleteMany({ status: "draft" })

print("Final posts after delete:")
db.posts.find().pretty()

print("Post count by status:")
db.posts.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])
