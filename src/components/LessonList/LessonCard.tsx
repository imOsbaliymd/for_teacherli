import { Card, Tag, Button, Modal } from 'antd';
import { LockOutlined, PlayCircleOutlined, UnlockOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Lesson } from '../../types';

interface LessonCardProps {
  lesson: Lesson;
}

export default function LessonCard({ lesson }: LessonCardProps) {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    if (lesson.status === 'locked') {
      setIsModalOpen(true);
    } else if (lesson.status === 'trial') {
      navigate(`/lesson/${lesson.id}`);
    }
  };

  const getStatusConfig = () => {
    switch (lesson.status) {
      case 'trial':
        return {
          tag: <Tag color="success">免费试听</Tag>,
          icon: <PlayCircleOutlined style={{ fontSize: 48, color: '#10b981' }} />,
          buttonText: '开始学习',
          buttonType: 'primary' as const,
          overlay: false,
        };
      case 'locked':
        return {
          tag: <Tag icon={<LockOutlined />}>未解锁</Tag>,
          icon: <LockOutlined style={{ fontSize: 48, color: '#94a3b8' }} />,
          buttonText: '点击解锁',
          buttonType: 'default' as const,
          overlay: true,
        };
      case 'unlocked':
        return {
          tag: <Tag color="processing">已解锁</Tag>,
          icon: <UnlockOutlined style={{ fontSize: 48, color: '#3b82f6' }} />,
          buttonText: '继续学习',
          buttonType: 'primary' as const,
          overlay: false,
        };
      default:
        return {
          tag: null,
          icon: null,
          buttonText: '',
          buttonType: 'default' as const,
          overlay: false,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <>
      <Card
        hoverable={!config.overlay}
        onClick={handleClick}
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          position: 'relative',
          cursor: config.overlay ? 'not-allowed' : 'pointer',
          opacity: config.overlay ? 0.8 : 1,
          transition: 'all 0.3s ease',
        }}
        bodyStyle={{ padding: 24 }}
      >
        {/* Locked Overlay */}
        {config.overlay && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(248, 250, 252, 0.9)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              borderRadius: 16,
            }}
          >
            {config.icon}
            <div style={{ marginTop: 12, color: '#64748b', fontWeight: 600 }}>
              课程未解锁
            </div>
          </div>
        )}

        {/* Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1e293b' }}>
                {lesson.title}
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: '#64748b' }}>
                {lesson.subtitle}
              </p>
            </div>
            {config.tag}
          </div>

          <p style={{ margin: 0, fontSize: 14, color: '#64748b', lineHeight: 1.6 }}>
            {lesson.description}
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <span style={{ fontSize: 13, color: '#94a3b8' }}>
              ⏱️ {lesson.duration}
            </span>
            <Button
              type={config.buttonType}
              size="small"
              icon={lesson.status === 'locked' ? <LockOutlined /> : <PlayCircleOutlined />}
              style={
                lesson.status === 'trial'
                  ? {
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      border: 'none',
                    }
                  : undefined
              }
            >
              {config.buttonText}
            </Button>
          </div>
        </div>
      </Card>

      {/* Locked Modal */}
      <Modal
        title="🔒 课程未解锁"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalOpen(false)}>
            稍后再说
          </Button>,
          <Button
            key="unlock"
            type="primary"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            了解课程套餐
          </Button>,
        ]}
        centered
      >
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}
          >
            <LockOutlined style={{ fontSize: 40, color: '#94a3b8' }} />
          </div>
          <h3 style={{ margin: '0 0 12px', color: '#1e293b' }}>
            {lesson.title}：{lesson.subtitle}
          </h3>
          <p style={{ color: '#64748b', margin: 0 }}>
            请开通课程后继续学习
          </p>
          <p style={{ color: '#94a3b8', fontSize: 13, marginTop: 12 }}>
            开通后可解锁全部5节课程 + 专属答疑服务
          </p>
        </div>
      </Modal>
    </>
  );
}
