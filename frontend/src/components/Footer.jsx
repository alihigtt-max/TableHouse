function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between gap-2">
        <p className="mb-0 fw-bold">TableHouse Restaurant</p>
        <p className="mb-0">Fresh food. Good company.</p>
        <p className="mb-0">© {new Date().getFullYear()} TableHouse</p>
      </div>
    </footer>
  )
}

export default Footer
