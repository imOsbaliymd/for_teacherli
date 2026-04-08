import { Layout } from 'antd';
import { HeartOutlined } from '@ant-design/icons';

const { Footer: AntFooter } = Layout;

export default function Footer() {
  return (
    <AntFooter
      style={{
        background: '#1e293b',
        color: '#94a3b8',
        padding: '48px 48px 24px',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48,
        }}
      >
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
              }}
            >
              🚀
            </div>
            <span style={{ fontSize: 20, fontWeight: 700, color: 'white' }}>小码AI</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.8 }}>
            让每个孩子都能玩转人工智能<br />
            专为10-14岁少儿设计的AI编程学习平台
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 style={{ color: 'white', fontSize: 16, marginBottom: 16 }}>课程中心</h4>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2.2 }}>
            <li>Python基础入门</li>
            <li>图像处理基础</li>
            <li>神经网络初探</li>
            <li>卷积神经网络</li>
            <li>人脸识别实战</li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'white', fontSize: 16, marginBottom: 16 }}>帮助支持</h4>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2.2 }}>
            <li>常见问题</li>
            <li>学习指南</li>
            <li>家长须知</li>
            <li>联系我们</li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'white', fontSize: 16, marginBottom: 16 }}>关注我们</h4>
          <p style={{ fontSize: 14, lineHeight: 1.8 }}>
            微信公众号：小码AI编程<br />
            客服电话：400-XXX-XXXX<br />
            工作时间：周一至周日 9:00-21:00
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          borderTop: '1px solid #334155',
          marginTop: 48,
          paddingTop: 24,
          textAlign: 'center',
          fontSize: 14,
        }}
      >
        <p>
          Made with <HeartOutlined style={{ color: '#ef4444' }} /> for young coders | © 2024 小码AI 版权所有
        </p>
      </div>
    </AntFooter>
  );
}
