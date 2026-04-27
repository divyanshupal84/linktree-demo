export const Button = ({ title, onClick }) => {
  return (
    <button className="add-button" onClick={onClick}>
      {title}
    </button>
  );
};
