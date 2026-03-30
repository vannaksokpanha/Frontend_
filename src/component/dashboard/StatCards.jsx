import '../../styles/Cardd.css';
import StatCard from './StatCard';
import { CardData } from '../sidebar/Data';

const StatCards = () => {
  return (
    <div className='Cards'>
      {CardData.map((card, index) => (
        <div className='parentContainer' key={index}>
          <StatCard props={card} />
        </div>
      ))}
    </div>
  );
};

export default StatCards;
