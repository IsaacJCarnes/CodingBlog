import { useContext } from "react";
import { useParams } from "react-router-dom";
import DocumentsContext from "../../context/DocumentsContext";
import "./DocumentView.css"

function DocumentView() {
  const { documentId } = useParams();
  const documentsContext = useContext(DocumentsContext);
  const documents = documentsContext?.documents ?? [];
  const document = documents.find((value) => value._id == documentId);
  //Function for creating structured content off string value
  function displayContent() {
    if (!document) {
      return <div>Document not found</div>;
    }
    var contentSections = document.content.split("\\");
    var nextClass = "";
    return contentSections.map((section, index) => {
      //Return nextClass element if available
      if(nextClass === "url"){
        const index = section.indexOf("~");
        const first = index === -1 ? section : section.slice(0, index);
        const second = index === -1 ? "" : section.slice(index + 1);
        return <a href={second}>{first}</a>
      }

      //Decide nextClass section
      if (section == "codeblock") {
        nextClass = "codeblock";
        return <></>;
      } else if(section == "url"){
        nextClass = "url"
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
