import { useParams, useNavigate } from 'react-router-dom';
import { Button, Typography, Space } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import MainLayout from '../../components/Layout/MainLayout';
import FaceDetectionDemo from '../../components/DemoGallery/demos/FaceDetectionDemo';
import EmotionDemo from '../../components/DemoGallery/demos/EmotionDemo';
import HandwritingDemo from '../../components/DemoGallery/demos/HandwritingDemo';
import StyleTransferDemo from '../../components/DemoGallery/demos/StyleTransferDemo';

const { Title } = Typography;

const DEMO_CONFIG: Record<string, { title: string; subtitle: string; emoji: string; color: string; component: React.FC }> = {
  'demo-1': {
    title: '人脸识别小侦探',
    subtitle: '上传照片，AI 帮你找出所有人脸！',
    emoji: '🔍',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    component: FaceDetectionDemo,
  },
  'demo-2': {
    title: '表情大师',
    subtitle: '让 AI 看看你现在什么心情',
    emoji: '😊',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    component: EmotionDemo,
  },
  'demo-3': {
    title: '手写数字识别',
    subtitle: '写一个数字，看 AI 能不能认出来',
    emoji: '✏️',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    component: HandwritingDemo,
  },
  'demo-4': {
    title: '艺术风格迁移',
    subtitle: '把你的照片变成艺术画',
    emoji: '🎨',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    component: StyleTransferDemo,
  },
};

export default function DemoRunnerPage() {
  const { demoId } = useParams<{ demoId: string }>();
  const navigate = useNavigate();

  const config = demoId ? DEMO_CONFIG[demoId] : null;

  if (!config) {
    return (
      <MainLayout>
        <div style={{ padding: 48, textAlign: 'center' }}>
          <Title level={3}>案例不存在</Title>
          <Button type="primary" onClick={() => navigate('/demos')}>返回案例广场</Button>
        </div>
      </MainLayout>
    );
  }

  const DemoComponent = config.component;

  return (
    <MainLayout>
      {/* 顶部横幅 */}
      <div style={{ background: config.color, padding: '24px 48px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <Button
            type="link"
            icon={<LeftOutlined />}
            onClick={() => navigate('/demos')}
            style={{ color: 'rgba(255,255,255,0.8)', padding: 0, marginBottom: 12 }}
          >
            返回案例广场
          </Button>
          <Space align="center" size={16}>
            <span style={{ fontSize: 48 }}>{config.emoji}</span>
            <div>
              <Title level={3} style={{ color: 'white', margin: 0 }}>{config.title}</Title>
              <p style={{ color: 'rgba(255,255,255,0.85)', margin: 0, fontSize: 16, marginTop: 4 }}>
                {config.subtitle}
              </p>
            </div>
          </Space>
        </div>
      </div>

      {/* 案例内容 */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px' }}>
        <DemoComponent />
      </div>
    </MainLayout>
  );
}
