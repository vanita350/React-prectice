import React, { useState } from "react";
import "./Card.css";

const Card = () => {
  const [cards, setCards] = useState([
    { id: 1, name: "John Doe", img: "https://picsum.photos/id/1011/300/400" },
    { id: 2, name: "Jane Smith", img: "https://picsum.photos/id/1012/300/400" },
    { id: 3, name: "Alex Johnson", img: "https://picsum.photos/id/1013/300/400" },
    { id: 4, name: "Emma Brown", img: "https://picsum.photos/id/1014/300/400" }
  ]);

  const [position, setPosition] = useState(0);
  const [lastRemoved, setLastRemoved] = useState(null);

  const handleSwipe = (dir) => {
    if (cards.length === 0) return;

    if (dir === "left") setPosition(-400);
    else setPosition(400);

    setTimeout(() => {
      const removed = cards[cards.length - 1];
      setLastRemoved(removed);
      setCards((prev) => prev.slice(0, -1));
      setPosition(0);
    }, 300);
  };

  const handleUndo = () => {
    if (lastRemoved) {
      setCards((prev) => [...prev, lastRemoved]);
      setLastRemoved(null);
    }
  };

  return (
    <div className="app">
      <h1 className="title">React Tinder Card</h1>

      <div className="card-stack">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className="card"
            style={{
              transform:
                index === cards.length - 1
                  ? `translateX(${position}px)`
                  : "none",
              zIndex: index
            }}
          >
            <img src={card.img} alt="profile" />
            <h3 className="name">{card.name}</h3>
          </div>
        ))}
      </div>

      <div className="buttons">
        <button onClick={() => handleSwipe("left")}>
          Swipe left!
        </button>

        <button onClick={handleUndo} disabled={!lastRemoved}>
          Undo swipe!
        </button>

        <button onClick={() => handleSwipe("right")}>
          Swipe right!
        </button>
      </div>
    </div>
  );
};

export default Card;