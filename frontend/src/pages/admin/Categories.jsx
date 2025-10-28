import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Search } from 'lucide-react'

const AdminCategories = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    // Simulate API call to fetch categories
    const fetchCategories = async () => {
      setTimeout(() => {
        setCategories([
          {
            id: 1,
            name: 'Electronics',
            description: 'Electronic devices and gadgets',
            productCount: 125,
            status: 'active',
            createdAt: '2025-01-01'
          },
          {
            id: 2,
            name: 'Fashion',
            description: 'Clothing and accessories',
            productCount: 89,
            status: 'active',
            createdAt: '2025-01-01'
          },
          {
            id: 3,
            name: 'Home & Garden',
            description: 'Home improvement and garden supplies',
            productCount: 67,
            status: 'active',
            createdAt: '2025-01-01'
          },
          {
            id: 4,
            name: 'Sports',
            description: 'Sports equipment and accessories',
            productCount: 45,
            status: 'inactive',
            createdAt: '2025-01-01'
          }
        ])
        setLoading(false)
      }, 1000)
    }

    fetchCategories()
  }, [])

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600">Organize your products into categories</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search categories..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div key={category.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <span className="text-primary-600 font-semibold text-lg">
                  {category.name.charAt(0)}
                </span>
              </div>
              <div className="flex space-x-2">
                <button className="text-primary-600 hover:text-primary-900">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="text-red-600 hover:text-red-900">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {category.name}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              {category.description}
            </p>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">
                {category.productCount} products
              </span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                category.status === 'active'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {category.status}
              </span>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Created: {category.createdAt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminCategories
