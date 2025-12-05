
import './Cnc.css'
const Cnc =() =>
{
    return(
        <>
        <div className="cnc-section">

      {/* SECTION HEADER */}
      <h2 className="main-title">CNC Products & Delivery</h2>
      <p className="subtitle">
        High-precision CNC components with fast & safe delivery.
      </p>

      {/* PRODUCT CARDS */}
      <div className="cnc-cards">

        <div className="cnc-card">
          <div className="icon">⚙️</div>
          <h3>Precision CNC Parts</h3>
          <p>Accurate machined metal components with micron-level finishing.</p>
        </div>

        <div className="cnc-card">
          <div className="icon">🔩</div>
          <h3>Custom Milling</h3>
          <p>Advanced CNC milling for complex industrial components.</p>
        </div>

        <div className="cnc-card">
          <div className="icon">🛠️</div>
          <h3>Lathe Components</h3>
          <p>High-durability CNC-turned parts for heavy machinery.</p>
        </div>

      </div>

      {/* DELIVERY ANIMATION */}
      <h2 className="main-title delivery-title">Fast Delivery Process</h2>

      <div className="delivery-track">
        <div className="delivery-line"></div>

        <div className="delivery-step">
          <div className="step-icon">📦</div>
          <p>Packing</p>
        </div>

        <div className="delivery-step">
          <div className="step-icon">🚚</div>
          <p>Shipping</p>
        </div>

        <div className="delivery-step">
          <div className="step-icon">🏠</div>
          <p>Delivered</p>
        </div>

        <div className="truck">🚛</div>
      </div>

    </div>
        </>
    )
}
export default Cnc