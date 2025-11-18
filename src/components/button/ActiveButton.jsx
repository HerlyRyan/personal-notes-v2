import { FiCheckSquare } from "react-icons/fi";

function ActiveButton({ id, onActive }) {
  return (
    <button
      type="button"
      className="text-white text-2xl hover:text-green-700 hover:scale-110"
      onClick={() => {
        onActive(id);
      }}
      title="Aktifkan"
    >
      <FiCheckSquare />
    </button>
  );
}

export default ActiveButton;
