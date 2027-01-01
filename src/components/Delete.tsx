interface DeleteProps {
  onReset: () => void;
  disabled?: boolean;
}

function Delete({ onReset, disabled }: DeleteProps) {
  return (
    <button
      onClick={onReset}
      disabled={disabled}
      className="px-4 bg-red-100 text-red-500 border-2 border-red-200 rounded-md font-semibold disabled:opacity-40"
    >
      Reset
    </button>
  );
}

export default Delete;
