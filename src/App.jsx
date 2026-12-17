
import "./App.css";

function App() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>🍔 FoodPulse</h2>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          <a className="active">📊 Overview</a>
          <a>🍽️ Restaurants</a>
          <a>👥 Customers</a>
          <a>🚴 Delivery</a>
          <a>📈 Analytics</a>
        </nav>

        <div className="sidebar-bottom">
          <p>⚙️ Settings</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's your business performance.</p>
          </div>

          <div className="profile">
            <span>Admin</span>
            <span className="avatar">A</span>
          </div>
        </header>

        {/* KPI Cards */}
        <section className="stats">

          <div className="stat-card">
            <p>Total Orders</p>
            <h2>12,450</h2>
            <span className="growth">↑ 12.5% this month</span>
          </div>

          <div className="stat-card">
            <p>Total Revenue</p>
            <h2>₹8,45,000</h2>
            <span className="growth">↑ 8.2% this month</span>
          </div>

          <div className="stat-card">
            <p>Avg Delivery Time</p>
            <h2>32 min</h2>
            <span className="growth">↓ 4.5% this month</span>
          </div>

          <div className="stat-card">
            <p>Customer Rating</p>
            <h2>4.5 / 5</h2>
            <span className="growth">↑ 2.1% this month</span>
          </div>

        </section>

        {/* Analytics Section */}
        <section className="content-grid">

          <div className="panel">
            <h2>Business Performance</h2>
            <p>Overview of your food delivery business.</p>

            <div className="chart-placeholder">
              <div className="bar" style={{height:"45%"}}></div>
              <div className="bar" style={{height:"65%"}}></div>
              <div className="bar" style={{height:"55%"}}></div>
              <div className="bar" style={{height:"85%"}}></div>
              <div className="bar" style={{height:"70%"}}></div>
              <div className="bar" style={{height:"95%"}}></div>
            </div>

            <div className="months">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>

          <div className="panel">
            <h2>Quick Insights</h2>

            <div className="insight">
              <span>🏆</span>
              <div>
                <h3>Top Restaurant</h3>
                <p>Pizza House</p>
              </div>
            </div>

            <div className="insight">
              <span>🚀</span>
              <div>
                <h3>Fastest Delivery</h3>
                <p>18 Minutes</p>
              </div>
            </div>

            <div className="insight">
              <span>⭐</span>
              <div>
                <h3>Best Rating</h3>
                <p>4.9 / 5</p>
              </div>
            </div>
          </div>

        </section>

        {/* Recent Orders */}
        <section className="panel orders">
          <h2>Recent Orders</h2>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Restaurant</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>#ORD101</td>
                <td>Pizza House</td>
                <td>₹450</td>
                <td><span className="status delivered">Delivered</span></td>
              </tr>

              <tr>
                <td>#ORD102</td>
                <td>Burger Point</td>
                <td>₹320</td>
                <td><span className="status pending">Pending</span></td>
              </tr>

              <tr>
                <td>#ORD103</td>
                <td>Food Corner</td>
                <td>₹550</td>
                <td><span className="status delivered">Delivered</span></td>
              </tr>
            </tbody>
          </table>
        </section>

      </main>
    </div>
  );
}

export default App;
