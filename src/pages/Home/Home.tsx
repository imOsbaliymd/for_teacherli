import { useNavigate } from 'react-router-dom';
import { Button, Typography, Row, Col, Card, Space, Badge } from 'antd';
import {
  RocketOutlined,
  PlayCircleOutlined,
  BookOutlined,
  TrophyOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import MainLayout from '../../components/Layout/MainLayout';
import LessonList from '../../components/LessonList/LessonList';
import { lessons } from '../../data/lessons';

const { Title, Paragraph } = Typography;

export default function Home() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      {/* Hero Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '80px 48px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decorations */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -50,
            left: -50,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }}
        />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12}>
              <Space direction="vertical" size={24} style={{ width: '100%' }}>
                <div>
                  <Badge
                    count="新课上线"
                    style={{ backgroundColor: '#f59e0b', marginBottom: 16 }}
                  />
                  <Title
                    level={1}
                    style={{
                      color: 'white',
                      fontSize: 48,
                      margin: 0,
                      lineHeight: 1.2,
                    }}
                  >
                    <RocketOutlined style={{ marginRight: 16 }} />
                    小码AI
                    <br />
                    编程学院
                  </Title>
                </div>
                
                <Paragraph
                  style={{
                    color: 'rgba(255,255,255,0.9)',
                    fontSize: 20,
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  让每个孩子都能玩转人工智能
                  <br />
                  专为10-14岁少儿设计的AI编程学习平台
                </Paragraph>

                <Space size={16}>
                  <Button
                    type="primary"
                    size="large"
                    icon={<PlayCircleOutlined />}
                    onClick={() => navigate('/lesson/lesson-5')}
                    style={{
                      height: 56,
                      padding: '0 32px',
                      fontSize: 18,
                      borderRadius: 28,
                      background: '#10b981',
                      border: 'none',
                      boxShadow: '0 8px 20px rgba(16, 185, 129, 0.4)',
                    }}
                  >
                    免费试听课
                  </Button>
                  <Button
                    size="large"
                    icon={<BookOutlined />}
                    onClick={() => navigate('/lessons')}
                    style={{
                      height: 56,
                      padding: '0 32px',
                      fontSize: 18,
                      borderRadius: 28,
                      background: 'rgba(255,255,255,0.2)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      color: 'white',
                    }}
                  >
                    查看课程
                  </Button>
                </Space>

                {/* Stats */}
                <Row gutter={32} style={{ marginTop: 24 }}>
                  <Col>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 32, fontWeight: 700, color: 'white' }}>5+</div>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>精品课程</div>
                    </div>
                  </Col>
                  <Col>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 32, fontWeight: 700, color: 'white' }}>10+</div>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>趣味案例</div>
                    </div>
                  </Col>
                  <Col>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 32, fontWeight: 700, color: 'white' }}>1000+</div>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>学员选择</div>
                    </div>
                  </Col>
                </Row>
              </Space>
            </Col>

            <Col xs={24} lg={12}>
              <Card
                style={{
                  borderRadius: 24,
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  maxWidth: 500,
                  margin: '0 auto',
                }}
                styles={{ body: { padding: 32 } }}
              >
                {/* 头像 + 姓名 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
                  <div style={{
                    width: 90, height: 90, borderRadius: '50%', flexShrink: 0,
                    background: 'rgba(255,255,255,0.15)',
                    border: '2px solid rgba(255,255,255,0.4)',
                    overflow: 'hidden',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="90" height="90">
                      <circle cx="100" cy="100" r="100" fill="#f3e8ff"/>
                      <ellipse cx="100" cy="170" rx="62" ry="75" fill="#1a0a2e"/>
                      <rect x="84" y="148" width="32" height="28" rx="6" fill="#ffd6a5"/>
                      <circle cx="100" cy="108" r="52" fill="#ffd6a5"/>
                      <ellipse cx="48" cy="138" rx="22" ry="65" fill="#1a0a2e"/>
                      <ellipse cx="152" cy="138" rx="22" ry="65" fill="#1a0a2e"/>
                      <ellipse cx="100" cy="62" rx="52" ry="28" fill="#1a0a2e"/>
                      <path d="M 50 75 Q 100 48 150 75" fill="#1a0a2e"/>
                      <path d="M 58 72 Q 70 85 82 75" fill="#1a0a2e"/>
                      <path d="M 118 75 Q 130 85 142 72" fill="#1a0a2e"/>
                      <rect x="52" y="97" width="40" height="24" rx="9" fill="#1e293b"/>
                      <rect x="108" y="97" width="40" height="24" rx="9" fill="#1e293b"/>
                      <rect x="92" y="107" width="16" height="4" rx="2" fill="#1e293b"/>
                      <line x1="52" y1="109" x2="36" y2="106" stroke="#1e293b" strokeWidth="4" strokeLinecap="round"/>
                      <line x1="148" y1="109" x2="164" y2="106" stroke="#1e293b" strokeWidth="4" strokeLinecap="round"/>
                      <ellipse cx="64" cy="104" rx="8" ry="5" fill="white" opacity="0.2"/>
                      <ellipse cx="120" cy="104" rx="8" ry="5" fill="white" opacity="0.2"/>
                      <path d="M 83 138 Q 100 152 117 138" stroke="#e07070" strokeWidth="3" fill="none" strokeLinecap="round"/>
                      <path d="M 83 138 Q 100 144 117 138" fill="#f4a0a0" opacity="0.6"/>
                      <circle cx="72" cy="128" r="11" fill="#ffb3c1" opacity="0.45"/>
                      <circle cx="128" cy="128" r="11" fill="#ffb3c1" opacity="0.45"/>
                      <ellipse cx="48" cy="108" rx="8" ry="10" fill="#ffd6a5"/>
                      <ellipse cx="152" cy="108" rx="8" ry="10" fill="#ffd6a5"/>
                    </svg>
                  </div>
                  <div>
                    <Title level={4} style={{ color: 'white', margin: 0 }}>晨老师</Title>
                    <p style={{ color: 'rgba(255,255,255,0.75)', margin: '4px 0 0', fontSize: 13 }}>
                      AI 编程启蒙导师
                    </p>
                  </div>
                </div>

                {/* 经历列表 */}
                <Space direction="vertical" size={10} style={{ width: '100%' }}>
                  {[
                    { icon: '🎓', text: '宁夏大学 · 人工智能硕士' },
                    { icon: '🎓', text: '澳门大学 · 人工智能博士' },
                    { icon: '🏫', text: '佛山教育局 · AI夏令营导师' },
                    { icon: '🏫', text: '广州市教育局 · AI夏令营导师' },
                    { icon: '👩‍🏫', text: '广州市某大学 · 计算机系老师' },
                  ].map((item) => (
                    <div key={item.text} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: 10, padding: '8px 14px',
                    }}>
                      <span style={{ fontSize: 18 }}>{item.icon}</span>
                      <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13 }}>{item.text}</span>
                    </div>
                  ))}
                </Space>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      {/* Lessons Section */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
        <LessonList lessons={lessons} />
      </div>

      {/* Video Playback Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          padding: '48px',
          margin: '48px 0',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <Title level={2} style={{ color: 'white', margin: 0 }}>
            <VideoCameraOutlined style={{ marginRight: 12 }} />
            错过直播？没关系！
          </Title>
          <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, marginTop: 16 }}>
            试听课完整回放已上线，随时随地复习巩固
          </Paragraph>
          <Button
            type="primary"
            size="large"
            icon={<PlayCircleOutlined />}
            onClick={() => navigate('/video/lesson-5')}
            style={{
              marginTop: 24,
              height: 48,
              padding: '0 32px',
              borderRadius: 24,
              background: 'white',
              color: '#f5576c',
              border: 'none',
              fontWeight: 600,
            }}
          >
            观看回放
          </Button>
        </div>
      </div>


      {/* CTA Section */}
      <div style={{ background: '#1e293b', padding: '80px 48px', marginTop: 48 }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <TrophyOutlined style={{ fontSize: 64, color: '#fbbf24', marginBottom: 24 }} />
          <Title level={2} style={{ color: 'white', margin: 0 }}>
            准备好开始了吗？
          </Title>
          <Paragraph style={{ color: '#94a3b8', fontSize: 18, marginTop: 16 }}>
            加入小码AI，和 thousands of 小朋友一起探索人工智能的奥秘
          </Paragraph>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate('/lesson/lesson-5')}
            style={{
              marginTop: 32,
              height: 56,
              padding: '0 48px',
              fontSize: 18,
              borderRadius: 28,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
            }}
          >
            立即免费试听
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
