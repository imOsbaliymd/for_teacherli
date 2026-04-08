import { Typography, Row, Col, Card, Button, Space, Tag } from 'antd';
import {
  PlayCircleOutlined,
  ExperimentOutlined,
  RobotOutlined,
  EyeOutlined,
  SmileOutlined,
  EditOutlined,
  PictureOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../components/Layout/MainLayout';
import { demos } from '../../data/lessons';

const { Title, Paragraph, Text } = Typography;

const demoDetails = [
  {
    id: 'demo-1',
    icon: <EyeOutlined style={{ fontSize: 48 }} />,
    fullDescription: '使用先进的深度学习模型，自动检测图片中的所有人脸位置。支持多张人脸同时检测，并显示置信度分数。',
    features: ['多人脸检测', '置信度显示', '实时预览'],
  },
  {
    id: 'demo-2',
    icon: <SmileOutlined style={{ fontSize: 48 }} />,
    fullDescription: '通过分析面部表情特征，识别出开心、惊讶、生气、悲伤等多种表情。了解AI如何"看懂"情绪。',
    features: ['7种表情识别', '实时分析', '情绪可视化'],
  },
  {
    id: 'demo-3',
    icon: <EditOutlined style={{ fontSize: 48 }} />,
    fullDescription: '在画布上手写数字0-9，AI会实时识别你写的数字。体验经典的MNIST手写数字识别模型。',
    features: ['手写识别', '实时预测', '置信度展示'],
  },
  {
    id: 'demo-4',
    icon: <PictureOutlined style={{ fontSize: 48 }} />,
    fullDescription: '将普通照片转换成艺术风格，如梵高油画、素描、卡通等风格。了解神经风格迁移技术。',
    features: ['多种艺术风格', '实时转换', '高清输出'],
  },
];

export default function DemoPage() {
  const navigate = useNavigate();
  return (
    <MainLayout>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          padding: '64px 48px',
          textAlign: 'center',
        }}
      >
        <ExperimentOutlined style={{ fontSize: 64, color: 'white', marginBottom: 16 }} />
        <Title level={2} style={{ color: 'white', margin: 0 }}>
          🎮 趣味案例广场
        </Title>
        <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, marginTop: 16 }}>
          动手体验AI的神奇能力，激发你的创造力
        </Paragraph>
      </div>

      {/* Demo Grid */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px' }}>
        <Row gutter={[32, 32]}>
          {demos.map((demo) => {
            const detail = demoDetails.find((d) => d.id === demo.id);
            return (
              <Col key={demo.id} xs={24} lg={12}>
                <Card
                  hoverable
                  style={{
                    borderRadius: 20,
                    overflow: 'hidden',
                    height: '100%',
                  }}
                  bodyStyle={{ padding: 32 }}
                >
                  <Row gutter={24}>
                    <Col span={8}>
                      <div
                        style={{
                          width: '100%',
                          aspectRatio: '1',
                          borderRadius: 16,
                          background: demo.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                        }}
                      >
                        {detail?.icon || demo.icon}
                      </div>
                    </Col>
                    <Col span={16}>
                      <Space direction="vertical" size={12} style={{ width: '100%' }}>
                        <div>
                          <Title level={4} style={{ margin: 0 }}>
                            {demo.title}
                          </Title>
                          <Paragraph
                            type="secondary"
                            style={{ margin: '8px 0 0', fontSize: 14 }}
                          >
                            {demo.description}
                          </Paragraph>
                        </div>

                        {detail?.features && (
                          <Space wrap>
                            {detail.features.map((feature, idx) => (
                              <Tag key={idx} color="blue">
                                {feature}
                              </Tag>
                            ))}
                          </Space>
                        )}

                        <Button
                          type="primary"
                          icon={<PlayCircleOutlined />}
                          size="large"
                          onClick={() => navigate(`/demo/${demo.id}`)}
                          style={{
                            marginTop: 8,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            border: 'none',
                            borderRadius: 20,
                          }}
                        >
                          立即体验
                        </Button>
                      </Space>
                    </Col>
                  </Row>

                  {detail?.fullDescription && (
                    <div
                      style={{
                        marginTop: 24,
                        padding: 16,
                        background: '#f8fafc',
                        borderRadius: 12,
                      }}
                    >
                      <RobotOutlined style={{ color: '#6366f1', marginRight: 8 }} />
                      <Text type="secondary">{detail.fullDescription}</Text>
                    </div>
                  )}
                </Card>
              </Col>
            );
          })}
        </Row>

        {/* Coming Soon */}
        <Card
          style={{
            marginTop: 48,
            borderRadius: 20,
            textAlign: 'center',
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            border: '2px dashed #cbd5e1',
          }}
          bodyStyle={{ padding: 48 }}
        >
          <Title level={4} style={{ color: '#64748b', margin: 0 }}>
            🚀 更多案例正在开发中...
          </Title>
          <Paragraph style={{ color: '#94a3b8', marginTop: 12 }}>
            敬请期待语音识别、图像生成、智能聊天机器人等精彩案例
          </Paragraph>
        </Card>
      </div>
    </MainLayout>
  );
}
