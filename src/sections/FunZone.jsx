import "../styles/funzone.css";
const games = [
  {
    id: 1,
    name: "Lucky Wheel",
    description: "Spin the wheel and discover your luck!",
    icon: "🎡",
    status: "Coming Soon",
  },
  {
    id: 2,
    name: "Memory Match",
    description: "Find matching pairs of magical cards.",
    icon: "🃏",
    status: "Coming Soon",
  },
  {
    id: 3,
    name: "Bubble Pop",
    description: "Pop colorful bubbles and earn points.",
    icon: "🫧",
    status: "Coming Soon",
  },
  {
    id: 4,
    name: "Catch the Stars",
    description: "Catch falling stars before they disappear!",
    icon: "⭐",
    status: "Coming Soon",
  },
  {
    id: 5,
    name: "Surprise Box",
    description: "Open mysterious boxes to reveal surprises.",
    icon: "🎁",
    status: "Coming Soon",
  },
];

function FunZone() {
  return (
    <main className="funzone-page">
      <section className="funzone-header">
        <p className="eyebrow">✦ Welcome to ✦</p>

        <h1>FUN ZONE</h1>

        <p>Play, explore, and discover a little magic!</p>
      </section>

      <section className="game-grid">
        {games.map((game) => (
          <article className="game-card" key={game.id}>
            <div className="game-icon">{game.icon}</div>

            <h2>{game.name}</h2>

            <p>{game.description}</p>

            <span className="game-status">{game.status}</span>
          </article>
        ))}
      </section>
    </main>
  );
}

export default FunZone;
