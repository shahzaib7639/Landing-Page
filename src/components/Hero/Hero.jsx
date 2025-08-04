import './Hero.css';
import arrow_icon from '../../assets/arrow_btn.png';
import play_icon from '../../assets/play_icon.png';
import pause_icon from '../../assets/pause_icon.png';

const Hero = ({ heroData, setHeroCount, heroCount, setPlayStatus, playStatus }) => {
  return (
    <div className='hero'>
      {/* Hero Text */}
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>

      {/* Explore Arrow */}
      <div 
        className="hero-explore"
        onClick={() => setHeroCount((prev) => (prev + 1) % 3)} // Cycle through slides
        style={{ cursor: 'pointer' }} // Optional for better UX
      >
        <p>Explore the features</p>
        <img src={arrow_icon} alt="Explore Arrow" />
      </div>

      {/* Dots and Play/Pause */}
      <div className="hero-dot-play">
        <ul className="hero-dots">
          <li 
            onClick={() => setHeroCount(0)} 
            className={heroCount === 0 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li 
            onClick={() => setHeroCount(1)} 
            className={heroCount === 1 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li 
            onClick={() => setHeroCount(2)} 
            className={heroCount === 2 ? "hero-dot orange" : "hero-dot"}
          ></li>
        </ul>

        {/* Play/Pause Button */}
        <div className="hero-play">
          <img 
            onClick={() => setPlayStatus(!playStatus)} 
            src={playStatus ? pause_icon : play_icon} 
            alt={playStatus ? "Pause" : "Play"} 
            style={{ cursor: 'pointer' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
