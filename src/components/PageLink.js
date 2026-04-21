const PageLink = ({ link, itemClass }) => {
  return (
    <li key={link.div}>
      <a href={link.href} className={itemClass}>
        {link.text}
      </a>
    </li>
  );
};

export default PageLink;
