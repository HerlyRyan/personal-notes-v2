import React from "react";
import SubmitButton from "../button/SubmitButton";
import { Link } from "react-router-dom";
import useInput from "../../hooks/useInput";
import { LocaleContext } from "../../contexts/LocaleContext";

function NoteForm(props) {
  const [title, onTitleChangeHandler] = useInput("");
  const [body, onBodyChangeHandler] = useInput("");
  const { locale } = React.useContext(LocaleContext);

  const onSubmitHandler = (event) => {
    event.preventDefault();
    props.submitHandler({ title, body });
  };

  return (
    <form onSubmit={onSubmitHandler} className="max-w-full">
      <div>
        <label htmlFor="title" className="p-1">
          Judul:
        </label>
        <input
          type="text"
          name="title"
          placeholder={
            locale === "id" ? "Isi judul..." : "Fill title..."
          }
          value={title}
          onChange={onTitleChangeHandler}
          className="border p-2 rounded w-full mb-2 switch-border"
        />
      </div>
      <div>
        <label htmlFor="body" className="p-1">
          Isi Catatan:
        </label>
        <textarea
          name="body"
          placeholder={
            locale === "id" ? "Isi catatan..." : "Fill note..."
          }
          value={body}
          onChange={onBodyChangeHandler}
          className="border p-2 rounded w-full mb-2 switch-border"
        />
      </div>
      <div className="w-full flex gap-2 justify-end">
        <button className="border-2 p-2 switch-border">
          <Link to={"/"}>
            {locale === "id" ? "Kembali" : "Back"}
          </Link>
        </button>
        <SubmitButton title={locale === "id" ? "Tambah" : "Add"} />
      </div>
    </form>
  );
}

export default NoteForm;
