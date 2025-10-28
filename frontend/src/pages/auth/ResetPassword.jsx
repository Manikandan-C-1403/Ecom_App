const ResetPassword = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Set new password
          </h2>
        </div>
        <form className="mt-8 space-y-6">
          <div>
            <label htmlFor="password" className="form-label">
              New Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="input mt-1"
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="form-label">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              className="input mt-1"
              placeholder="Confirm new password"
            />
          </div>
          <div>
            <button type="submit" className="btn btn-primary btn-lg w-full">
              Reset Password
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ResetPassword
