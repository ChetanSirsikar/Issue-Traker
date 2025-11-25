import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import IssueFilter from './IssueFilter';
import IssueTable from './IssueTable';
import IssueAdd from './IssueAdd';

export default function IssueList() {
  const [issues, setIssues] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [location.search]);

  const loadData = async () => {
    const query = new URLSearchParams(location.search);
    const status = query.get('status');
    const url = status ? `http://localhost:3000/api/issues?status=${status}` : 'http://localhost:3000/api/issues';
    
    try {
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        data.forEach(issue => {
          issue.created = new Date(issue.created);
          if (issue.due) issue.due = new Date(issue.due);
        });
        setIssues(data);
      } else {
        alert("Failed to fetch issues: " + response.statusText);
      }
    } catch (error) {
      alert("Error in fetching data from server: " + error.message);
    }
  };

  const createIssue = async (issue) => {
    try {
      const response = await fetch('http://localhost:3000/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(issue),
      });
      if (response.ok) {
        loadData();
      } else {
        const error = await response.json();
        alert("Failed to add issue: " + error.message);
      }
    } catch (error) {
      alert("Error in sending data to server: " + error.message);
    }
  };

  const deleteIssue = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/issues/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        loadData();
      } else {
        alert("Failed to delete issue");
      }
    } catch (error) {
      alert("Error deleting issue: " + error.message);
    }
  };

  return (
    <React.Fragment>
      <h1>Issue Tracker</h1>
      <IssueAdd createIssue={createIssue} />
      <IssueFilter />
      <hr />
      <IssueTable issues={issues} deleteIssue={deleteIssue} />
      <hr />
      
    </React.Fragment>
  );
}
