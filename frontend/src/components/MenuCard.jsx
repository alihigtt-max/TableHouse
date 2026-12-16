function MenuCard(props) {
  return (
    <div className="col-md-4">
      <div className="card h-100">
        <div className="card-body">
          <h3 className="h5">{props.dish.name}</h3>
          <p className="text-success">{props.dish.category}</p>
          <p>{props.dish.description}</p>
          <p className="text-secondary">{props.dish.dietary_label}</p>
          <strong>€{props.dish.price}</strong>
        </div>
      </div>
    </div>
  )
}

export default MenuCard
