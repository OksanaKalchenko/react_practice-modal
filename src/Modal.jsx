import "./Modal.css";

function Modal({ title, children }) {
  return (
    <div className="modal">
      <div className="modal__content">
        <h2 className="modal__content-title">{title}</h2>
        <div className="modal__content-body">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
