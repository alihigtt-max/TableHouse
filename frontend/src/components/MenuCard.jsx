function MenuCard({ dish }) {
  return (
    <div className="col-12 col-md-6 col-lg-4">
      <article className="card h-100 border-0 shadow-sm">
        <div className="card-body p-4">
          <p className="text-success fw-semibold mb-2">{dish.category}</p>
          <h3 className="h5 card-title">{dish.name}</h3>
          <p className="card-text text-secondary">{dish.description}</p>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span className="badge text-bg-light border">{dish.dietary_label}</span>
            <span className="fw-bold">€{dish.price.toFixed(2)}</span>
          </div>
        </div>
      </article>
    </div>
  )
}

export default MenuCard
