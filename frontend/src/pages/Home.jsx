import MenuCard from '../components/MenuCard'

function Home() {
  const dishes = [
    {
      id: 1,
      name: 'Grilled Chicken',
      category: 'Main course',
      description: 'Grilled chicken served with rice and seasonal vegetables.',
      price: '16.50',
      dietary_label: 'Contains meat',
    },
    {
      id: 2,
      name: 'Garden Salad',
      category: 'Starter',
      description: 'Fresh greens, tomatoes and cucumber with lemon dressing.',
      price: '8.50',
      dietary_label: 'Vegan',
    },
    {
      id: 3,
      name: 'Chocolate Cake',
      category: 'Dessert',
      description: 'Chocolate cake served with a scoop of vanilla ice cream.',
      price: '6.50',
      dietary_label: 'Vegetarian',
    },
  ]

  return (
    <div className="container py-5">
      <h1>Welcome to TableHouse</h1>
      <p>Enjoy freshly prepared meals in the city centre.</p>
      <p>Open daily from 12:00 to 22:00 at 12 Garden Street.</p>
      <h2 className="mt-5 mb-3">Our dishes</h2>
      <div className="row g-3">
        {dishes.map((dish) => (
          <MenuCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  )
}

export default Home
