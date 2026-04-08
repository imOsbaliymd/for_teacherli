import { Typography } from 'antd';
import MainLayout from '../../components/Layout/MainLayout';
import LessonList from '../../components/LessonList/LessonList';
import { lessons } from '../../data/lessons';

const { Title, Paragraph } = Typography;

export default function LessonListPage() {
  return (
    <MainLayout>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '64px 48px',
          textAlign: 'center',
        }}
      >
        <Title level={2} style={{ color: 'white', margin: 0 }}>
          📚 课程中心
        </Title>
        <Paragraph style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 16 }}>
          从Python基础到AI实战，循序渐进掌握人工智能
        </Paragraph>
      </div>

      {/* Lesson List */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
        <LessonList lessons={lessons} title="全部课程" />
      </div>
    </MainLayout>
  );
}
