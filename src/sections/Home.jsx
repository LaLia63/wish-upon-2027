import { useEffect, useState } from "react";
import "../styles/home.css";
import "../styles/fireworks.css";
import "../styles/wish-button.css";
import sakuraBranch from "../assets/images/cherry-blossom-tree.png";
import Fireworks from "../components/Fireworks";
import MusicPlayer from "../components/MusicPlayer";
import WishButton from "../components/WishButton";
import WishModal from "../components/WishModal";
import WishStars from "../components/WishStars";

function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [shootingStar, setShootingStar] = useState(null);

  const [isWishModalOpen, setIsWishModalOpen] = useState(false);

  const [wishes, setWishes] = useState(() => {
    try {
      const savedWishes = localStorage.getItem("new-year-2027-wishes");
      return savedWishes ? JSON.parse(savedWishes) : [];
    } catch (error) {
      console.error("Could not load saved wishes:", error);
      return [];
    }
  });

  const [pendingWish, setPendingWish] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      const newYear = new Date(2027, 0, 1, 0, 0, 0);
      const now = new Date();

      const difference = Math.max(0, newYear.getTime() - now.getTime());

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setShootingStar({
        id: Date.now(),
        top: Math.random() * 65 + 5,
        left: Math.random() * 70 + 30,
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const handleWishSubmit = (wishText) => {
    const newWish = {
      id: `${Date.now()}-${Math.random()}`,
      text: wishText,
      x: Math.random() * 80 + 10,
      y: Math.random() * 12 + 5,
    };

    setPendingWish(newWish);
    setIsWishModalOpen(false);
  };

  const handleWishAnimationComplete = (completedWish) => {
    setWishes((previousWishes) => {
      if (previousWishes.some((wish) => wish.id === completedWish.id)) {
        return previousWishes;
      }

      const updatedWishes = [...previousWishes, completedWish];

      try {
        localStorage.setItem(
          "new-year-2027-wishes",
          JSON.stringify(updatedWishes),
        );
      } catch (error) {
        console.error("Could not save wish:", error);
      }

      return updatedWishes;
    });

    setPendingWish(null);
  };

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-overlay"></div>

        <Fireworks />
        <MusicPlayer />

        {shootingStar && (
          <div
            key={shootingStar.id}
            className="shooting-star"
            style={{
              top: `${shootingStar.top}%`,
              left: `${shootingStar.left}%`,
            }}
            aria-hidden="true"
            onAnimationEnd={() => setShootingStar(null)}
          />
        )}

        <div className="sakura-decoration">
          <img
            src={sakuraBranch}
            alt=""
            aria-hidden="true"
            className="sakura-branch sakura-branch-one"
          />

          <img
            src={sakuraBranch}
            alt=""
            aria-hidden="true"
            className="sakura-branch sakura-branch-two"
          />
        </div>

        <WishStars
          wishes={wishes}
          pendingWish={pendingWish}
          onWishAnimationComplete={handleWishAnimationComplete}
        />

        <div className="hero-content">
          <p className="hero-eyebrow">✦ The Countdown to a Brand-New Year ✦</p>

          <h1 className="hero-title">
            Happy New Year
            <span>2027</span>
          </h1>

          <p className="hero-description">
            A little more laughter, a few new dreams, and so many moments
            waiting to happen.
          </p>

          <div className="countdown">
            {countdownItems.map((item) => (
              <div className="countdown-item" key={item.label}>
                <span className="countdown-value">
                  {String(item.value).padStart(2, "0")}
                </span>

                <span className="countdown-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="wish-action">
          <WishButton onClick={() => setIsWishModalOpen(true)} />
        </div>

        <WishModal
          isOpen={isWishModalOpen}
          onClose={() => setIsWishModalOpen(false)}
          onSubmit={handleWishSubmit}
        />
      </section>
    </main>
  );
}

export default Home;
