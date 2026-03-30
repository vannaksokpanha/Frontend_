import './OrderTimeline.css';

const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];

const OrderTimeline = ({ status }) => {
  const currentIndex = STATUS_STEPS.indexOf(status?.toLowerCase());
  
  return (
    <div className="order-timeline">
      {STATUS_STEPS.map((step, index) => (
        <div 
          key={step} 
          className={`timeline-step ${index <= currentIndex ? 'completed' : ''} ${status?.toLowerCase() === step ? 'active' : ''}`}
        >
          <div className="timeline-dot"></div>
          <div className="timeline-label">{step}</div>
        </div>
      ))}
    </div>
  );
};

export default OrderTimeline;