import '../../styles/Cardd.css';
import { CardData } from './Data';
import Card from './Card';

const Cards = () => {
  return (
    <div className='Cards'>
      {CardData.map((card, index) => (
        <div className='parentContainer' key={index}>
          <Card props={card} />
        </div>
      ))}
    </div>
  );
};

export default Cards;
