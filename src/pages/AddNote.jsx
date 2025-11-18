import { useNavigate } from "react-router-dom";
import NoteForm from "../components/form/NoteForm";
import HeaderInput from "../components/form/HeaderInput";
import { addNote } from "../utils/api";
import React from "react";
import { LocaleContext } from "../contexts/LocaleContext";

function AddNote() {
  const navigate = useNavigate();
  const { locale } = React.useContext(LocaleContext);

  async function onAddHandler(note) {
    const { error } = await addNote(note);
    if (!error) {
      navigate("/");
    }
  }

  return (
    <div className="flex items-center justify-center">
      <HeaderInput
        title={locale === "id" ? "Buat Catatan" : "Create Note"}
        children={<NoteForm submitHandler={onAddHandler} edit={false} />}
      />
    </div>
  );
}

export default AddNote;
