const ErrorMessage = ({ message }: { message: string }) => {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#fff1f0",
        border: "1px solid #ffa39e",
        borderRadius: "8px",
        color: "#cf1322",
        textAlign: "center",
        margin: "20px 0",
      }}
    >
      <p style={{ margin: 0, fontWeight: "bold" }}>Ошибка</p>
      <p style={{ margin: "5px 0 0" }}>{message}</p>
    </div>
  );
};

export default ErrorMessage;
