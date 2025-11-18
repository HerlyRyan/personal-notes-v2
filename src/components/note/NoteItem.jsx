// import parser from 'html-react-parser';
import { Link } from "react-router-dom";
import { showFormattedDate } from "../../utils";
import ActiveButton from "../button/ActiveButton";
import ArchiveButton from "../button/ArchiveButton";
import DeleteButton from "../button/DeleteButton";

function NoteItem({
  id,
  title,
  body,
  createdAt,
  archived,
  onDelete,
  onArchive,
  onActive,
}) {
  return (
    <div className="w-full h-full flex flex-col border switch-border">
      <div className="p-3 switch-bg">
        <h4 className="text-white border-b-2">
          <Link to={`/notes/${id}`}>{title}</Link>
        </h4>
        <p className="text-white text-sm">{showFormattedDate(createdAt)}</p>
      </div>
      <div className="w-full h-full p-3">
        <p className="line-clamp-3">{body}</p>
      </div>
      <div className="p-3 flex flex-row justify-end gap-2 switch-bg">
        <DeleteButton id={id} onDelete={onDelete} />
        {archived ? (
          <ActiveButton id={id} onActive={onActive} />
        ) : (
          <ArchiveButton id={id} onArchive={onArchive} />
        )}
      </div>
    </div>
  );
}

export default NoteItem;
