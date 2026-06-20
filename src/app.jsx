import { useState } from "react";
import "./App.css";

const categories = [
  { id: 1, name: "BAKERY", image: "/images/bakery.jpg" },
  { id: 2, name: "B.B.Q", image: "/images/bbq.jpg" },
  { id: 3, name: "APPETIZERS", image: "/images/appetizers.jpg" },
  { id: 4, name: "SALADS", image: "/images/salads.jpg" },
  { id: 5, name: "FRESH JUICE", image: "/images/juice.jpg" },
  { id: 6, name: "SOFT DRINKS", image: "/images/drinks.jpg" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const isLoggedIn = false;

  const scrollToCategories = () => {
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site">
      <header className="navbar">
        <button className="iconButton menuButton" onClick={() => setMenuOpen(true)}>
          ☰
        </button>

        <div className="logoBox">
          <img className="logoImg" src="/images/logo.png" alt="Abu 3abdo logo" />
        </div>

        <button className="cartButton">
          🛒 <span>0</span>
        </button>
      </header>

      <aside className={`sideMenu ${menuOpen ? "open" : ""}`}>
        <button className="closeButton" onClick={() => setMenuOpen(false)}>
          ×
        </button>

        <div className="sideLogo">
          <img className="sideLogoImg" src="/images/logo.png" alt="Abu 3abdo logo" />
        </div>

        <div className="sideLinks">
          <button onClick={() => setMenuOpen(false)}>Home</button>
          <button onClick={() => { setMenuOpen(false); scrollToCategories(); }}>Menu</button>
          <button onClick={() => { setMenuOpen(false); setActiveModal("orders"); }}>My Orders</button>
          <button>Favorites</button>
          <button>Locate Us</button>
          <button onClick={() => { setMenuOpen(false); setActiveModal("profile"); }}>Profile</button>
        </div>
      </aside>

      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}

      <main>
        <section className="landingHero">
          <div className="landingContent">
            <span className="heroLabel">ABU 3ABDO DELIVERY</span>

            <h1>Fresh Lebanese food delivered to your door</h1>

            <p>
              Add your custom sentence here. This area can describe the restaurant,
              delivery service, daily offers, or anything important for customers.
            </p>

            <div className="heroActions">
              <button onClick={scrollToCategories}>Order Now</button>
              <button className="secondaryButton" onClick={scrollToCategories}>
                View Menu
              </button>
            </div>
          </div>

          <div className="categoryTicker">
            <div className="tickerTrack">
              {[...categories, ...categories].map((cat, index) => (
                <span key={`${cat.name}-${index}`}>{cat.name}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="searchSection">
          <div className="searchBox">
            <input type="text" placeholder="Search menu items..." />
            <button>🔍</button>
          </div>
        </section>

        <section className="categorySection" id="categories">
          <div className="sectionTitle">
            <h2>Menu Categories</h2>
            <p>Choose a category to start your order</p>
          </div>

          <div className="categoryGrid">
            {categories.map((category) => (
              <article className="categoryCard" key={category.id}>
                <div className="categoryImage">
                  <img src={category.image} alt={category.name} />
                </div>
                <h3>{category.name}</h3>
              </article>
            ))}
          </div>
        </section>
      </main>

      <nav className="bottomNav">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span>⌂</span>
          Home
        </button>

        <button onClick={scrollToCategories}>
          <span>☰</span>
          Menu
        </button>

        <button onClick={() => setActiveModal("orders")}>
          <span>▤</span>
          My Orders
        </button>

        <button onClick={() => setActiveModal("profile")}>
          <span>●</span>
          Profile
        </button>
      </nav>

      {activeModal && (
        <div className="authModal">
          <div className="authBox">
            <button className="authClose" onClick={() => setActiveModal(null)}>
              ×
            </button>

            <h2>{activeModal === "orders" ? "My Orders" : "Profile"}</h2>

            {!isLoggedIn && (
              <>
                <p>
                  Please log in or sign up to view your{" "}
                  {activeModal === "orders" ? "orders" : "profile"}.
                </p>

                <div className="authActions">
                  <button>Log In</button>
                  <button className="secondaryButton">Sign Up</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}