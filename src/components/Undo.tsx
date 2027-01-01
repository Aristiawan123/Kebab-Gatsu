interface UndoProps {
  onUndo: () => void;
  disabled?: boolean;
}

function Undo({ onUndo, disabled }: UndoProps) {
  return (
    <button
      onClick={onUndo}
      disabled={disabled}
      className="px-4 bg-yellow-100 text-yellow-500 border-2 border-yellow-200 rounded-md font-semibold disabled:opacity-40"
    >
      Undo
    </button>
  );
}

export default Undo;
