function HeaderInput(props) {
  return (
    <div className="w-full max-w-md m-4 flex flex-col gap-2 border switch-border">
      <div className="w-full p-3 switch-bg">
        <h4 className="text-center text-white">{props.title}</h4>
      </div>
      <div className="w-full p-4">{props.children}</div>
    </div>
  );
}

export default HeaderInput;
