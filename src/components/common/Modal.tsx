type ModalProps = {
  children: React.ReactNode;
};

function Modal({ children }: ModalProps) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "30px",
        borderRadius: "16px",
        width: "500px",
        margin: "40px auto",
        boxShadow: "0 8px 24px rgba(0,0,0,.15)",
      }}
    >
      {children}
    </div>
  );
}

export default Modal;