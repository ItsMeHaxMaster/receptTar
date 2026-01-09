import { useState } from "react";

const Recipes = () => {
  const [recipes] = useState([
    {
      id: "1",
      nev: "Bolognai spagetti",
      kateg: "Olasz",
      leiras: "Főzd ki a tésztát...",
    },
    {
      id: "2",
      nev: "Gulyásleves",
      kateg: "Magyar",
      leiras: "Pirítsd meg a hagymát...",
    },
    {
      id: "3",
      nev: "Sushi tál",
      kateg: "Japán",
      leiras: "Használj friss halat...",
    },
  ]);

  const [id, setId] = useState("");

  const filteredRecipes = recipes.filter((recipe) => {
    return id ? recipe.id === id : true;
  });

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="text-center fw-bold mb-4 text-primary">
            ♨ Recipe Collection ♨
          </h2>
          <div className="card shadow-sm bg-light">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-auto">
                  <label className="form-label fw-semibold mb-0">
                    Search by ID:
                  </label>
                </div>
                <div className="col-md-4">
                  <input
                    type="text"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    placeholder="Enter recipe ID"
                    className="form-control"
                  />
                </div>
                <div className="col-auto">
                  <span className="badge bg-primary fs-6">
                    {filteredRecipes.length} recipe(s) found
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 hover-card">
              <div className="card-header bg-primary text-white">
                <h5 className="card-title mb-0 fw-bold">{recipe.nev}</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <span className="badge bg-success fs-6">{recipe.kateg}</span>
                </div>
                <p className="card-text text-muted">{recipe.leiras}</p>
              </div>
              <div className="card-footer bg-transparent border-top-0">
                <small className="text-muted">Recipe ID: {recipe.id}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center mt-5">
          <div className="alert alert-warning d-inline-block">
            <h5>✗ No recipes found</h5>
            <p className="mb-0">Try a different ID or clear the search.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recipes;
