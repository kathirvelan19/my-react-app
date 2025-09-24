import React from 'react';

interface LineChartProps {
  data: Array<{ [key: string]: string | number }>;
  xKey: string;
  yKeys: string[];
  colors: string[];
  width?: number;
  height?: number;
}

export const LineChart: React.FC<LineChartProps> = ({ 
  data, 
  xKey, 
  yKeys, 
  colors, 
  width = 600, 
  height = 300 
}) => {
  const margin = { top: 20, right: 30, bottom: 40, left: 60 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  // Get all values for scaling
  const allValues = data.flatMap(d => yKeys.map(key => Number(d[key])));
  const maxValue = Math.max(...allValues);
  const minValue = Math.min(...allValues);
  const valueRange = maxValue - minValue;

  const xScale = (index: number) => (index * chartWidth) / (data.length - 1);
  const yScale = (value: number) => chartHeight - ((value - minValue) / valueRange) * chartHeight;

  const createPath = (yKey: string) => {
    return data
      .map((d, i) => {
        const x = xScale(i);
        const y = yScale(Number(d[yKey]));
        return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
      })
      .join(' ');
  };

  return (
    <div className="bg-white rounded-lg p-4">
      <svg width={width} height={height} className="overflow-visible">
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map(ratio => {
            const y = chartHeight * ratio;
            const value = maxValue - (valueRange * ratio);
            return (
              <g key={ratio}>
                <line
                  x1={0}
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="#f3f4f6"
                  strokeWidth="1"
                />
                <text
                  x={-10}
                  y={y}
                  dy="0.35em"
                  textAnchor="end"
                  className="text-xs fill-gray-500"
                >
                  {Math.round(value)}
                </text>
              </g>
            );
          })}

          {/* Lines */}
          {yKeys.map((yKey, index) => (
            <path
              key={yKey}
              d={createPath(yKey)}
              stroke={colors[index]}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Data points */}
          {yKeys.map((yKey, keyIndex) =>
            data.map((d, i) => (
              <circle
                key={`${yKey}-${i}`}
                cx={xScale(i)}
                cy={yScale(Number(d[yKey]))}
                r="4"
                fill={colors[keyIndex]}
                className="hover:r-6 transition-all duration-200"
              />
            ))
          )}

          {/* X-axis labels */}
          {data.map((d, i) => (
            <text
              key={i}
              x={xScale(i)}
              y={chartHeight + 25}
              textAnchor="middle"
              className="text-xs fill-gray-500"
            >
              {String(d[xKey]).split(' ')[0]}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
};

interface BarChartProps {
  data: Array<{ [key: string]: string | number }>;
  xKey: string;
  yKey: string;
  color: string;
  width?: number;
  height?: number;
}

export const BarChart: React.FC<BarChartProps> = ({ 
  data, 
  xKey, 
  yKey, 
  color, 
  width = 600, 
  height = 300 
}) => {
  const margin = { top: 20, right: 30, bottom: 60, left: 60 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  const maxValue = Math.max(...data.map(d => Number(d[yKey])));
  const barWidth = chartWidth / data.length - 10;

  const xScale = (index: number) => (index * chartWidth) / data.length + barWidth / 2;
  const yScale = (value: number) => chartHeight - (value / maxValue) * chartHeight;
  const barHeight = (value: number) => (value / maxValue) * chartHeight;

  return (
    <div className="bg-white rounded-lg p-4">
      <svg width={width} height={height} className="overflow-visible">
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map(ratio => {
            const y = chartHeight * ratio;
            const value = maxValue - (maxValue * ratio);
            return (
              <g key={ratio}>
                <line
                  x1={0}
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="#f3f4f6"
                  strokeWidth="1"
                />
                <text
                  x={-10}
                  y={y}
                  dy="0.35em"
                  textAnchor="end"
                  className="text-xs fill-gray-500"
                >
                  {Math.round(value)}
                </text>
              </g>
            );
          })}

          {/* Bars */}
          {data.map((d, i) => {
            const value = Number(d[yKey]);
            return (
              <rect
                key={i}
                x={xScale(i) - barWidth / 2}
                y={yScale(value)}
                width={barWidth}
                height={barHeight(value)}
                fill={color}
                className="hover:opacity-80 transition-opacity duration-200"
              />
            );
          })}

          {/* X-axis labels */}
          {data.map((d, i) => (
            <text
              key={i}
              x={xScale(i)}
              y={chartHeight + 20}
              textAnchor="middle"
              className="text-xs fill-gray-500"
              transform={`rotate(-45, ${xScale(i)}, ${chartHeight + 20})`}
            >
              {String(d[xKey])}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
};

interface PieChartProps {
  data: Array<{ name: string; value: number; color: string }>;
  width?: number;
  height?: number;
}

export const PieChart: React.FC<PieChartProps> = ({ data, width = 400, height = 400 }) => {
  const radius = Math.min(width, height) / 2 - 40;
  const centerX = width / 2;
  const centerY = height / 2;

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -Math.PI / 2; // Start from top

  const slices = data.map(item => {
    const sliceAngle = (item.value / total) * 2 * Math.PI;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    
    const x1 = centerX + radius * Math.cos(startAngle);
    const y1 = centerY + radius * Math.sin(startAngle);
    const x2 = centerX + radius * Math.cos(endAngle);
    const y2 = centerY + radius * Math.sin(endAngle);
    
    const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;
    
    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z'
    ].join(' ');
    
    // Label position
    const labelAngle = startAngle + sliceAngle / 2;
    const labelRadius = radius * 0.7;
    const labelX = centerX + labelRadius * Math.cos(labelAngle);
    const labelY = centerY + labelRadius * Math.sin(labelAngle);
    
    currentAngle += sliceAngle;
    
    return {
      ...item,
      pathData,
      labelX,
      labelY,
      percentage: Math.round((item.value / total) * 100)
    };
  });

  return (
    <div className="bg-white rounded-lg p-4">
      <svg width={width} height={height}>
        {slices.map((slice, index) => (
          <g key={index}>
            <path
              d={slice.pathData}
              fill={slice.color}
              className="hover:opacity-80 transition-opacity duration-200"
            />
            <text
              x={slice.labelX}
              y={slice.labelY}
              textAnchor="middle"
              dy="0.35em"
              className="text-xs font-medium fill-white"
            >
              {slice.percentage}%
            </text>
          </g>
        ))}
        
        {/* Legend */}
        <g transform={`translate(${width - 150}, 20)`}>
          {data.map((item, index) => (
            <g key={index} transform={`translate(0, ${index * 25})`}>
              <rect width="12" height="12" fill={item.color} />
              <text x="18" y="9" className="text-sm fill-gray-700">
                {item.name}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};