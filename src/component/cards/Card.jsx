import '../../styles/Cardd.css';
import React, { useState } from 'react';
import { AnimateSharedLayout } from 'framer-motion';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { UilTimes } from '@iconscout/react-unicons';
import Chart from 'react-apexcharts';

const Card = ({ props }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <AnimateSharedLayout>
      {expanded ? (
        <ExpandedCard param={props} setexpanded={() => setExpanded(false)} />
      ) : (
        <CompactCard param={props} setexpanded={() => setExpanded(true)} />
      )}
    </AnimateSharedLayout>
  );
};

/* ── Compact ── */
function CompactCard({ param, setexpanded }) {
  const Png = param.png;

  return (
    <div
      className="CompactCard"
      style={{ background: param.color.background, boxShadow: param.color.boxShadow }}
      onClick={setexpanded}
    >
      <div className="Progressbarr">
        <CircularProgressbar value={param.barValue} text={`${param.barValue}%`} />
        <span>{param.title}</span>
      </div>

      <div className="detail">
        <Png />
        <span>{param.barValue}%</span>
        <span>Last 24hours</span>
      </div>
    </div>
  );
}

/* ── Expanded ── */
function ExpandedCard({ param, setexpanded }) {
  const options = {
    chart: {
      type: 'area',
      height: 350,
      zoom: { enabled: true },   
      toolbar: { show: true },   
    },
    title: { text: '' },      
    xaxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.2,
      },
    },
  };

  return (
    <div
      className="ExpandedCard"
      style={{ background: param.color.background, boxShadow: param.color.boxShadow }}
    >
      {/* CLOSE BUTTON */}
      <div
        style={{
          alignSelf: 'flex-end',
          cursor: 'pointer',
          color: 'white',
        }}
      >
        <UilTimes onClick={setexpanded} />
      </div>

      <div>
        <span>{param.title}</span>
      </div>

      <div className="Chart">
        <Chart options={options} series={param.series} type="area" height="100%" />
      </div>

      <div>
        <span>Last 24hours</span>
      </div>
    </div>
  );
}

export default Card;
