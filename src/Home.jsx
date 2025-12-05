import About from "./About";
import Information from "./Information";
import Cnc from "./Cnc"
const Home = () => {
  return (
    <>
      <div id="carouselExampleIndicators" className="carousel slide">

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></button>
        </div>

        <div className="carousel-inner">

          <div className="carousel-item active">
            <img src="/img/344981f4-49c1-4381-b8c1-c5bbb384057c.jpg" className="d-block w-100" alt="Slide 1" />
          </div>

          <div className="carousel-item">
            <img src="/img/careers-mechanical-engineering.webp" className="d-block w-100" alt="Slide 2" />
          </div>

          <div className="carousel-item">
            <img src="/img/cn1.jpg" className="d-block w-100" alt="Slide 3" />
          </div>

        </div>
      </div>
      

      {/* about-tab */}
   
<About/>
<Information/>
<Cnc />


     
     

    </>
  )
};

export default Home;
