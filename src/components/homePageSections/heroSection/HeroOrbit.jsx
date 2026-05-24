import hero1 from "../../../assets/images/hero1.avif";
import hero2 from "../../../assets/images/hero2.avif";
import hero3 from "../../../assets/images/hero3.avif";
import hero4 from "../../../assets/images/hero4.jpg";
import hero5 from "../../../assets/images/hero5.jpg";
import hero6 from "../../../assets/images/hero6.avif";
import hero7 from "../../../assets/images/hero7.jpg";

export default function HeroOrbit() {
  return (
    <div className="hero-orbit-root">
      <div className="container">
        <div className="item">
          <img className="object-cover" src={hero1} />
        </div>
        <div className="item">
          <img className="object-cover" src={hero2} />
        </div>
        <div className="item">
          <img className="object-cover" src={hero3} />
        </div>
        <div className="item">
          <img className="object-cover" src={hero4} />
        </div>
        <div className="item">
          <img className="object-cover" src={hero5} />
        </div>
        <div className="item">
          <img className="object-cover" src={hero6} />
        </div>
        <div className="item">
          <img className="object-cover" src={hero7} />
        </div>
      </div>
    </div>
  );
}