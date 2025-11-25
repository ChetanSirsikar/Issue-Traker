import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import IssueList from './components/IssueList';
import IssueEdit from './components/IssueEdit';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/issues" element={<IssueList />} />
        <Route path="/issues/:id" element={<IssueEdit />} />
        <Route path="/" element={<Navigate replace to="/issues" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
