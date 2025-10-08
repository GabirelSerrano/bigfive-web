'use client';

import { ApexOptions } from 'apexcharts';
import { useTheme } from 'next-themes';
import dynamic from 'next/dynamic';
import { Card, CardBody, CardHeader } from '@nextui-org/card';
import { Chip } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface PersonalityResult {
  title: string;
  score: number;
  percentile?: number;
  description?: string;
  domain: string;
}

interface PersonalityChartProps {
  results: PersonalityResult[];
  max?: number;
  title?: string;
  showPercentiles?: boolean;
  chartType?: 'bar' | 'radar';
}

export const PersonalityChart = ({ 
  results, 
  max = 120, 
  title,
  showPercentiles = false,
  chartType = 'bar'
}: PersonalityChartProps) => {
  const { theme } = useTheme();
  const t = useTranslations('results');
  const apexChartTheme = theme === 'dark' ? 'dark' : 'light';

  // Color mapping for Big Five domains
  const domainColors: Record<string, string> = {
    'O': '#9353d3', // Openness - Purple
    'C': '#006FEE', // Conscientiousness - Blue
    'E': '#f31260', // Extraversion - Pink/Red
    'A': '#f5a524', // Agreeableness - Orange
    'N': '#17c964'  // Neuroticism - Green
  };

  const getScoreLevel = (score: number, max: number) => {
    const percentage = (score / max) * 100;
    if (percentage >= 80) return { level: 'high', color: 'success' };
    if (percentage >= 60) return { level: 'moderate-high', color: 'primary' };
    if (percentage >= 40) return { level: 'moderate', color: 'warning' };
    if (percentage >= 20) return { level: 'moderate-low', color: 'secondary' };
    return { level: 'low', color: 'danger' };
  };

  const barChartOptions: ApexOptions = {
    theme: {
      mode: apexChartTheme
    },
    legend: {
      show: false
    },
    chart: {
      toolbar: {
        show: false
      },
      fontFamily: 'Inter, sans-serif',
      background: 'transparent',
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350
        }
      }
    },
    yaxis: {
      max,
      labels: {
        style: {
          fontFamily: 'Inter, sans-serif'
        }
      }
    },
    xaxis: {
      categories: results.map((result) => result.title),
      labels: {
        style: {
          fontFamily: 'Inter, sans-serif'
        }
      }
    },
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 8,
        columnWidth: '60%'
      }
    },
    fill: {
      colors: results.map((result) => domainColors[result.domain] || '#9353d3')
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '12px',
        fontFamily: 'Inter, sans-serif',
        fontWeight: 'bold'
      }
    },
    tooltip: {
      theme: apexChartTheme,
      y: {
        formatter: (value: number) => `${value} / ${max}`
      }
    }
  };

  const radarChartOptions: ApexOptions = {
    theme: {
      mode: apexChartTheme
    },
    chart: {
      type: 'radar',
      fontFamily: 'Inter, sans-serif',
      background: 'transparent'
    },
    xaxis: {
      categories: results.map((result) => result.title)
    },
    yaxis: {
      max,
      tickAmount: 4
    },
    fill: {
      opacity: 0.2
    },
    stroke: {
      width: 2
    },
    markers: {
      size: 4
    },
    colors: ['#9353d3']
  };

  const series = [
    {
      name: t('score'),
      data: results.map((result) => result.score)
    }
  ];

  return (
    <Card className="w-full">
      {title && (
        <CardHeader>
          <h3 className="text-lg font-semibold">{title}</h3>
        </CardHeader>
      )}
      <CardBody>
        <div className="space-y-6">
          {/* Chart */}
          <div className="w-full">
            <ApexChart
              type={chartType}
              options={chartType === 'bar' ? barChartOptions : radarChartOptions}
              series={series}
              height={chartType === 'bar' ? 350 : 400}
              width="100%"
            />
          </div>

          {/* Score breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((result, index) => {
              const scoreInfo = getScoreLevel(result.score, max);
              const percentage = Math.round((result.score / max) * 100);
              
              return (
                <div 
                  key={index}
                  className="p-4 rounded-lg border border-default-200 bg-default-50/50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-sm">{result.title}</h4>
                    <Chip 
                      size="sm" 
                      color={scoreInfo.color as any}
                      variant="flat"
                    >
                      {percentage}%
                    </Chip>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-default-600">
                    <span>{result.score} / {max}</span>
                    {showPercentiles && result.percentile && (
                      <span>{result.percentile}th percentile</span>
                    )}
                  </div>
                  
                  {result.description && (
                    <p className="text-xs text-default-500 mt-2 line-clamp-2">
                      {result.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
