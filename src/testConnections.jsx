// Test if backend is accessible
async function testBackendConnection() {
  try {
    console.log('Testing backend connection...');
    
    // Test main endpoint
    const response = await fetch('http://localhost:5000');
    const data = await response.json();
    console.log('✅ Backend response:', data.message);
    
    // Test employees endpoint
    const employeesResponse = await fetch('http://localhost:5000/api/employees');
    const employeesData = await employeesResponse.json();
    console.log('✅ Employees API working. Found:', employeesData.count, 'employees');
    
    return true;
  } catch (error) {
    console.error('❌ Backend connection failed:', error.message);
    console.log('Make sure:');
    console.log('1. Backend is running on port 5000');
    console.log('2. No firewall blocking the connection');
    return false;
  }
}

// Run the test
testBackendConnection();