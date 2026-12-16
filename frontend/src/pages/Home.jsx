import { Link } from 'react-router-dom'
import MenuCard from '../components/MenuCard'

function Home() {
  const dishes = [
    {
      id: 1,
      name: 'Grilled Chicken',
      category: 'Main course',
      description: 'Grilled chicken served with rice and seasonal vegetables.',
      price: 16.5,
      dietary_label: 'Contains meat',
    },
    {
      id: 2,
      name: 'Garden Salad',
      category: 'Starter',
      description: 'Fresh greens, tomatoes and cucumber with lemon dressing.',
      price: 8.5,
      dietary_label: 'Vegan',
    },
    {
      id: 3,
      name: 'Chocolate Cake',
      category: 'Dessert',
      description: 'Chocolate cake served with a scoop of vanilla ice cream.',
      price: 6.5,
      dietary_label: 'Vegetarian',
    },
  ]

  return (
    <>
      <section className="bg-dark text-white py-5">
        <div className="container py-md-4">
          <p className="text-uppercase text-white-50">Welcome to TableHouse</p>
          <h1 className="display-4 fw-bold">Good food brings us together.</h1>
          <p className="lead mt-3 mb-4">Enjoy freshly prepared dishes and a warm welcome at our table.</p>
          <div className="d-flex flex-wrap gap-3">
            <a className="btn btn-success btn-lg" href="#dishes">Explore our dishes</a>
            <Link className="btn btn-outline-light btn-lg" to="/login">Guest login</Link>
          </div>
        </div>
      </section>

      <section className="container py-5" aria-label="Restaurant information">
        <div className="row g-4">
          <div className="col-md-4">
            <h2 className="h5">Made with care</h2>
            <p className="text-secondary mb-0">Simple recipes, fresh ingredients and something for everyone.</p>
          </div>
          <div className="col-md-4">
            <h2 className="h5">Opening hours</h2>
            <p className="text-secondary mb-0">Monday – Sunday<br />12:00 – 22:00</p>
          </div>
          <div className="col-md-4">
            <h2 className="h5">Find us</h2>
            <p className="text-secondary mb-0">12 Garden Street, City Centre<br />TableHouse Restaurant</p>
          </div>
        </div>
      </section>

      <section className="container pb-4" id="dishes">
        <h2 className="fw-bold">A taste of our menu</h2>
        <p className="text-secondary mb-4">A few favourites from our kitchen.</p>
        <div className="row g-4">
          {dishes.map((dish) => <MenuCard key={dish.id} dish={dish} />)}
        </div>
      </section>
    </>
  )
}

export default Home
