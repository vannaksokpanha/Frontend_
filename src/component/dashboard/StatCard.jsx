import '../../styles/Cardd.css';
import React, { useState } from 'react';
import { AnimateSharedLayout } from 'framer-motion';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { UilTimes } from '@iconscout/react-unicons';
import Chart from 'react-apexcharts';

const StatCard = ({ props }) => {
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

function ExpandedCard({ param, setexpanded }) {
  const options = {
    chart: { type: 'area', height: 350, zoom: { enabled: true }, toolbar: { show: true } },
    title: { text: param.title },
    xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    stroke: { curve: 'smooth', width: 2 },
    fill: { gradient: { shadeIntensity: 1, opacityFrom: 1, opacityTo: 0.8 } },
  };
  return (
    <div
      className="ExpandedCard"
      style={{ background: param.color.background, boxShadow: param.color.boxShadow }}
    >
      <div style={{ alignSelf: 'flex-end', cursor: 'pointer', color: 'red' }}>
        <UilTimes onClick={setexpanded} />
        <span>{param.title}</span>
        <div className="Chart">
          <Chart options={options} series={param.series} type="area" height={160} />
        </div>
        <span>Last 24hours</span>
      </div>
    </div>
  );
}

export default StatCard;
