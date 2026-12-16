function MenuCard({ dish }) {
  return (
    <div className="col-md-4">
      <div className="dish h-100">
        <img src={dish.image} alt={dish.name} />
        <div className="p-3">
          <p className="category">{dish.category}</p>
          <div className="d-flex justify-content-between gap-2">
            <h3>{dish.name}</h3>
            <strong>€{dish.price}</strong>
          </div>
          <p>{dish.description}</p>
          <small>{dish.dietary_label}</small>
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
