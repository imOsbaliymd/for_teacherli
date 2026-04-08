import { Card } from 'antd';
import type { Demo } from '../../types';

interface DemoCardProps {
  demo: Demo;
}

export default function DemoCard({ demo }: DemoCardProps) {
  return (
    <Card
      hoverable
      style={{
        borderRadius: 16,
        overflow: 'hidden',
        transition: 'all 0.3s ease',
      }}
      bodyStyle={{ padding: 0 }}
    >
      {/* Icon Area */}
      <div
        style={{
          height: 140,
          background: demo.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 64,
        }}
      >
        {demo.icon}
      </div>

      {/* Content */}
      <div style={{ padding: 20 }}>
        <h3
          style={{
            margin: '0 0 8px',
            fontSize: 18,
            fontWeight: 700,
            color: '#1e293b',
          }}
        >
          {demo.title}
        </h3>
        <p
          style={{
            margin: 0,
            fontSize: 14,
            color: '#64748b',
            lineHeight: 1.6,
          }}
        >
          {demo.description}
        </p>
      </div>
    </Card>
  );
}
