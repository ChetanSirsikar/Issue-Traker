import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const IssueFilter = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const status = query.get('status') || '';

  const onChangeStatus = (e) => {
    const status = e.target.value;
    if (status) {
        navigate(`/issues?status=${status}`);
    } else {
        navigate('/issues');
    }
  };

  return (
    <div className="filter-container">
      Status:
      <select value={status} onChange={onChangeStatus}>
        <option value="">(All)</option>
        <option value="New">New</option>
        <option value="Assigned">Assigned</option>
        <option value="Fixed">Fixed</option>
        <option value="Closed">Closed</option>
      </select>
    </div>
  );
};

export default IssueFilter;
