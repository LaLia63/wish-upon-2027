import "../styles/wish-stars.css";

function WishStars({ wishes, pendingWish, onWishAnimationComplete }) {
  const handleAnimationEnd = () => {
    if (!pendingWish) return;

    onWishAnimationComplete(pendingWish);
  };

  return (
    <div className="wish-stars-layer">
      {wishes.map((wish) => (
        <span
          key={wish.id}
          className="wish-star permanent-wish-star"
          style={{
            left: `${wish.x}%`,
            top: `${wish.y}%`,
          }}
          title={wish.text}
          aria-label={`Your wish: ${wish.text}`}
        />
      ))}

      {pendingWish && (
        <span
          key={pendingWish.id}
          className="wish-star flying-wish-star"
          style={{
            "--target-x": `${pendingWish.x}%`,
            "--target-y": `${pendingWish.y}%`,
          }}
          onAnimationEnd={handleAnimationEnd}
          aria-hidden="true"
        ></span>
      )}
    </div>
  );
}

export default WishStars;
