import React from 'react';
import { DataTable } from './components/DataTable/DataTable';
import { User, mediumDataset } from './data/mockData';
import { ColumnDefinition } from './types/table';
import { format } from 'date-fns';
import './App.css'

function App() {
  // Define columns for the User data
  const columns: ColumnDefinition<User>[] = [
    {
      id: 'firstName',
      header: 'First Name',
      accessor: 'firstName',
      width: 120,
      sortable: true,
      filterable: true
    },
    {
      id: 'lastName',
      header: 'Last Name',
      accessor: 'lastName',
      width: 120,
      sortable: true,
      filterable: true
    },
    {
      id: 'email',
      header: 'Email',
      accessor: 'email',
      width: 200,
      sortable: true,
      filterable: true
    },
    {
      id: 'department',
      header: 'Department',
      accessor: 'department',
      width: 120,
      sortable: true,
      filterable: true,
      type: 'select'
    },
    {
      id: 'role',
      header: 'Role',
      accessor: 'role',
      width: 150,
      sortable: true,
      filterable: true
    },
    {
      id: 'salary',
      header: 'Salary',
      accessor: 'salary',
      width: 100,
      sortable: true,
      filterable: true,
      type: 'number',
      render: (value: number) => `$${value.toLocaleString()}`
    },
    {
      id: 'startDate',
      header: 'Start Date',
      accessor: 'startDate',
      width: 110,
      sortable: true,
      filterable: true,
      type: 'date',
      render: (value: Date) => format(value, 'MMM dd, yyyy')
    },
    {
      id: 'location',
      header: 'Location',
      accessor: 'location',
      width: 150,
      sortable: true,
      filterable: true
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      width: 100,
      sortable: true,
      filterable: true,
      type: 'select',
      render: (value: string) => (
        <span style={{
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 'bold',
          backgroundColor:
            value === 'active' ? '#d4edda' :
            value === 'inactive' ? '#f8d7da' : '#fff3cd',
          color:
            value === 'active' ? '#155724' :
            value === 'inactive' ? '#721c24' : '#856404'
        }}>
          {value.toUpperCase()}
        </span>
      )
    },
    {
      id: 'performance',
      header: 'Performance',
      accessor: 'performance',
      width: 100,
      sortable: true,
      filterable: true,
      type: 'number',
      render: (value: number) => '★'.repeat(value) + '☆'.repeat(5 - value)
    },
    {
      id: 'lastLogin',
      header: 'Last Login',
      accessor: 'lastLogin',
      width: 110,
      sortable: true,
      filterable: true,
      type: 'date',
      render: (value: Date) => format(value, 'MMM dd, yyyy')
    }
  ];

  const handleRowSelect = (selectedRows: Set<string>) => {
    console.log('Selected rows:', Array.from(selectedRows));
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1>Advanced Data Table Exercise</h1>
        <p>
          This is a starter implementation. Your task is to enhance this table with advanced features
          like virtual scrolling optimization, advanced filtering, column management, and more.
        </p>
        <p>
          <strong>Dataset:</strong> {mediumDataset.length.toLocaleString()} users
        </p>
      </div>

      <DataTable
        data={mediumDataset}
        columns={columns}
        enableVirtualization={true}
        enableSorting={true}
        enableFiltering={true}
        enableSelection={true}
        onRowSelect={handleRowSelect}
      />

      <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <h3>🎯 Your Mission</h3>
        <p>Enhance this basic table implementation with:</p>
        <ul>
          <li>✅ <strong>Virtual Scrolling:</strong> Basic implementation provided - optimize it!</li>
          <li>🔲 <strong>Advanced Filtering:</strong> Add column-specific filters, date ranges, multi-select</li>
          <li>🔲 <strong>Column Management:</strong> Resizing, reordering, show/hide</li>
          <li>🔲 <strong>Performance:</strong> Handle 50,000+ rows smoothly</li>
          <li>🔲 <strong>Export:</strong> CSV, JSON export functionality</li>
          <li>🔲 <strong>Keyboard Navigation:</strong> Arrow keys, Enter, Tab support</li>
          <li>🔲 <strong>Mobile Responsive:</strong> Works well on all screen sizes</li>
        </ul>
        <p><strong>Bonus:</strong> Inline editing, real-time updates, URL state persistence!</p>
      </div>
    </div>
  );
}

export default App
