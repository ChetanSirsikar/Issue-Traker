import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function IssueEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState({
    title: '',
    owner: '',
    status: '',
    effort: '',
    due: '',
  });

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/issues/${id}`);
      if (response.ok) {
        const data = await response.json();
        data.due = data.due ? new Date(data.due).toISOString().substr(0, 10) : '';
        setIssue(data);
      } else {
        alert(`Failed to fetch issue: ${response.statusText}`);
      }
    } catch (error) {
      alert(`Error in fetching data: ${error.message}`);
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setIssue(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, owner, status, effort, due } = issue;
    
    const changes = {
      title,
      owner,
      status,
      effort: effort === '' ? null : Number(effort),
      due: due === '' ? null : due,
    };

    try {
      const response = await fetch(`http://localhost:3000/api/issues/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes),
      });
      if (response.ok) {
        alert('Issue updated successfully');
        navigate('/issues');
      } else {
        const error = await response.json();
        alert(`Failed to update issue: ${error.message}`);
      }
    } catch (error) {
      alert(`Error updating issue: ${error.message}`);
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Issue</h2>
      <form onSubmit={handleSubmit}>
        <table>
          <tbody>
            <tr>
              <td>ID:</td>
              <td>{issue._id}</td>
            </tr>
            <tr>
              <td>Created:</td>
              <td>{issue.created ? new Date(issue.created).toDateString() : ''}</td>
            </tr>
            <tr>
              <td>Status:</td>
              <td>
                <select name="status" value={issue.status} onChange={onChange}>
                  <option value="New">New</option>
                  <option value="Assigned">Assigned</option>
                  <option value="Fixed">Fixed</option>
                  <option value="Closed">Closed</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Owner:</td>
              <td>
                <input type="text" name="owner" value={issue.owner} onChange={onChange} />
              </td>
            </tr>
            <tr>
              <td>Effort:</td>
              <td>
                <input type="number" name="effort" value={issue.effort} onChange={onChange} />
              </td>
            </tr>
            <tr>
              <td>Due Date:</td>
              <td>
                <input type="date" name="due" value={issue.due} onChange={onChange} />
              </td>
            </tr>
            <tr>
              <td>Title:</td>
              <td>
                <input type="text" size={50} name="title" value={issue.title} onChange={onChange} />
              </td>
            </tr>
            <tr>
              <td />
              <td><button type="submit">Submit</button></td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
}
