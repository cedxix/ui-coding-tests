import React, { useState, useMemo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ChevronUp, ChevronDown, Search, Filter, Download, Settings } from 'lucide-react';
import { ColumnDefinition, TableProps, SortConfig, TableState } from '../../types/table';
import { User } from '../../data/mockData';

// Basic starter implementation - candidates should expand this significantly
export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  enableVirtualization = true,
  enableSorting = true,
  enableFiltering = true,
  enableSelection = true,
  onRowSelect,
  className = ''
}: TableProps<T>) {
  const [tableState, setTableState] = useState<TableState>({
    sortConfig: [],
    filters: [],
    selectedRows: new Set(),
    hiddenColumns: new Set(),
    columnOrder: columns.map(col => col.id),
    columnWidths: {},
    globalSearch: '',
    currentPage: 0,
    pageSize: 50
  });

  // TODO: Implement proper filtering logic
  const filteredData = useMemo(() => {
    let result = [...data];

    // Basic global search implementation
    if (tableState.globalSearch) {
      result = result.filter(row =>
        Object.values(row).some(value =>
          String(value).toLowerCase().includes(tableState.globalSearch.toLowerCase())
        )
      );
    }

    return result;
  }, [data, tableState.globalSearch, tableState.filters]);

  // TODO: Implement proper sorting logic
  const sortedData = useMemo(() => {
    if (tableState.sortConfig.length === 0) return filteredData;

    return [...filteredData].sort((a, b) => {
      for (const { column, direction } of tableState.sortConfig) {
        const aValue = a[column];
        const bValue = b[column];

        if (aValue < bValue) return direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredData, tableState.sortConfig]);

  // Virtual scrolling setup
  const parentRef = React.useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: sortedData.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50, // TODO: Make configurable
    overscan: 10,
  });

  const handleSort = (columnId: string) => {
    if (!enableSorting) return;

    setTableState(prev => {
      const existing = prev.sortConfig.find(s => s.column === columnId);
      if (existing) {
        if (existing.direction === 'asc') {
          return {
            ...prev,
            sortConfig: prev.sortConfig.map(s =>
              s.column === columnId ? { ...s, direction: 'desc' as const } : s
            )
          };
        } else {
          return {
            ...prev,
            sortConfig: prev.sortConfig.filter(s => s.column !== columnId)
          };
        }
      } else {
        return {
          ...prev,
          sortConfig: [...prev.sortConfig, { column: columnId, direction: 'asc' as const }]
        };
      }
    });
  };

  const visibleColumns = columns.filter(col => !tableState.hiddenColumns.has(col.id));

  return (
    <div className={`data-table ${className}`}>
      {/* Toolbar */}
      <div className="table-toolbar" style={{
        padding: '1rem',
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        gap: '1rem',
        alignItems: 'center'
      }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: '300px' }}>
          <Search size={16} style={{
            position: 'absolute',
            left: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#666'
          }} />
          <input
            type="text"
            placeholder="Search all columns..."
            value={tableState.globalSearch}
            onChange={(e) => setTableState(prev => ({
              ...prev,
              globalSearch: e.target.value
            }))}
            style={{
              paddingLeft: '32px',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              width: '100%'
            }}
          />
        </div>
        <button style={{
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          background: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Filter size={16} /> Filters
        </button>
        <button style={{
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          background: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Download size={16} /> Export
        </button>
        <button style={{
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          background: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Settings size={16} /> Columns
        </button>
      </div>

      {/* Table */}
      <div
        ref={parentRef}
        style={{
          height: '600px',
          overflow: 'auto',
          border: '1px solid #e0e0e0'
        }}
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}
        >
          {/* Header */}
          <div
            style={{
              position: 'sticky',
              top: 0,
              backgroundColor: '#f5f5f5',
              borderBottom: '2px solid #e0e0e0',
              display: 'flex',
              zIndex: 1
            }}
          >
            {enableSelection && (
              <div style={{ width: '50px', padding: '12px 8px', fontWeight: 'bold' }}>
                <input type="checkbox" />
              </div>
            )}
            {visibleColumns.map((column) => {
              const sortConfig = tableState.sortConfig.find(s => s.column === column.id);
              return (
                <div
                  key={column.id}
                  style={{
                    width: column.width || 150,
                    padding: '12px 8px',
                    fontWeight: 'bold',
                    cursor: enableSorting && column.sortable !== false ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRight: '1px solid #e0e0e0'
                  }}
                  onClick={() => handleSort(column.id)}
                >
                  <span>{column.header}</span>
                  {sortConfig && (
                    sortConfig.direction === 'asc' ?
                      <ChevronUp size={14} /> :
                      <ChevronDown size={14} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Virtual Rows */}
          {virtualizer.getVirtualItems().map((virtualRow) => {
            const row = sortedData[virtualRow.index];
            if (!row) return null;

            return (
              <div
                key={virtualRow.key}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                  display: 'flex',
                  borderBottom: '1px solid #f0f0f0',
                  backgroundColor: virtualRow.index % 2 === 0 ? 'white' : '#fafafa'
                }}
              >
                {enableSelection && (
                  <div style={{ width: '50px', padding: '12px 8px' }}>
                    <input
                      type="checkbox"
                      checked={tableState.selectedRows.has(String(row.id))}
                      onChange={(e) => {
                        const newSelected = new Set(tableState.selectedRows);
                        if (e.target.checked) {
                          newSelected.add(String(row.id));
                        } else {
                          newSelected.delete(String(row.id));
                        }
                        setTableState(prev => ({ ...prev, selectedRows: newSelected }));
                        onRowSelect?.(newSelected);
                      }}
                    />
                  </div>
                )}
                {visibleColumns.map((column) => (
                  <div
                    key={column.id}
                    style={{
                      width: column.width || 150,
                      padding: '12px 8px',
                      borderRight: '1px solid #f0f0f0',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {column.render ?
                      column.render(row[column.accessor], row) :
                      String(row[column.accessor] || '')
                    }
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div style={{
        padding: '8px 16px',
        borderTop: '1px solid #e0e0e0',
        fontSize: '14px',
        color: '#666',
        display: 'flex',
        justifyContent: 'space-between'
      }}>
        <span>
          Showing {sortedData.length.toLocaleString()} of {data.length.toLocaleString()} rows
        </span>
        <span>
          {tableState.selectedRows.size} selected
        </span>
      </div>
    </div>
  );
}