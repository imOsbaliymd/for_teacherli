import { Row, Col, Typography } from 'antd';
import DemoCard from './DemoCard';
import type { Demo } from '../../types';

const { Title } = Typography;

interface DemoGalleryProps {
  demos: Demo[];
  title?: string;
}

export default function DemoGallery({ demos, title = '趣味案例' }: DemoGalleryProps) {
  return (
    <div style={{ padding: '48px 0' }}>
      <Title level={2} style={{ marginBottom: 32, textAlign: 'center' }}>
        {title}
      </Title>
      <Row gutter={[24, 24]}>
        {demos.map((demo) => (
          <Col key={demo.id} xs={24} sm={12} lg={6}>
            <DemoCard demo={demo} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
