const Error = () => {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="text-center mt-5">
            <div className="display-1 fw-bold text-danger mb-4">404</div>
            <h1 className="fw-bold text-white mb-3">Page Not Found</h1>
            <p className="lead text-white-50 mb-4">
              Oops! The page you are looking for does not exist or has been
              moved.
            </p>
            <div className="alert alert-warning d-inline-block mb-4">
              <strong>✗</strong> Invalid URL or broken link
            </div>
            <div>
              <a href="/" className="btn btn-primary btn-lg me-2">
                Go Home
              </a>
              <a href="/recipes" className="btn btn-outline-light btn-lg">
                Browse Recipes
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Error;
