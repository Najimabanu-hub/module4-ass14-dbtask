import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import 'dotenv/config'

const app = express()
app.use(express.json())
app.use(morgan('dev'))

// Schema & Model
const schema = new mongoose.Schema({
  title: String,
  content: String
})
const Post = mongoose.model('Post', schema)

// Routes

// Get all posts
app.get('/getPosts', async (req, res, next) => {
  try {
    const posts = await Post.find()
    res.json(posts)
  } catch (e) { next(e) }
})

// Add post
app.post('/addPosts', async (req, res, next) => {
  try {
    const { title, content } = req.body
    const post = new Post({ title, content })
    await post.save()
    res.status(201).json(post)
  } catch (e) { next(e) }
})

// Delete post
app.delete('/delPosts/:id', async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id)
    if (!post) return res.status(404).json({ error: 'Post not found' })
    res.json({ message: 'Post deleted', post })
  } catch (e) { next(e) }
})

// Update post
app.patch('/post/:id', async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!post) return res.status(404).json({ error: 'Post not found' })
    res.json(post)
  } catch (e) { next(e) }
})

// 404 handler
app.use((req, res) => res.status(404).json({ error: 'Route not found' }))

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})

// Start server
const PORT = process.env.PORT || 3000
mongoose.connect("mongodb://127.0.0.1:27017/postsdb")
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  })
  .catch(err => {
    console.error('MongoDB connection failed', err)
    process.exit(1)
  })
