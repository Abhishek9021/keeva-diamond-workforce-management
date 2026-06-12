const BASE = 'http://localhost:5000/api';

async function fetchWrapper(url, options = {}) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.message || 'Request failed');
    error.response = { status: res.status, data };
    throw error;
  }
  return { data };
}

async function testFlow() {
  console.log('=== FULL FLOW TEST ===');
  
  // 1. Login
  console.log('\n1. LOGIN');
  let token;
  try {
    const loginRes = await fetchWrapper(BASE + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' })
    });
    console.log('  ✅ Login OK - token:', loginRes.data.data.token.substring(0, 20) + '...');
    token = loginRes.data.data.token;
  } catch(e) {
    console.log('  ❌ Login FAILED:', e.response?.data || e.message);
    return;
  }
  
  const headers = { 
    'Authorization': 'Bearer ' + token,
    'Content-Type': 'application/json'
  };
  
  // 2. GET employees
  console.log('\n2. GET /employees');
  try {
    const res = await fetchWrapper(BASE + '/employees', { headers });
    console.log('  ✅ Got', res.data.data.length, 'employees, pagination:', JSON.stringify(res.data.pagination));
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 3. POST employee
  console.log('\n3. POST /employees');
  let empMongoId;
  try {
    const res = await fetchWrapper(BASE + '/employees', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        employeeId: 'EMP099', name: 'Test Worker', department: 'Cutting', joiningDate: '2024-06-01'
      })
    });
    console.log('  ✅ Created:', res.data.data.employeeId, res.data.data.name);
    empMongoId = res.data.data._id;
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 4. GET employee by ID
  console.log('\n4. GET /employees/:id');
  try {
    const res = await fetchWrapper(BASE + '/employees/' + empMongoId, { headers });
    console.log('  ✅ Got:', res.data.data.name);
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 5. GET diamonds
  console.log('\n5. GET /diamonds');
  let diaId;
  try {
    const res = await fetchWrapper(BASE + '/diamonds', { headers });
    console.log('  ✅ Got', res.data.data.length, 'diamonds');
    diaId = res.data.data[0]?._id;
    console.log('  First diamond:', res.data.data[0]?.diamondCode, 'status:', res.data.data[0]?.status);
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 6. POST diamond
  console.log('\n6. POST /diamonds');
  let newDiaId;
  try {
    const res = await fetchWrapper(BASE + '/diamonds', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        diamondCode: 'DIA099', caratWeight: 3.5
      })
    });
    console.log('  ✅ Created:', res.data.data.diamondCode, 'status:', res.data.data.status);
    newDiaId = res.data.data._id;
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 7. GET diamond by ID
  console.log('\n7. GET /diamonds/:id');
  try {
    const res = await fetchWrapper(BASE + '/diamonds/' + (newDiaId || diaId), { headers });
    console.log('  ✅ Got:', res.data.data.diamondCode, 'carat:', res.data.data.caratWeight);
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 8. POST work entry
  console.log('\n8. POST /work-entries');
  try {
    const res = await fetchWrapper(BASE + '/work-entries', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        employeeId: empMongoId, diamondId: newDiaId || diaId,
        workType: 'Cutting', quantity: 100, ratePerPiece: 5, date: '2024-06-15'
      })
    });
    console.log('  ✅ Created WE - salary:', res.data.data.salaryAmount, '(expected 500)');
    console.log('  Salary check:', res.data.data.salaryAmount === 500 ? '✅ CORRECT' : '❌ WRONG');
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 9. GET work entries
  console.log('\n9. GET /work-entries');
  try {
    const res = await fetchWrapper(BASE + '/work-entries', { headers });
    console.log('  ✅ Got', res.data.data.length, 'entries');
    console.log('  Populated employee?', typeof res.data.data[0]?.employeeId === 'object' ? '✅ YES' : '❌ NO');
    console.log('  Populated diamond?', typeof res.data.data[0]?.diamondId === 'object' ? '✅ YES' : '❌ NO');
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 10. GET salary/:employeeId
  console.log('\n10. GET /salary/EMP099');
  try {
    const res = await fetchWrapper(BASE + '/salary/EMP099', { headers });
    console.log('  ✅ Response:', JSON.stringify(res.data.data));
    console.log('  Has employeeId?', res.data.data.employeeId ? '✅' : '❌');
    console.log('  Has employeeName?', res.data.data.employeeName ? '✅' : '❌');
    console.log('  Has totalSalary?', res.data.data.totalSalary !== undefined ? '✅' : '❌');
    console.log('  Salary = 500?', res.data.data.totalSalary === 500 ? '✅ CORRECT' : '❌ WRONG (' + res.data.data.totalSalary + ')');
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 11. GET salary (all)
  console.log('\n11. GET /salary');
  try {
    const res = await fetchWrapper(BASE + '/salary', { headers });
    console.log('  ✅ Got', res.data.data.length, 'salary records');
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 12. Dashboard
  console.log('\n12. GET /dashboard');
  try {
    const res = await fetchWrapper(BASE + '/dashboard', { headers });
    console.log('  ✅ Stats:', JSON.stringify(res.data.data));
  } catch(e) { console.log('  ❌', e.response?.data || e.message); }
  
  // 13. Error handling tests
  console.log('\n=== ERROR HANDLING TESTS ===');
  
  // No auth
  console.log('\n13a. No Auth Token');
  try {
    await fetchWrapper(BASE + '/employees');
    console.log('  ❌ Should have failed');
  } catch(e) { console.log('  ✅ Got 401:', e.response?.data?.message); }
  
  // Duplicate employee
  console.log('\n13b. Duplicate Employee ID');
  try {
    await fetchWrapper(BASE + '/employees', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        employeeId: 'EMP099', name: 'Duplicate', department: 'Cutting', joiningDate: '2024-06-01'
      })
    });
    console.log('  ❌ Should have failed');
  } catch(e) { console.log('  ✅ Got', e.response?.status + ':', e.response?.data?.message); }
  
  // Invalid employee ID format
  console.log('\n13c. Invalid Employee ID format');
  try {
    await fetchWrapper(BASE + '/employees', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        employeeId: 'INVALID', name: 'Test', department: 'X', joiningDate: '2024-01-01'
      })
    });
    console.log('  ❌ Should have failed');
  } catch(e) { console.log('  ✅ Got', e.response?.status + ':', JSON.stringify(e.response?.data?.errors?.[0])); }
  
  // Invalid ObjectId
  console.log('\n13d. Invalid ObjectId');
  try {
    await fetchWrapper(BASE + '/employees/invalid-id', { headers });
    console.log('  ❌ Should have failed');
  } catch(e) { console.log('  ✅ Got', e.response?.status + ':', e.response?.data?.message); }
  
  // Non-existent employee
  console.log('\n13e. Non-existent Employee');
  try {
    await fetchWrapper(BASE + '/employees/507f1f77bcf86cd799439011', { headers });
    console.log('  ❌ Should have failed');
  } catch(e) { console.log('  ✅ Got', e.response?.status + ':', e.response?.data?.message); }
  
  // Work entry with invalid employee
  console.log('\n13f. Work Entry with non-existent employee');
  try {
    await fetchWrapper(BASE + '/work-entries', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        employeeId: '507f1f77bcf86cd799439011', diamondId: newDiaId || diaId,
        workType: 'Cutting', quantity: 10, ratePerPiece: 5, date: '2024-06-15'
      })
    });
    console.log('  ❌ Should have failed');
  } catch(e) { console.log('  ✅ Got', e.response?.status + ':', e.response?.data?.message); }
  
  // Missing required fields
  console.log('\n13g. Missing required fields');
  try {
    await fetchWrapper(BASE + '/work-entries', {
      method: 'POST',
      headers,
      body: JSON.stringify({ employeeId: empMongoId })
    });
    console.log('  ❌ Should have failed');
  } catch(e) { console.log('  ✅ Got', e.response?.status + ':', e.response?.data?.message); }

  console.log('\n=== ALL TESTS COMPLETE ===');
}
testFlow().catch(e => console.error('FATAL:', e.message));
