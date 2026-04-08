import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import Home from './pages/Home/Home';
import LessonPage from './pages/Lesson/LessonPage';
import LessonListPage from './pages/Lesson/LessonListPage';
import DemoPage from './pages/Demo/DemoPage';
import DemoRunnerPage from './pages/Demo/DemoRunnerPage';
import VideoPage from './pages/Video/VideoPage';
import EditorPage from './pages/Editor/EditorPage';
import './styles/global.css';

const theme = {
  token: {
    colorPrimary: '#6366f1',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',
    colorError: '#ef4444',
    colorInfo: '#3b82f6',
    borderRadius: 8,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
  },
};

function App() {
  return (
    <ConfigProvider locale={zhCN} theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lessons" element={<LessonListPage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/demos" element={<DemoPage />} />
          <Route path="/demo/:demoId" element={<DemoRunnerPage />} />
          <Route path="/video/:lessonId" element={<VideoPage />} />
          <Route path="/editor/:lessonId" element={<EditorPage />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
