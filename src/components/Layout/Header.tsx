import { Link, useLocation } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { HomeOutlined, BookOutlined, PlayCircleOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';

const { Header: AntHeader } = Layout;

const items: MenuProps['items'] = [
  {
    key: '/',
    icon: <HomeOutlined />,
    label: <Link to="/">首页</Link>,
  },
  {
    key: '/lessons',
    icon: <BookOutlined />,
    label: <Link to="/lessons">课程中心</Link>,
  },
  {
    key: '/demos',
    icon: <PlayCircleOutlined />,
    label: <Link to="/demos">案例广场</Link>,
  },
];

export default function Header() {
  const location = useLocation();
  const currentKey = location.pathname === '/' ? '/' : 
    location.pathname.startsWith('/lesson') ? '/lessons' :
    location.pathname.startsWith('/demo') ? '/demos' : location.pathname;

  return (
    <AntHeader
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '0 48px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
          }}
        >
          🚀
        </div>
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: 'white',
            letterSpacing: 1,
          }}
        >
          小码AI
        </span>
      </Link>

      {/* Navigation */}
      <Menu
        mode="horizontal"
        selectedKeys={[currentKey]}
        items={items}
        style={{
          flex: 1,
          justifyContent: 'center',
          background: 'transparent',
          borderBottom: 'none',
          minWidth: 400,
        }}
        theme="dark"
      />

      <div style={{ width: 100 }} />
    </AntHeader>
  );
}
