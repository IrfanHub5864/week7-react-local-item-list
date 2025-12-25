import ListItem from './ListItem';

function ItemList({ items }) {
  return (
    <div className="item-list">
      {items.length === 0 ? (
        <p>No items found</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <ListItem key={index} name={item} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default ItemList;
