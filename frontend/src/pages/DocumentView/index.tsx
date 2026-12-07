import { useContext } from "react";
import { useParams } from "react-router-dom";
import { DocumentsContext } from "../../context/AppProvider";
import "./DocumentView.css"

function DocumentView() {
  const { documentId } = useParams();
  const documentsContext = useContext(DocumentsContext);
  const documents = documentsContext?.documents ?? [];
  const document = documents.find((value) => value._id == documentId);
  function displayContent() {
    if (!document) {
      return <div>Document not found</div>;
    }
    var contentSections = document.content.split("\\");
    var nextClass = "";
    return contentSections.map((section, index) => {
      if (section == "codeblock") {
        nextClass = "codeblock";
        return <></>;
      }
      const divClass = nextClass;
      nextClass = "";
      return <div className={"document " + divClass} key={`section${index}`}>{section}</div>;
    });
  }
  return (
    <>
      <h3>{document && document.name}</h3>
      <div className="post-content">{displayContent()}</div>
    </>
  );
}

export default DocumentView;
