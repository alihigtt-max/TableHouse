function MenuCard(props) {
  return (
    <div className="col-md-4">
      <div className="dish h-100">
        <img src={props.dish.image} alt={props.dish.name} />
        <div className="p-3">
          <p className="category">{props.dish.category}</p>
          <div className="d-flex justify-content-between gap-2">
            <h3>{props.dish.name}</h3>
            <strong>€{props.dish.price}</strong>
          </div>
          <p>{props.dish.description}</p>
          <small>{props.dish.dietary_label}</small>
        </div>
      </div>
    </div>
  )
}

export default MenuCard
