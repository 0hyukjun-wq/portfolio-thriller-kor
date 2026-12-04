interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <main className="main-screen">
      <h1 className="main-title">
        두근두근 <br />
        알리바이 대작전
      </h1>
      <button type="button" className="start-button" onClick={onStart}>
        Start Game
      </button>
    </main>
  );
}
