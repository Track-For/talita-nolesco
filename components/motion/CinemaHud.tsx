export function CinemaHud() {
  return (
    <>
      <div className="film-texture" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true">
        <span data-cinema-progress-fill />
      </div>
    </>
  );
}
