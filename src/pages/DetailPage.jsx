import { archiveNote, deleteNote, getNote, unarchiveNote } from "../utils/api";
import { showFormattedDate } from "../utils";
import ActiveButton from "../components/button/ActiveButton";
import ArchiveButton from "../components/button/ArchiveButton";
import DeleteButton from "../components/button/DeleteButton";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/button/BackButton";
import React from "react";
import Loading from "../components/Loading";

function DetailPage() {
  const { id } = useParams();
  const [note, setNote] = React.useState();
  const [loading, setLoading] = React.useState(true);

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function onGetNote(id) {
    const { error, data } = await getNote(id);

    if (!error) {
      setNote(data);
    }

    await sleep(800)

    setLoading(false);
  }

  React.useEffect(() => {
    onGetNote(id);
  }, [id]);

  const navigate = useNavigate();

  async function onDeleteHandler(id) {
    await deleteNote(id);
    navigate(-1);
  }

  async function onArchiveHandler(id) {
    await archiveNote(id);
    navigate(-1);
  }

  async function onActiveHandler(id) {
    await unarchiveNote(id);
    navigate(-1);
  }

  return (
    <>
      {loading ? (
        <Loading/>
      ) : (
        <div className="w-full h-full p-3 flex flex-col">
          <div className="p-3 switch-bg">
            <h4 className="text-white border-b-2">{note.title}</h4>
            <p className="text-white text-sm">
              {showFormattedDate(note.createdAt)}
            </p>
          </div>
          <div className="w-full h-full p-3">
            <p className="line-clamp-3">{note.body}</p>
          </div>
          <div className="switch-bg p-3 flex flex-row justify-between">
            <div className="flex flex-row">
              <BackButton link={note.archived ? "/archive" : "/"} />
            </div>
            <div className="flex flex-row gap-3">
              <DeleteButton id={note.id} onDelete={onDeleteHandler} />
              {note.archived ? (
                <ActiveButton id={note.id} onActive={onActiveHandler} />
              ) : (
                <ArchiveButton id={note.id} onArchive={onArchiveHandler} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DetailPage;
