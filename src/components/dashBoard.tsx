import React, { useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

// Register Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface CardProps {
  title: string
  value: string
  change?: string
  color?: string
}

const StatCard: React.FC<CardProps> = ({ title, value, change, color }) => (
  <div className='bg-[#111111] p-5 rounded-2xl shadow flex flex-col justify-between'>
    <div className='flex justify-between items-center'>
      <h3 className='text-gray-400 text-sm'>{title}</h3>
      {change && (
        <span className={`${color} text-xs font-semibold`}>{change}</span>
      )}
    </div>
    <p className='text-2xl font-bold text-white'>{value}</p>
  </div>
)

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'Daily' | 'Weekly' | 'Monthly' | 'Yearly'
  >('Daily')

  // Different datasets
  const datasets: Record<string, number[]> = {
    Daily: [6000, 5000, 7000, 9000, 6500, 4000, 4500, 4800, 5300, 7000, 8000],
    Weekly: [3000, 4000, 3500, 5000, 4500, 6000, 7000],
    Monthly: [
      10000, 12000, 9000, 15000, 14000, 17000, 20000, 22000, 21000, 24000,
      26000, 28000,
    ],
    Yearly: [
      120000, 140000, 160000, 155000, 180000, 200000, 220000, 210000, 230000,
      250000, 270000, 300000,
    ],
  }

  const labels: Record<string, string[]> = {
    Daily: [
      '12AM',
      '01AM',
      '02AM',
      '03AM',
      '04AM',
      '05AM',
      '06AM',
      '07AM',
      '08AM',
      '09AM',
      '10AM',
    ],
    Weekly: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    Monthly: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    Yearly: [
      '2015',
      '2016',
      '2017',
      '2018',
      '2019',
      '2020',
      '2021',
      '2022',
      '2023',
      '2024',
      '2025',
      '2026',
    ],
  }

  // Chart Data
  const data = {
    labels: labels[activeTab],
    datasets: [
      {
        label: 'Spending',
        data: datasets[activeTab],
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.2)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#22c55e',
        pointRadius: 5,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#9CA3AF' }, grid: { color: '#1F2937' } },
      y: { ticks: { color: '#9CA3AF' }, grid: { color: '#1F2937' } },
    },
  }

  return (
    <div className='min-h-screen bg-black text-white p-4 md:p-8 lg:px-12'>
      {/* Top Section */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6'>
        <StatCard
          title='Total Profit'
          value='$350.240'
          change='+18.23'
          color='text-green-400'
        />
        <StatCard
          title='Total Revenue'
          value='$400.690'
          change='+28.35'
          color='text-red-400'
        />
        <StatCard
          title='Product Sold'
          value='$200.000'
          change='+28.35'
          color='text-blue-400'
        />
      </div>

      {/* Middle Section */}
      <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
        {/* Left Side */}
        <div className='bg-[#111111] p-6 rounded-2xl flex flex-col gap-4'>
          <h3 className='text-lg font-semibold'>Total Balance</h3>
          <p className='text-3xl font-bold'>$350.0</p>
          <button className='bg-white text-black font-medium px-4 py-2 rounded-lg'>
            Transfer
          </button>
          <div className='mt-4'>
            <p className='text-gray-400'>Total Income</p>
            <p className='font-semibold'>$320.0</p>
          </div>
          <div>
            <p className='text-gray-400'>Total Expense</p>
            <p className='font-semibold'>$220.0</p>
          </div>
        </div>

        <div className='bg-[#111111] p-6 rounded-2xl lg:col-span-2'>
          <div className='flex justify-between items-center mb-4'>
            <h3 className='font-semibold'>Spend Overview</h3>
            <div className='flex gap-4 text-sm text-gray-400'>
              {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map(
                (tab) => (
                  <span
                    key={tab}
                    className={`cursor-pointer ${
                      activeTab === tab
                        ? 'text-white font-semibold'
                        : 'hover:text-white'
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </span>
                )
              )}
            </div>
          </div>
          <Line data={data} options={options} />
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-span-1 gap-6'>
          {[
            'Employee',
            'Independent Contractor',
            'Contracted Employee',
            'Stakeholders',
          ].map((role, index) => (
            <div key={index} className='bg-[#111111] p-6 rounded-2xl'>
              <h4 className='text-gray-400 mb-2'>{role}</h4>
              <div className='h-3 bg-gray-800 rounded-full'>
                <div className='h-3 bg-green-400 rounded-full w-2/3'></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard