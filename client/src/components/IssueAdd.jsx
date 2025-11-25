import React, { useState } from 'react';

export default function IssueAdd(props) {
  const [owner, setOwner] = useState('');
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const issue = {
      owner,
      title,
      status: 'New',
    };
    props.createIssue(issue);
    setOwner('');
    setTitle('');
  };

  return (
    <div className="add-form">
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="owner" 
          value={owner} 
          onChange={(e) => setOwner(e.target.value)} 
          placeholder="Owner" 
        />
        <input 
          type="text" 
          name="title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Title" 
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
