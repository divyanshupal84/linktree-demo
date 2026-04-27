export const LinkButton = ({ title, url }) => {
  return (
    <a className="link-card" href={url}>
      {title}
    </a>
  );
};
