function SubmitButton(props) {
  return (
    <button
      type="submit"
      className="text-white text-xl p-2 switch-bg"
      title={props.title}
    >
      {props.title}
    </button>
  );
}

export default SubmitButton;
