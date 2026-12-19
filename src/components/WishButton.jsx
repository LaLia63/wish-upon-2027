function WishButton({ onClick }) {
  return (
    <button
      type="button"
      className="wish-button"
      onClick={onClick}
      aria-label="Make a Wish"
    >
      <span className="wish-button-text">Make a Wish</span>
    </button>
  );
}

export default WishButton;
