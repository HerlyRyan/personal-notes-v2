import { FiArchive } from "react-icons/fi";

function ArchiveButton({ id, onArchive }) {
  return (
    <button
      type="button"
      className="text-white text-2xl hover:text-yellow-700 hover:scale-110"
      title="Arsipkan"
      onClick={() => {
        onArchive(id);
      }}
    >
      <FiArchive />
    </button>
  );
}

export default ArchiveButton;
