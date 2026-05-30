export default function App() {
  const burgers = [
    { name: "Beef Burger", price: "4,000 RWF" },
    { name: "Cheese Burger", price: "4,500 RWF" },
    { name: "Double Burger", price: "7,000 RWF" },
    { name: "Chicken Burger", price: "5,000 RWF" },
    { name: "Chicken Cheese Burger", price: "6,000 RWF" },
  ];

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <span className="brand">Btaste</span>
          <h1 className="title">MENU</h1>
        </header>

        <div className="divider" />

        <section className="section">
          <div className="category-row">
            <span className="category-dot" />
            <h2 className="category-title">Burgers</h2>
            <div className="category-line" />
          </div>

          <ul className="item-list">
            {burgers.map((item, idx) => (
              <li key={item.name} className={`item-row${idx < burgers.length - 1 ? " bordered" : ""}`}>
                <span className="item-name">{item.name}</span>
                <span className="dots" aria-hidden="true" />
                <span className="item-price">{item.price}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="footer">
          <div className="footer-line" />
          <span className="footer-text">Btaste</span>
          <div className="footer-line" />
        </footer>
      </div>
    </div>
  );
}
