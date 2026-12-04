import express from 'express'
import { products } from '../data/products.js'

const router = express.Router()

router.get('/', (req, res) => {
  const { search, page = 1, limit = 10 } = req.query
  let filtered = [...products]

  if (search) {
    const searchLower = search.toLowerCase()
    filtered = filtered.filter(p => p.title.toLowerCase().includes(searchLower))
  }

  const start = (page - 1) * limit
  const end = start + parseInt(limit)
  const paginated = filtered.slice(start, end)

  res.json({
    data: paginated,
    meta: {
      total: filtered.length,
      page: parseInt(page),
      limit: parseInt(limit)
    }
  })
})

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const product = products.find(p => p.id === id)

  if (!product) {
    return res.status(404).json({ error: 'Product not found' })
  }

  res.json(product)
})

export default router