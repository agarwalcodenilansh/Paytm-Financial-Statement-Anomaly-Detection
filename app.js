const dashboardData = {
    quarters: [
      {
        period: "Q1 2024",
        startDate: "2024-01-01",
        endDate: "2024-03-31",
        revenue: 15950,
        expenses: 18200,
        profit: -2250,
        revenueGrowth: 0.12,
        netMargin: -0.14,
        anomalyFlag: 0,
        riskRating: "Low",
        anomalyScore: -0.02
      },
      {
        period: "Q2 2024",
        startDate: "2024-04-01",
        endDate: "2024-06-30",
        revenue: 16595,
        expenses: 22448,
        profit: 9300,
        revenueGrowth: 0.04,
        netMargin: 0.51,
        anomalyFlag: 1,
        riskRating: "High",
        anomalyScore: -0.85
      },
      {
        period: "Q3 2024",
        startDate: "2024-07-01",
        endDate: "2024-09-30",
        revenue: 12651,
        expenses: 18642,
        profit: 8214,
        revenueGrowth: -0.24,
        netMargin: 0.58,
        anomalyFlag: 1,
        riskRating: "Medium",
        anomalyScore: -0.32
      },
      {
        period: "Q4 2024",
        startDate: "2024-10-01",
        endDate: "2024-12-31",
        revenue: 18278,
        expenses: 22198,
        profit: -2085,
        revenueGrowth: 0.44,
        netMargin: -0.10,
        anomalyFlag: 0,
        riskRating: "Low",
        anomalyScore: 0.15
      }
    ],
    transactions: [
      {
        id: 1,
        period: "Q2 2024",
        type: "Exceptional Items",
        amount: 13454,
        category: "Business Sale",
        riskRating: "High",
        anomalyScore: -0.95,
        status: "Flagged",
        explanation: "Large exceptional gain from movie ticketing business sale"
      },
      {
        id: 2,
        period: "Q3 2024",
        type: "Employee Benefits",
        amount: 7089,
        category: "Payroll",
        riskRating: "Medium",
        anomalyScore: -0.45,
        status: "Under Review",
        explanation: "Higher than expected employee benefit expenses"
      },
      {
        id: 3,
        period: "Q4 2024",
        type: "Revenue Growth",
        amount: 18278,
        category: "Operations",
        riskRating: "Low",
        anomalyScore: 0.12,
        status: "Normal",
        explanation: "Strong revenue recovery in Q4"
      }
    ]
  };
  
  // Global chart instances
  let charts = {
    revenue: null,
    anomaly: null,
    scatter: null,
    risk: null
  };
  
  // Initialize dashboard when DOM is loaded
  document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard initializing...');
    console.log('Dashboard data:', dashboardData);
    
    // Test KPI update
    setTimeout(() => {
      console.log('Testing KPI update...');
      updateKPIs();
    }, 100);
    
    initializeCharts();
    populateTable();
    setupEventListeners();
    
    console.log('Dashboard initialization complete');
  });
  
  // Update KPI cards
  function updateKPIs() {
    const totalRecords = dashboardData.quarters.length;
    const totalAnomalies = dashboardData.quarters.filter(q => q.anomalyFlag === 1).length;
    const anomalyPercentage = ((totalAnomalies / totalRecords) * 100).toFixed(0);
    const highRiskCount = dashboardData.quarters.filter(q => q.riskRating === 'High').length;
    const latestRevenue = (dashboardData.quarters[dashboardData.quarters.length - 1].revenue / 1000).toFixed(1);
  
    console.log('Updating KPIs:', {
      totalRecords,
      totalAnomalies,
      anomalyPercentage,
      highRiskCount,
      latestRevenue
    });
  
    // Update KPI elements
    const totalRecordsEl = document.getElementById('totalRecords');
    const totalAnomaliesEl = document.getElementById('totalAnomalies');
    const anomalyPercentageEl = document.getElementById('anomalyPercentage');
    const highRiskCountEl = document.getElementById('highRiskCount');
    const latestRevenueEl = document.getElementById('latestRevenue');
  
    if (totalRecordsEl) totalRecordsEl.textContent = totalRecords;
    if (totalAnomaliesEl) totalAnomaliesEl.textContent = totalAnomalies;
    if (anomalyPercentageEl) anomalyPercentageEl.textContent = `${anomalyPercentage}%`;
    if (highRiskCountEl) highRiskCountEl.textContent = highRiskCount;
    if (latestRevenueEl) latestRevenueEl.textContent = `₹${latestRevenue}B`;
    
    console.log('KPI update complete');
  }
  
  // Initialize all charts
  function initializeCharts() {
    try {
      console.log('Initializing charts...');
      initRevenueChart();
      initAnomalyChart();
      initScatterChart();
      initRiskChart();
      console.log('All charts initialized successfully');
    } catch (error) {
      console.error('Error initializing charts:', error);
    }
  }
  
  // Revenue trend chart with anomaly markers
  function initRevenueChart() {
    try {
      const ctx = document.getElementById('revenueChart');
      if (!ctx) {
        console.error('Revenue chart canvas not found');
        return;
      }
      const ctx2d = ctx.getContext('2d');
    
    const data = {
      labels: dashboardData.quarters.map(q => q.period),
      datasets: [
        {
          label: 'Revenue (₹M)',
          data: dashboardData.quarters.map(q => q.revenue),
          borderColor: '#0078d4',
          backgroundColor: 'rgba(0, 120, 212, 0.2)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: dashboardData.quarters.map(q => q.anomalyFlag ? 8 : 4),
          pointBackgroundColor: dashboardData.quarters.map(q => q.anomalyFlag ? '#f44747' : '#0078d4'),
          pointBorderColor: dashboardData.quarters.map(q => q.anomalyFlag ? '#ffffff' : '#0078d4'),
          pointBorderWidth: 2
        }
      ]
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const quarter = dashboardData.quarters[context.dataIndex];
              return [
                `Revenue: ₹${quarter.revenue.toLocaleString()}M`,
                `Growth: ${(quarter.revenueGrowth * 100).toFixed(1)}%`,
                `Risk: ${quarter.riskRating}`,
                quarter.anomalyFlag ? 'Status: Anomaly Detected' : 'Status: Normal'
              ];
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: function(value) {
              return '₹' + (value / 1000).toFixed(1) + 'B';
            }
          }
        }
      }
    };
  
    charts.revenue = new Chart(ctx2d, {
      type: 'line',
      data: data,
      options: options
    });
    } catch (error) {
      console.error('Error initializing revenue chart:', error);
    }
  }
  
  // Anomaly count by quarter
  function initAnomalyChart() {
    const ctx = document.getElementById('anomalyChart').getContext('2d');
    
    const riskColors = {
      'High': '#f44747',
      'Medium': '#ff8c00',
      'Low': '#4ec9b0'
    };
  
    const data = {
      labels: dashboardData.quarters.map(q => q.period),
      datasets: [{
        label: 'Anomaly Flag',
        data: dashboardData.quarters.map(q => q.anomalyFlag),
        backgroundColor: dashboardData.quarters.map(q => riskColors[q.riskRating]),
        borderColor: dashboardData.quarters.map(q => riskColors[q.riskRating]),
        borderWidth: 1
      }]
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const quarter = dashboardData.quarters[context.dataIndex];
              return [
                `Period: ${quarter.period}`,
                `Anomaly: ${quarter.anomalyFlag ? 'Yes' : 'No'}`,
                `Risk: ${quarter.riskRating}`,
                `Score: ${quarter.anomalyScore.toFixed(2)}`
              ];
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 1,
          ticks: {
            callback: function(value) {
              return value === 1 ? 'Anomaly' : 'Normal';
            }
          }
        }
      }
    };
  
    charts.anomaly = new Chart(ctx, {
      type: 'bar',
      data: data,
      options: options
    });
  }
  
  // Scatter plot of Revenue Growth vs Net Margin
  function initScatterChart() {
    const ctx = document.getElementById('scatterChart').getContext('2d');
    
    const riskColors = {
      'High': '#f44747',
      'Medium': '#ff8c00',
      'Low': '#4ec9b0'
    };
  
    const data = {
      datasets: dashboardData.quarters.map(quarter => ({
        label: quarter.period,
        data: [{
          x: quarter.revenueGrowth * 100,
          y: quarter.netMargin * 100
        }],
        backgroundColor: riskColors[quarter.riskRating],
        borderColor: riskColors[quarter.riskRating],
        pointRadius: 8,
        pointHoverRadius: 10
      }))
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom'
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const quarter = dashboardData.quarters[context.datasetIndex];
              return [
                `Period: ${quarter.period}`,
                `Revenue Growth: ${(quarter.revenueGrowth * 100).toFixed(1)}%`,
                `Net Margin: ${(quarter.netMargin * 100).toFixed(1)}%`,
                `Risk: ${quarter.riskRating}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Revenue Growth (%)'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Net Margin (%)'
          }
        }
      }
    };
  
    charts.scatter = new Chart(ctx, {
      type: 'scatter',
      data: data,
      options: options
    });
  }
  
  // Risk rating distribution pie chart
  function initRiskChart() {
    const ctx = document.getElementById('riskChart').getContext('2d');
    
    const riskCounts = {
      'High': 0,
      'Medium': 0,
      'Low': 0
    };
  
    dashboardData.quarters.forEach(quarter => {
      riskCounts[quarter.riskRating]++;
    });
  
    const data = {
      labels: Object.keys(riskCounts),
      datasets: [{
        data: Object.values(riskCounts),
        backgroundColor: ['#f44747', '#ff8c00', '#4ec9b0'],
        borderColor: ['#f44747', '#ff8c00', '#4ec9b0'],
        borderWidth: 2
      }]
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              return `${context.label}: ${context.parsed} (${percentage}%)`;
            }
          }
        }
      }
    };
  
    charts.risk = new Chart(ctx, {
      type: 'doughnut',
      data: data,
      options: options
    });
  }
  
  // Populate transaction details table
  function populateTable() {
    const tableBody = document.querySelector('#transactionTable tbody');
    if (!tableBody) {
      console.error('Table body not found');
      return;
    }
    
    tableBody.innerHTML = '';
    console.log('Populating table with data:', dashboardData.quarters);
  
    dashboardData.quarters.forEach(quarter => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${quarter.period}</td>
        <td>₹${quarter.revenue.toLocaleString()}</td>
        <td>₹${quarter.expenses.toLocaleString()}</td>
        <td>₹${quarter.profit.toLocaleString()}</td>
        <td><span class="risk-${quarter.riskRating.toLowerCase()}">${quarter.riskRating}</span></td>
        <td>${quarter.anomalyScore.toFixed(2)}</td>
        <td>${quarter.anomalyFlag ? '🚨 Flagged' : '✅ Normal'}</td>
      `;
      tableBody.appendChild(row);
    });
  }
  
  // Setup event listeners for filters and interactions
  function setupEventListeners() {
    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', function() {
      updateKPIs();
      Object.values(charts).forEach(chart => {
        if (chart) chart.update();
      });
      populateTable();
    });
  
    // Export button
    document.getElementById('exportBtn').addEventListener('click', function() {
      alert('Export functionality would be implemented here');
    });
    
    // Test button
    const testBtn = document.getElementById('testBtn');
    if (testBtn) {
      testBtn.addEventListener('click', function() {
        console.log('Test button clicked');
        console.log('Current KPI values:');
        console.log('Total Records:', document.getElementById('totalRecords')?.textContent);
        console.log('Total Anomalies:', document.getElementById('totalAnomalies')?.textContent);
        console.log('Anomaly Percentage:', document.getElementById('anomalyPercentage')?.textContent);
        console.log('High Risk Count:', document.getElementById('highRiskCount')?.textContent);
        console.log('Latest Revenue:', document.getElementById('latestRevenue')?.textContent);
        
        // Force update KPIs
        updateKPIs();
        alert('Check console for test results');
      });
    }
  
    // Theme toggle button (if exists)
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeToggle.innerHTML = `<span>${isLight ? '🌙' : '☀️'}</span> ${isLight ? 'Dark Mode' : 'Light Mode'}`;
        
        // Update chart colors based on theme
        updateChartTheme(isLight);
      });
    }
  
    // Filter change listeners
    document.getElementById('quarterFilter').addEventListener('change', applyFilters);
    document.getElementById('anomalyFilter').addEventListener('change', applyFilters);
    document.getElementById('highRisk').addEventListener('change', applyFilters);
    document.getElementById('mediumRisk').addEventListener('change', applyFilters);
    document.getElementById('lowRisk').addEventListener('change', applyFilters);
    
    // Clear filters button
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', clearFilters);
    }
  }
  
  // Apply filters with real-time updates
  function applyFilters() {
    console.log('Applying filters...');
    
    // Get current filter values
    const selectedQuarter = document.getElementById('quarterFilter').value;
    const selectedAnomalyType = document.getElementById('anomalyFilter').value;
    const highRiskChecked = document.getElementById('highRisk').checked;
    const mediumRiskChecked = document.getElementById('mediumRisk').checked;
    const lowRiskChecked = document.getElementById('lowRisk').checked;
    
    console.log('Filter values:', {
      quarter: selectedQuarter,
      anomalyType: selectedAnomalyType,
      highRisk: highRiskChecked,
      mediumRisk: mediumRiskChecked,
      lowRisk: lowRiskChecked
    });
    
    // Filter the data based on selected criteria
    let filteredData = [...dashboardData.quarters];
    
    // Filter by quarter
    if (selectedQuarter !== 'all') {
      filteredData = filteredData.filter(quarter => quarter.period === selectedQuarter);
    }
    
    // Filter by anomaly type
    if (selectedAnomalyType === 'flagged') {
      filteredData = filteredData.filter(quarter => quarter.anomalyFlag === 1);
    } else if (selectedAnomalyType === 'normal') {
      filteredData = filteredData.filter(quarter => quarter.anomalyFlag === 0);
    }
    
    // Filter by risk rating
    const selectedRiskRatings = [];
    if (highRiskChecked) selectedRiskRatings.push('High');
    if (mediumRiskChecked) selectedRiskRatings.push('Medium');
    if (lowRiskChecked) selectedRiskRatings.push('Low');
    
    if (selectedRiskRatings.length > 0) {
      filteredData = filteredData.filter(quarter => selectedRiskRatings.includes(quarter.riskRating));
    }
    
    console.log('Filtered data:', filteredData);
    
    // Update filter status indicator
    updateFilterStatus(selectedQuarter, selectedAnomalyType, selectedRiskRatings);
    
    // Update all visualizations with filtered data
    updateKPIsWithData(filteredData);
    updateChartsWithData(filteredData);
    updateTableWithData(filteredData);
  }
  
  // Update KPIs with filtered data
  function updateKPIsWithData(data) {
    const totalRecords = data.length;
    const totalAnomalies = data.filter(q => q.anomalyFlag === 1).length;
    const anomalyPercentage = totalRecords > 0 ? ((totalAnomalies / totalRecords) * 100).toFixed(0) : 0;
    const highRiskCount = data.filter(q => q.riskRating === 'High').length;
    const latestRevenue = data.length > 0 ? (data[data.length - 1].revenue / 1000).toFixed(1) : 0;
  
    console.log('Updating KPIs with filtered data:', {
      totalRecords,
      totalAnomalies,
      anomalyPercentage,
      highRiskCount,
      latestRevenue
    });
  
    // Update KPI elements
    const totalRecordsEl = document.getElementById('totalRecords');
    const totalAnomaliesEl = document.getElementById('totalAnomalies');
    const anomalyPercentageEl = document.getElementById('anomalyPercentage');
    const highRiskCountEl = document.getElementById('highRiskCount');
    const latestRevenueEl = document.getElementById('latestRevenue');
  
    if (totalRecordsEl) totalRecordsEl.textContent = totalRecords;
    if (totalAnomaliesEl) totalAnomaliesEl.textContent = totalAnomalies;
    if (anomalyPercentageEl) anomalyPercentageEl.textContent = `${anomalyPercentage}%`;
    if (highRiskCountEl) highRiskCountEl.textContent = highRiskCount;
    if (latestRevenueEl) latestRevenueEl.textContent = `₹${latestRevenue}B`;
  }
  
  // Update charts with filtered data
  function updateChartsWithData(data) {
    console.log('Updating charts with filtered data:', data);
    
    // Handle empty data case
    if (data.length === 0) {
      console.log('No data to display in charts');
      return;
    }
    
    // Update revenue chart
    if (charts.revenue) {
      charts.revenue.data.labels = data.map(q => q.period);
      charts.revenue.data.datasets[0].data = data.map(q => q.revenue);
      charts.revenue.data.datasets[0].pointRadius = data.map(q => q.anomalyFlag ? 8 : 4);
      charts.revenue.data.datasets[0].pointBackgroundColor = data.map(q => q.anomalyFlag ? '#f44747' : '#0078d4');
      charts.revenue.update();
    }
    
    // Update anomaly chart
    if (charts.anomaly) {
      charts.anomaly.data.labels = data.map(q => q.period);
      charts.anomaly.data.datasets[0].data = data.map(q => q.anomalyFlag);
      charts.anomaly.update();
    }
    
    // Update risk chart
    if (charts.risk) {
      const riskCounts = { High: 0, Medium: 0, Low: 0 };
      data.forEach(quarter => { riskCounts[quarter.riskRating] = (riskCounts[quarter.riskRating] || 0) + 1; });
      
      charts.risk.data.labels = Object.keys(riskCounts);
      charts.risk.data.datasets[0].data = Object.values(riskCounts);
      charts.risk.update();
    }
    
    // Update scatter chart
    if (charts.scatter) {
      charts.scatter.data.datasets = data.map(quarter => ({
        label: quarter.period,
        data: [{
          x: quarter.revenueGrowth * 100,
          y: quarter.netMargin * 100
        }],
        backgroundColor: getRiskColor(quarter.riskRating),
        borderColor: getRiskColor(quarter.riskRating),
        pointRadius: 8,
        pointHoverRadius: 10
      }));
      charts.scatter.update();
    }
  }
  
  // Update table with filtered data
  function updateTableWithData(data) {
    const tableBody = document.querySelector('#transactionTable tbody');
    if (!tableBody) {
      console.error('Table body not found');
      return;
    }
    
    tableBody.innerHTML = '';
    console.log('Populating table with filtered data:', data);
  
    if (data.length === 0) {
      const noDataRow = document.createElement('tr');
      noDataRow.innerHTML = `
        <td colspan="7" style="text-align: center; padding: 2rem; color: var(--color-text-secondary);">
          <div style="font-size: 1.1rem; margin-bottom: 0.5rem;">📊 No data matches the current filters</div>
          <div style="font-size: 0.9rem;">Try adjusting your filter criteria or click "Clear Filters" to reset</div>
        </td>
      `;
      tableBody.appendChild(noDataRow);
      return;
    }
  
    data.forEach(quarter => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${quarter.period}</td>
        <td>₹${quarter.revenue.toLocaleString()}</td>
        <td>₹${quarter.expenses.toLocaleString()}</td>
        <td>₹${quarter.profit.toLocaleString()}</td>
        <td><span class="risk-${quarter.riskRating.toLowerCase()}">${quarter.riskRating}</span></td>
        <td>${quarter.anomalyScore.toFixed(2)}</td>
        <td>${quarter.anomalyFlag ? '🚨 Flagged' : '✅ Normal'}</td>
      `;
      tableBody.appendChild(row);
    });
  }
  
  // Helper function to get risk color
  function getRiskColor(risk) {
    const riskColors = {
      'High': '#f44747',
      'Medium': '#ff8c00',
      'Low': '#4ec9b0'
    };
    return riskColors[risk] || '#888';
  }
  
  // Clear all filters and reset to original data
  function clearFilters() {
    console.log('Clearing all filters...');
    
    // Reset filter controls to default values
    document.getElementById('quarterFilter').value = 'all';
    document.getElementById('anomalyFilter').value = 'all';
    document.getElementById('highRisk').checked = true;
    document.getElementById('mediumRisk').checked = true;
    document.getElementById('lowRisk').checked = true;
    
    // Update with original data
    updateKPIsWithData(dashboardData.quarters);
    updateChartsWithData(dashboardData.quarters);
    updateTableWithData(dashboardData.quarters);
    
    // Clear filter status
    updateFilterStatus('all', 'all', ['High', 'Medium', 'Low']);
    
    console.log('Filters cleared, showing all data');
  }
  
  // Update filter status indicator
  function updateFilterStatus(quarter, anomalyType, riskRatings) {
    const filterStatus = document.getElementById('filterStatus');
    if (!filterStatus) return;
    
    const activeFilters = [];
    
    if (quarter !== 'all') activeFilters.push(`Quarter: ${quarter}`);
    if (anomalyType !== 'all') activeFilters.push(`Anomaly: ${anomalyType}`);
    if (riskRatings.length < 3) {
      const missingRisks = ['High', 'Medium', 'Low'].filter(r => !riskRatings.includes(r));
      if (missingRisks.length > 0) {
        activeFilters.push(`Excluded: ${missingRisks.join(', ')}`);
      }
    }
    
    if (activeFilters.length > 0) {
      filterStatus.textContent = `(${activeFilters.length} active)`;
      filterStatus.className = 'filter-status active';
    } else {
      filterStatus.textContent = '';
      filterStatus.className = 'filter-status';
    }
  }
  
  // Utility functions
  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount * 1000000);
  }
  
  function formatPercentage(value) {
    return (value * 100).toFixed(1) + '%';
  }
  
  // Update chart theme based on current theme
  function updateChartTheme(isLight) {
    if (charts.revenue) {
      const revenueChart = charts.revenue;
      const dataset = revenueChart.data.datasets[0];
      
      if (isLight) {
        dataset.backgroundColor = 'rgba(0, 120, 212, 0.1)';
        dataset.pointBackgroundColor = dashboardData.quarters.map(q => q.anomalyFlag ? '#d13438' : '#0078d4');
      } else {
        dataset.backgroundColor = 'rgba(0, 120, 212, 0.2)';
        dataset.pointBackgroundColor = dashboardData.quarters.map(q => q.anomalyFlag ? '#f44747' : '#0078d4');
      }
      
      revenueChart.update();
    }
  }