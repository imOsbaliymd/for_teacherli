import { Row, Col, Typography } from 'antd';
import LessonCard from './LessonCard';
import type { Lesson } from '../../types';

const { Title } = Typography;

interface LessonListProps {
  lessons: Lesson[];
  title?: string;
}

export default function LessonList({ lessons, title = '课程学习' }: LessonListProps) {
  return (
    <div style={{ padding: '48px 0' }}>
      <Title level={2} style={{ marginBottom: 32, textAlign: 'center' }}>
        {title}
      </Title>
      <Row gutter={[24, 24]}>
        {lessons.map((lesson) => (
          <Col key={lesson.id} xs={24} sm={12} lg={8}>
            <LessonCard lesson={lesson} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
