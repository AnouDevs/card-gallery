type Item = {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
};

type CardProps = {
  item: Item;
};

function Card({ item }: CardProps) {
  return (
    <div className="card">
      <img src={item.image} alt={item.name} />
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <span>${item.price.toFixed(2)}</span>
    </div>
  );
}

export default Card;
