import React from 'react';
import { Link } from 'react-router-dom';

const IssueRow = (props) => {
  const issue = props.issue;
  return (
    <tr>
      <td><Link to={`/issues/${issue._id}`}>{issue._id.substr(-4)}</Link></td>
      <td>{issue.status}</td>
      <td>{issue.owner}</td>
      <td>{issue.created ? new Date(issue.created).toDateString() : ''}</td>
      <td>{issue.effort}</td>
      <td>{issue.due ? new Date(issue.due).toDateString() : ''}</td>
      <td>{issue.title}</td>
      <td>
        <Link to={`/issues/${issue._id}`}>Edit</Link> 
        {' | '}
        <button onClick={() => props.deleteIssue(issue._id)}>Delete</button>
      </td>
    </tr>
  );
};

export default IssueRow;
