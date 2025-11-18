import { FiDelete } from "react-icons/fi";

function DeleteButton({ id, onDelete }) {
  return (
    <button
      type="button"
      className="text-white text-2xl hover:text-red-700 hover:scale-110"
      onClick={() => onDelete(id)}
      title="Hapus"
    >
      <FiDelete />
    </button>
  );
}

export default DeleteButton;
