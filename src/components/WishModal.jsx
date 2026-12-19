import { useEffect, useState } from "react";
import { X, Send, Heart } from "lucide-react";
import "../styles/wish-modal.css";

function WishModal({ isOpen, onClose, onSubmit }) {
  const [wish, setWish] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    setWish("");
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedWish = wish.trim();

    if (!trimmedWish) return;

    onSubmit(trimmedWish);
    setWish("");
  };

  if (!isOpen) return null;

  return (
    <div className="wish-modal-overlay" onClick={handleClose}>
      <div
        className="wish-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wish-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="wish-modal-close"
          onClick={handleClose}
          aria-label="Close wish modal"
        >
          <X size={19} />
        </button>

        <div className="wish-modal-decoration">
          <Heart size={25} />
        </div>

        <p className="wish-modal-eyebrow">✦ A LITTLE MOMENT OF MAGIC ✦</p>

        <h2 id="wish-modal-title">
          A Wish for <span>2027</span>
        </h2>

        <p className="wish-modal-description">
          Every new year begins with a little hope. What's something your heart
          wishes for?
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="wish-input" className="wish-input-label">
            YOUR WISH
          </label>

          <textarea
            id="wish-input"
            className="wish-input"
            placeholder="Write your wish here..."
            value={wish}
            onChange={(event) => setWish(event.target.value)}
            maxLength={250}
            rows={4}
            autoFocus
          />

          <div className="wish-modal-bottom">
            <span className="wish-character-count">{wish.length}/250</span>

            <button
              type="submit"
              className="wish-submit-button"
              disabled={!wish.trim()}
            >
              <span>Send My Wish</span>
              <Send size={16} />
            </button>
          </div>
        </form>

        <p className="wish-modal-footer">A little wish, just for you ♡</p>
      </div>
    </div>
  );
}

export default WishModal;
