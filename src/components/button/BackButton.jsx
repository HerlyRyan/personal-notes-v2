import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";

function BackButton(props) {
  return (
    <button
      type="button"
      className="text-white text-2xl hover:text-gray-600 hover:scale-110"
      title="Kembali"
    >
      <Link to={props.link}>
        <FiArrowLeft />
      </Link>
    </button>
  );
}

export default BackButton;
