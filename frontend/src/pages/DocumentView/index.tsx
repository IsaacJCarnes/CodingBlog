import { useParams } from "react-router-dom";
import { useDocuments } from "../../context/DocumentsContext";
import FavoriteButton from "../../components/FavoriteButton";
import "./DocumentView.css"

function DocumentView() {
  const { documentId } = useParams();
  const { documents } = useDocuments();
  const document = documents.find((value) => value._id == documentId);
  //Function for creating structured content off string value
  function displayContent() {
    if (!document) {
      return <div>Document not found</div>;
    }
    var contentSections = document.content.split("\\");
    var nextClass = "";
    return contentSections.map((section, index) => {
      section = section.trim()
      if(section === "br"){
        return <br key={`section${index}`}/>
      }
      //Return nextClass element if available
      if(nextClass === "url"){
        const splitAt = section.indexOf("~");
        const first = splitAt === -1 ? section : section.slice(0, splitAt);
        const second = splitAt === -1 ? "" : section.slice(splitAt + 1);
        nextClass = "";
        return <a key={`section${index}`} href={second}>{first}</a>
      } else if(nextClass === "heading"){
        nextClass = "";
        return <h3 key={`section${index}`}>{section}</h3>
      }

      //Decide nextClass section
      if (["codeblock", "url", "heading"].includes(section)) {
        nextClass = section
        return null;
      }
      const divClass = nextClass;
      nextClass = "";
      return <div className={"document " + divClass} key={`section${index}`}>{section}</div>;
    });
  }
  return (
    <div className="page">
      <div className="document-header">
        <h2>{document && document.name}</h2>
        {document && <FavoriteButton documentId={document._id} />}
      </div>
      {displayContent()}
    </div>
  );
}

export default DocumentView;
