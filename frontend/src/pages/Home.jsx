import MenuCard from "../components/MenuCard";

function Home() {
  const dishes = [
    {
      id: 1,
      image: "/chicken.jpg",
      name: "Grilled Chicken",
      category: "Main course",
      description: "Grilled chicken served with rice and seasonal vegetables.",
      price: "16.50",
      dietary_label: "Contains meat",
    },
    {
      id: 2,
      image: "/salad.jpg",
      name: "Garden Salad",
      category: "Starter",
      description: "Fresh greens, tomatoes and cucumber with lemon dressing.",
      price: "8.50",
      dietary_label: "Vegan",
    },
    {
      id: 3,
      image: "/cake.jpg",
      name: "Chocolate Cake",
      category: "Dessert",
      description: "Chocolate cake served with a scoop of vanilla ice cream.",
      price: "6.50",
      dietary_label: "Vegetarian",
    },
  ];

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Welcome to<br />TableHouse</h1>
          <p>Freshly prepared dishes in the heart of the city.</p>
          <div className="details">Daily 12:00 – 22:00 <span>•</span> 12 Garden Street</div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="mb-4">Our dishes</h2>
        <div className="row g-4">
          {dishes.map((dish) => (
            <MenuCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
