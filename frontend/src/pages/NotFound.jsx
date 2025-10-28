import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="space-y-6">
          <div>
            <h1 className="text-9xl font-bold text-primary-600">404</h1>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              Page not found
            </h2>
            <p className="mt-2 text-gray-600">
              Sorry, we couldn't find the page you're looking for.
            </p>
          </div>
          <div>
            <Link
              to="/"
              className="btn btn-primary inline-flex items-center px-6 py-3"
            >
              <Home className="w-5 h-5 mr-2" />
              Go back home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
