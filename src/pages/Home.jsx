const Home = () => {
  return (
    <div className="container">
      <div className="row justify-content-center mt-5">
        <div className="col-lg-8">
          <div className="text-center">
            <h1 className="display-4 fw-bold text-primary mb-4">
              Welcome to Recipe Collection
            </h1>
            <p className="lead text-muted mb-4">
              Explore a variety of recipes, find detailed cooking instructions,
              and search for your favorite dishes all in one place.
            </p>
          </div>

          <div className="row g-4 mt-4">
            <div className="col-md-4">
              <div className="card shadow-sm h-100 text-center border-0">
                <div className="card-body">
                  <div className="display-4 text-primary mb-3">♨</div>
                  <h5 className="card-title fw-bold">Fresh Recipes</h5>
                  <p className="card-text text-muted">
                    Discover new and exciting dishes from around the world.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm h-100 text-center border-0">
                <div className="card-body">
                  <div className="display-4 text-success mb-3">✓</div>
                  <h5 className="card-title fw-bold">Easy to Follow</h5>
                  <p className="card-text text-muted">
                    Step-by-step instructions make cooking simple and fun.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm h-100 text-center border-0">
                <div className="card-body">
                  <div className="display-4 text-warning mb-3">★</div>
                  <h5 className="card-title fw-bold">Top Rated</h5>
                  <p className="card-text text-muted">
                    Browse through our collection of popular favorites.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <a href="/recipes" className="btn btn-primary btn-lg px-5">
              Browse Recipes
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
